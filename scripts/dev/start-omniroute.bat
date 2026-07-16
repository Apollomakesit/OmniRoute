@echo off
rem Manual one-button start for the OmniRoute production server (foreground).
rem Credentials/env for clients live in %USERPROFILE%\.omniroute.env — never here.
cd /d "E:\Github Repos\OmniRoute"
set "PORT=20128"
set "DATA_DIR=%APPDATA%\omniroute"

curl -s -m 3 http://localhost:%PORT%/api/monitoring/health >nul 2>&1
if %errorlevel%==0 (
  echo OmniRoute is already running: http://localhost:%PORT%
  exit /b 0
)

echo ==================================================
echo   OmniRoute production server  -  port %PORT%
echo   Dashboard: http://localhost:%PORT%
echo   Client env: source ~/.omniroute.env  (bash)
echo ==================================================
node scripts\dev\run-next.mjs start
