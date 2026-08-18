@echo off
echo ================================================
echo  SpendSmart - Student Expense Tracker
echo ================================================
echo.
echo Starting backend server...
start cmd /k "cd server && npm run dev"
timeout /t 3 /nobreak >nul
echo Starting frontend...
start cmd /k "cd client && npm run dev"
echo.
echo Both servers starting!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
pause
