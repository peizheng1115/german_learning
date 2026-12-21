@echo off
setlocal
cd /d "%~dp0"
set "URL=http://127.0.0.1:8765/"
set "PYTHON=python"
where python.exe >nul 2>nul
if errorlevel 1 (
  where py.exe >nul 2>nul
  if errorlevel 1 goto python_missing
  set "PYTHON=py -3"
)

call :check_site
if not errorlevel 1 goto open_site

start "Mein Lernraum Webserver" /min cmd /k "%PYTHON% -m http.server 8765 --bind 127.0.0.1"

for /L %%i in (1,1,15) do (
  powershell.exe -NoProfile -Command "Start-Sleep -Seconds 1"
  call :check_site
  if not errorlevel 1 goto open_site
)

echo.
echo ERROR: The learning website did not start at %URL%
echo Check the minimized server window for the error.
echo If port 8765 is already in use, close its existing server first.
pause
exit /b 1

:python_missing
echo ERROR: Python 3 is required to start the local website.
echo Install Python 3, then double-click this file again.
pause
exit /b 1

:check_site
curl.exe --fail --silent "%URL%" | findstr /c:"Mein Lernraum" >nul
exit /b %errorlevel%

:open_site
echo Opening %URL%
start "" "%URL%"
exit /b 0
