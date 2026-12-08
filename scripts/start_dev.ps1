$ErrorActionPreference = 'Stop'
& node (Join-Path $PSScriptRoot 'dev.mjs') start
exit $LASTEXITCODE
