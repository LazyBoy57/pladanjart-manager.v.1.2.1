@echo off
cd /d %~dp0
start "" http://localhost:8000/index.html#/dashboard
where py >nul 2>nul
if %errorlevel%==0 (
  py -m http.server 8000
) else (
  python -m http.server 8000
)
pause
