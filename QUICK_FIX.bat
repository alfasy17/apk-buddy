@echo off
echo ========================================
echo   QUICK FIX - Clear Cache & Restart
echo ========================================
echo.
echo Stopping any running servers...
taskkill /F /IM node.exe 2>nul
echo.
echo Clearing Next.js cache...
if exist .next rmdir /s /q .next
echo Cache cleared!
echo.
echo Installing dependencies...
call npm install
echo.
echo Starting development server...
echo.
echo ========================================
echo   Server will start in a moment...
echo   Open: http://localhost:3000
echo   Press Ctrl+C to stop
echo ========================================
echo.
call npm run dev
