@echo off
echo ================================================
echo  SpendSmart - Installing Dependencies
echo ================================================
echo.
echo Installing backend dependencies...
cd server
npm install
echo.
echo Installing frontend dependencies...
cd ../client
npm install
echo.
echo ================================================
echo  All dependencies installed!
echo  Run start.bat to launch the application
echo ================================================
pause
