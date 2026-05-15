@echo off
echo Building the project...
call npm run build
if errorlevel 1 (
    echo Build failed!
    pause
    exit /b 1
)

echo Starting the server...
call npm start
