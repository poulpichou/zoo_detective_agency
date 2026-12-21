param([string]$AllowedHost, [switch]$Foreground, [switch]$Status)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$port = 4173
$vite = Join-Path $root 'node_modules\vite\bin\vite.js'
$logs = Join-Path $root 'node_modules\.zda-preview'
$stdout = Join-Path $logs 'preview.log'
$stderr = Join-Path $logs 'preview.err.log'
$buildLog = Join-Path $logs 'build.log'
$buildErr = Join-Path $logs 'build.err.log'
$statePath = Join-Path $logs 'status.txt'
$stage = Join-Path $logs 'dist-stage'
$backup = Join-Path $logs 'dist-backup'
$dist = Join-Path $root 'dist'
New-Item -ItemType Directory -Path $logs -Force | Out-Null
if ($Status) {
    if (Test-Path -LiteralPath $statePath) { Get-Content -LiteralPath $statePath } else { Write-Host "No background build has been started." }
    if (Test-Path -LiteralPath $buildLog) { Get-Content -LiteralPath $buildLog -Tail 15 }
    if (Test-Path -LiteralPath $buildErr) { Get-Content -LiteralPath $buildErr -Tail 5 }
    return
}
if ($AllowedHost -and $AllowedHost -notmatch '^[A-Za-z0-9]+(?:[A-Za-z0-9.-]*[A-Za-z0-9])?$') { throw 'AllowedHost must be a hostname without scheme, port or path.' }
if (!$Foreground) {
    # A separate hidden PowerShell process performs the *whole* build and restart.
    # No waiting on npm, Vite or server polling in the interactive terminal.
    $probe = $null
    try { $probe = [IO.File]::Open((Join-Path $logs 'restart.lock'), [IO.FileMode]::OpenOrCreate, [IO.FileAccess]::ReadWrite, [IO.FileShare]::None) }
    catch { Write-Host 'A ZDA build/restart is already running. Use -Status.'; return }
    finally { if ($probe) { $probe.Dispose() } }
    Set-Content -LiteralPath $statePath -Value "$([DateTime]::Now.ToString('s')) QUEUED" -Encoding UTF8
    $shell = (Get-Process -Id $PID).Path
    $script = $PSCommandPath.Replace("'", "''")
    $command = "& '$script' -Foreground"
    if ($AllowedHost) { $command += " -AllowedHost '$AllowedHost'" }
    elseif ($env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS) {
        $escaped = $env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS.Replace("'", "''")
        $command = "$command -AllowedHost '$escaped'"
    }
    # CIM creates the worker outside the calling terminal's process tree. No inherited console/pipe handles.
    $pathEsc = $env:Path.Replace("'", "''")
    $outEsc = $buildLog.Replace("'", "''")
    $errEsc = $buildErr.Replace("'", "''")
    $command = "& { `$env:Path = '$pathEsc'; $command } 1>> '$outEsc' 2>> '$errEsc' 3>&1 4>&1 5>&1 6>&1"
    [IO.File]::WriteAllText($buildLog, '')
    [IO.File]::WriteAllText($buildErr, '')
    $encoded = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($command))
    try {
        $startup = New-CimInstance -ClassName Win32_ProcessStartup -ClientOnly -Property @{ShowWindow=[uint16]0; CreateFlags=[uint32]8}
        $line = '"{0}" -NoLogo -NoProfile -NonInteractive -EncodedCommand {1}' -f $shell, $encoded
        $worker = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{CommandLine=$line; CurrentDirectory=$root; ProcessStartupInformation=$startup} -OperationTimeoutSec 10
        if ($worker.ReturnValue -ne 0 -or !$worker.ProcessId) { throw "Detached launch failed (Win32 code $($worker.ReturnValue))." }
    } catch {
        Set-Content -LiteralPath $statePath -Value "$([DateTime]::Now.ToString('s')) FAILED: $($_.Exception.Message)" -Encoding UTF8
        throw
    }
    Write-Host "ZDA build/restart launched in background (PID $($worker.ProcessId))."
    Write-Host "Status: .\scripts\build_and_restart.ps1 -Status"
    Write-Host "Logs: $buildLog / $buildErr"
    return
}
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
function Find-TailnetHost {
    $tool = Get-Command tailscale.exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    $exe = if ($tool) { $tool.Source } else { Join-Path $env:ProgramFiles 'Tailscale\tailscale.exe' }
    if (!(Test-Path -LiteralPath $exe -PathType Leaf)) { return $null }
    $out = Join-Path $logs 'tailscale-status.json'
    $err = Join-Path $logs 'tailscale-status.err'
    try {
        $query = Start-Process -FilePath $exe -ArgumentList @('status','--json') -WindowStyle Hidden -RedirectStandardOutput $out -RedirectStandardError $err -PassThru
        if (!$query.WaitForExit(5000)) { Stop-Process -Id $query.Id -ErrorAction SilentlyContinue; return $null }
        if ($query.ExitCode -eq 0) { return ([string](Get-Content -LiteralPath $out -Raw | ConvertFrom-Json).Self.DNSName).TrimEnd('.') }
    } catch { return $null }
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
    for ($i = 0; $i -lt 30 -and @(Get-PreviewOwners).Count -gt 0; $i++) { Start-Sleep -Milliseconds 200 }
    if (@(Get-PreviewOwners).Count -gt 0) { throw "Port $port is still occupied." }
    # Swap only after a verified build and after the old server has stopped serving files.
    if (Test-Path -LiteralPath $backup) { Remove-Item -LiteralPath $backup -Recurse -Force }
    if (Test-Path -LiteralPath $dist) { Move-Item -LiteralPath $dist -Destination $backup }
    try { Move-Item -LiteralPath $stage -Destination $dist }
    catch {
        if ((Test-Path -LiteralPath $backup) -and !(Test-Path -LiteralPath $dist)) { Move-Item -LiteralPath $backup -Destination $dist }
        throw
    }
    $arguments = @(('"{0}"' -f $vite), 'preview', '--host', '127.0.0.1', '--port', "$port", '--strictPort')
    $child = Start-Process -FilePath $node -ArgumentList $arguments -WorkingDirectory $root -WindowStyle Hidden -RedirectStandardOutput $stdout -RedirectStandardError $stderr -PassThru
    for ($i = 0; $i -lt 40; $i++) {
        $child.Refresh()
        if ($child.HasExited) { throw "Preview exited. See $stderr and $stdout" }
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
            Write-Host "Preview PID: $($child.Id); logs: $stdout"
            return
        }
        Start-Sleep -Milliseconds 250
    }
    throw "Preview did not become ready. See $stderr and $stdout"
} catch {
    if ($lock) { Write-State "FAILED: $($_.Exception.Message)" }
    throw
} finally {
    if ($lock) { $lock.Dispose() }
    Pop-Location
}
