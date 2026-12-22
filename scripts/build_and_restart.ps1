param([string]$AllowedHost, [switch]$Foreground, [switch]$Status)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$port = 4173
$vite = Join-Path $root 'node_modules\vite\bin\vite.js'
$logs = Join-Path $root 'node_modules\.zda-preview'
$runs = Join-Path $logs 'runs'
$statePath = Join-Path $logs 'status-v2.txt'
$stage = Join-Path $logs 'dist-stage'
$backup = Join-Path $logs 'dist-backup'
$dist = Join-Path $root 'dist'
New-Item -ItemType Directory -Path $logs -Force | Out-Null
$lock = $null
function Write-State([string]$Value) { Set-Content -LiteralPath $statePath -Value "$([DateTime]::Now.ToString('s')) $Value" -Encoding UTF8 }

function Get-PreviewOwners {
    @(Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique)
}
function Assert-RepoPreview([int]$ProcessId) {
    $process = Get-CimInstance Win32_Process -Filter "ProcessId = $ProcessId"
    $commandLine = ([string]$process.CommandLine).Replace('/', '\')
    $prefix = $root.TrimEnd('\') + '\node_modules\'
    if ($process.Name -ne 'node.exe' -or $commandLine.IndexOf($prefix, [StringComparison]::OrdinalIgnoreCase) -lt 0 -or $commandLine -notmatch 'vite\\bin\\vite\.js' -or $commandLine -notmatch '(?:^|\s)"?preview"?(?:\s|$)') {
        throw "Port $port is occupied by PID $ProcessId, which is not a verified ZDA preview. Stop it manually or free the port; nothing was killed."
    }
}
if ($Status) {
    $probe = $null
    $busy = $false
    try { $probe = [IO.File]::Open((Join-Path $logs 'restart.lock'), [IO.FileMode]::OpenOrCreate, [IO.FileAccess]::ReadWrite, [IO.FileShare]::None) }
    catch { $busy = $true; Write-Host 'A build/restart holds the lock.' }
    finally { if ($probe) { $probe.Dispose() } }
    if (Test-Path -LiteralPath $statePath) {
        try {
            $last = Get-Content -LiteralPath $statePath -Raw -ErrorAction Stop
            if (!$busy -and $last -match ' (BUILDING|PUBLISHING)( |\r|\n|$)') { Write-Warning ('Previous build interrupted: ' + $last.Trim()) } else { Write-Host $last.Trim() }
        } catch { Write-Warning 'Status file temporarily busy.' }
    } else { Write-Host 'No restart recorded by the new script. Old QUEUED markers are ignored.' }
    try {
        $owners = @(Get-PreviewOwners)
        foreach ($owner in $owners) { Assert-RepoPreview $owner }
        if (!$owners.Count) { Write-Host "No ZDA preview is listening on port $port."; return }
        $response = Invoke-WebRequest -UseBasicParsing -Uri "http://127.0.0.1:$port/build-info.json" -TimeoutSec 2
        $version = ($response.Content | ConvertFrom-Json).version
        Write-Host "LIVE $version on port $port (PID $($owners -join ', '))"
    } catch { Write-Warning "Preview not verified: $($_.Exception.Message)" }
    return
}
if ($AllowedHost -and $AllowedHost -notmatch '^[A-Za-z0-9]+(?:[A-Za-z0-9.-]*[A-Za-z0-9])?$') { throw 'AllowedHost must be a hostname without scheme, port or path.' }
function Find-TailnetHost {
    $tool = Get-Command tailscale.exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    $exe = if ($tool) { $tool.Source } else { Join-Path $env:ProgramFiles 'Tailscale\tailscale.exe' }
    if (!(Test-Path -LiteralPath $exe -PathType Leaf)) { return $null }
    $out = Join-Path $logs ('tailscale-' + [Guid]::NewGuid().ToString('N') + '.json')
    $err = $out + '.err'
    try {
        $query = Start-Process -FilePath $exe -ArgumentList @('status','--json') -WindowStyle Hidden -RedirectStandardOutput $out -RedirectStandardError $err -PassThru
        if (!$query.WaitForExit(5000)) { Stop-Process -Id $query.Id -ErrorAction SilentlyContinue; return $null }
        if ($query.ExitCode -eq 0) { return ([string](Get-Content -LiteralPath $out -Raw | ConvertFrom-Json).Self.DNSName).TrimEnd('.') }
    } catch { return $null }
    finally { Remove-Item -LiteralPath $out,$err -Force -ErrorAction SilentlyContinue }
}
Push-Location $root
try {
    try { $lock = [IO.File]::Open((Join-Path $logs 'restart.lock'), [IO.FileMode]::OpenOrCreate, [IO.FileAccess]::ReadWrite, [IO.FileShare]::None) }
    catch { throw 'Another ZDA build/restart is already running.' }
    Write-State 'BUILDING'
    if (!(Test-Path -LiteralPath $vite -PathType Leaf)) { throw 'Run npm ci first.' }
    $node = (Get-Command node.exe -CommandType Application -ErrorAction Stop).Source
    $npm = (Get-Command npm.cmd -CommandType Application -ErrorAction Stop).Source
    if (!$AllowedHost) { $AllowedHost = Find-TailnetHost }
    if (!$AllowedHost) { $AllowedHost = $env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS }
    if ($AllowedHost -and $AllowedHost -notmatch '^[A-Za-z0-9]+(?:[A-Za-z0-9.-]*[A-Za-z0-9])?$') { throw 'AllowedHost must be a hostname without scheme, port or path.' }
    if ($AllowedHost) { $env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS = $AllowedHost }
    else { Write-Warning 'No Tailscale hostname detected. Local preview only; use -AllowedHost if needed.' }
    foreach ($owner in @(Get-PreviewOwners)) { Assert-RepoPreview $owner }
    Write-Host 'Building ZDA mobile beta into a staging directory...'
    & $npm run build -- --outDir $stage --emptyOutDir
    if ($LASTEXITCODE -ne 0) { throw 'Build failed. Existing preview and dist were not stopped or modified.' }
    & $npm run beta:verify -- $stage
    if ($LASTEXITCODE -ne 0) { throw 'Offline build verification failed. Existing preview and dist were not stopped or modified.' }
    $release = (Get-Content -LiteralPath (Join-Path $stage 'build-info.json') -Raw | ConvertFrom-Json).version
    Write-State "PUBLISHING $release"

    $owners = @(Get-PreviewOwners)
    foreach ($owner in $owners) { Assert-RepoPreview $owner }
    foreach ($owner in $owners) { Stop-Process -Id $owner -ErrorAction Stop }
    Start-Sleep -Milliseconds 500
    for ($i = 0; $i -lt 30 -and @(Get-PreviewOwners).Count -gt 0; $i++) { Start-Sleep -Milliseconds 200 }
    if (@(Get-PreviewOwners).Count -gt 0) { throw "Port $port is still occupied." }
    # Old run logs are now obsolete. Do not fail a build because an earlier process still holds a file.
    if (Test-Path -LiteralPath $runs) {
        Get-ChildItem -LiteralPath $runs -Directory | Where-Object { $_.Name -match '^[0-9]{17}-[a-f0-9]{32}$' -and !($_.Attributes -band [IO.FileAttributes]::ReparsePoint) } | ForEach-Object {
            try { Remove-Item -LiteralPath $_.FullName -Recurse -Force -ErrorAction Stop } catch { Write-Warning "Old log still in use: $($_.FullName)" }
        }
    }
    foreach ($old in @('build.log','build.err.log','preview.log','preview.err.log','status.txt','tailscale-status.json','tailscale-status.err')) {
        Remove-Item -LiteralPath (Join-Path $logs $old) -Force -ErrorAction SilentlyContinue
    }
    # Swap only after a verified build and after the old server has stopped serving files.
    if (Test-Path -LiteralPath $backup) { Remove-Item -LiteralPath $backup -Recurse -Force }
    if (Test-Path -LiteralPath $dist) { Move-Item -LiteralPath $dist -Destination $backup }
    try { Move-Item -LiteralPath $stage -Destination $dist }
    catch {
        if ((Test-Path -LiteralPath $backup) -and !(Test-Path -LiteralPath $dist)) { Move-Item -LiteralPath $backup -Destination $dist }
        throw
    }
    $arguments = @(('"{0}"' -f $vite), 'preview', '--host', '127.0.0.1', '--port', "$port", '--strictPort')
    # Only Vite is detached. No worker shell, no shared output files, no -Wait.
    $style = if ($Foreground) { 'Normal' } else { 'Hidden' }
    $child = Start-Process -FilePath $node -ArgumentList $arguments -WorkingDirectory $root -WindowStyle $style -PassThru
    for ($i = 0; $i -lt 40; $i++) {
        $child.Refresh()
        if ($child.HasExited) { throw "Preview exited. Retry with -Foreground to see the server console." }
        $ready = $false
        try {
            $response = Invoke-WebRequest -UseBasicParsing -Uri "http://127.0.0.1:$port/build-info.json" -TimeoutSec 2
            $servedRelease = ($response.Content | ConvertFrom-Json).version
            $ready = ($response.StatusCode -eq 200 -and $servedRelease -eq $release)
        } catch {}
        if ($ready -and (@(Get-PreviewOwners) -contains $child.Id)) {
            $index = Invoke-WebRequest -UseBasicParsing -Uri "http://127.0.0.1:$port/" -TimeoutSec 5
            $match = [regex]::Match([string]$index.Content, '<script[^>]+type="module"[^>]+src="([^"]+)"')
            if ($index.StatusCode -ne 200 -or !$match.Success) { throw 'Preview returned an invalid launch page.' }
            $moduleUrl = [Uri]::new([Uri]"http://127.0.0.1:$port/", $match.Groups[1].Value)
            $module = Invoke-WebRequest -UseBasicParsing -Uri $moduleUrl -TimeoutSec 5
            if ($module.StatusCode -ne 200 -or [string]$module.Headers['Content-Type'] -notmatch 'javascript') { throw 'Preview did not serve its boot module as JavaScript.' }
            $icon = Invoke-WebRequest -UseBasicParsing -Uri "http://127.0.0.1:$port/icons/raccoon-192.png" -TimeoutSec 5
            if ($icon.StatusCode -ne 200 -or [string]$icon.Headers['Content-Type'] -notmatch 'image/png') { throw 'Preview did not serve its splash icon.' }
            Write-State "READY $release"
            Write-Host "ZDA $release ready: http://127.0.0.1:$port/"
            if ($AllowedHost) { Write-Host "Phone (existing Tailscale Serve): https://$AllowedHost/" }
            Write-Host "Preview PID: $($child.Id)"
            return
        }
        Start-Sleep -Milliseconds 250
    }
    throw "Preview did not become ready. Retry with -Foreground to see the server console."
} catch {
    if ($lock) { Write-State "FAILED: $($_.Exception.Message)" }
    throw
} finally {
    if ($lock) { $lock.Dispose() }
    Pop-Location
}
