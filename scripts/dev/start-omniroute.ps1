# Manual one-button start for the OmniRoute production server (foreground).
# Credentials/env for clients live in $env:USERPROFILE\.omniroute.env — never here.
Set-Location "E:\Github Repos\OmniRoute"
$env:PORT = "20128"
$env:DATA_DIR = "$env:APPDATA\omniroute"

try {
  $null = Invoke-WebRequest -Uri "http://localhost:20128/api/monitoring/health" -TimeoutSec 3 -UseBasicParsing
  Write-Host "OmniRoute is already running: http://localhost:20128" -ForegroundColor Green
  exit 0
} catch {
  # not running — start it
}

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "  OmniRoute production server  -  port 20128" -ForegroundColor Cyan
Write-Host "  Dashboard: http://localhost:20128" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
node scripts\dev\run-next.mjs start
