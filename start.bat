@echo off
cd /d "%~dp0"
set PORT=8765
echo Serving %cd% at http://localhost:%PORT%  (close this window to stop)
start "" cmd /c "timeout /t 2 >nul & start http://localhost:%PORT%"
where py >nul 2>nul && (py -m http.server %PORT% & goto :eof)
where python >nul 2>nul && (python -m http.server %PORT% & goto :eof)
npx --yes serve -l %PORT% .
