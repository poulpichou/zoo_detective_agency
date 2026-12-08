$ErrorActionPreference = 'Stop'
& node (Join-Path $PSScriptRoot 'dev.mjs') stop
exit $LASTEXITCODE
