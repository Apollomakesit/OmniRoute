@echo off
rem OmniRoute production service launcher (used by the "OmniRoute Server" logon task).
rem Idempotent: exits silently if a healthy server already listens on the port.
setlocal
cd /d "E:\Github Repos\OmniRoute"
set "PORT=20128"
set "DATA_DIR=%APPDATA%\omniroute"
if not exist "%DATA_DIR%\logs" mkdir "%DATA_DIR%\logs"

curl -s -m 3 http://localhost:%PORT%/api/monitoring/health >nul 2>&1
if %errorlevel%==0 (
  echo [omniroute-service] server already healthy on port %PORT% — nothing to do.
  exit /b 0
)

echo [omniroute-service] starting production server on port %PORT%...
node scripts\dev\run-next.mjs start >> "%DATA_DIR%\logs\server.log" 2>&1
