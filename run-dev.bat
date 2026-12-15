@echo off
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"
echo Starting Vamshi Chandra Portfolio Development Server...
"C:\Program Files\nodejs\npm.cmd" run dev
pause

