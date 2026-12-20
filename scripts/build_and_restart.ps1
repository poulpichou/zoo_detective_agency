param([string]$AllowedHost)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$port = 4173
$vite = Join-Path $root 'node_modules\vite\bin\vite.js'
$logs = Join-Path $root 'node_modules\.zda-preview'
$stdout = Join-Path $logs 'preview.log'
$stderr = Join-Path $logs 'preview.err.log'
function Get-PreviewOwners {
    @(Get-NetTCPConnection -State Listen -ErrorAction Stop | Where-Object LocalPort -eq $port | Select-Object -ExpandProperty OwningProcess -Unique)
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
    try {
        $status = & $exe status --json 2>$null | Out-String
        if ($LASTEXITCODE -eq 0) { return ([string](ConvertFrom-Json $status).Self.DNSName).TrimEnd('.') }
    } catch { return $null }
}
Push-Location $root
try {
    if (!(Test-Path -LiteralPath $vite -PathType Leaf)) { throw 'Run npm ci first.' }
    $node = (Get-Command node.exe -CommandType Application -ErrorAction Stop).Source
    $npm = (Get-Command npm.cmd -CommandType Application -ErrorAction Stop).Source
    if (!$AllowedHost) { $AllowedHost = Find-TailnetHost }
    if (!$AllowedHost) { $AllowedHost = $env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS }
    if ($AllowedHost -and $AllowedHost -notmatch '^[A-Za-z0-9]+(?:[A-Za-z0-9.-]*[A-Za-z0-9])?$') { throw 'AllowedHost must be a hostname without scheme, port or path.' }
    if ($AllowedHost) { $env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS = $AllowedHost }
    else { Write-Warning 'No Tailscale hostname detected. Local preview only; use -AllowedHost if needed.' }
    foreach ($owner in @(Get-PreviewOwners)) { Assert-RepoPreview $owner }
    Write-Host 'Building ZDA mobile beta...'
    & $npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Build failed. Preview was not stopped.' }
    & $npm run beta:verify
    if ($LASTEXITCODE -ne 0) { throw 'Offline build verification failed. Preview was not stopped.' }
    $owners = @(Get-PreviewOwners)
    foreach ($owner in $owners) { Assert-RepoPreview $owner }
    foreach ($owner in $owners) { Stop-Process -Id $owner -ErrorAction Stop }
    for ($i = 0; $i -lt 30 -and @(Get-PreviewOwners).Count -gt 0; $i++) { Start-Sleep -Milliseconds 200 }
    if (@(Get-PreviewOwners).Count -gt 0) { throw "Port $port is still occupied." }
    New-Item -ItemType Directory -Path $logs -Force | Out-Null
    $arguments = @(('"{0}"' -f $vite), 'preview', '--host', '127.0.0.1', '--port', "$port", '--strictPort')
    $child = Start-Process -FilePath $node -ArgumentList $arguments -WorkingDirectory $root -WindowStyle Hidden -RedirectStandardOutput $stdout -RedirectStandardError $stderr -PassThru
    for ($i = 0; $i -lt 40; $i++) {
        $child.Refresh()
        if ($child.HasExited) { throw "Preview exited. See $stderr and $stdout" }
        $ready = $false
        try { $ready = (Invoke-WebRequest -UseBasicParsing -Uri "http://127.0.0.1:$port/" -TimeoutSec 1).StatusCode -eq 200 } catch {}
        if ($ready -and (@(Get-PreviewOwners) -contains $child.Id)) {
            Write-Host "ZDA ready: http://127.0.0.1:$port/"
            if ($AllowedHost) { Write-Host "Phone (existing Tailscale Serve): https://$AllowedHost/" }
            Write-Host "Preview PID: $($child.Id); logs: $stdout"
            return
        }
        Start-Sleep -Milliseconds 250
    }
    throw "Preview did not become ready. See $stderr and $stdout"
} finally { Pop-Location }
