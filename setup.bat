@echo off
REM LTMS - Quick Setup Script (Windows)
REM This script automates the setup of both backend and frontend

echo.
echo ======================================
echo   LTMS - Setup Wizard (Windows)
echo   Learning ^& Training Management System
echo ======================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo X Node.js is not installed.
    echo Please install Node.js v14 or higher
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo + Node.js found: %NODE_VERSION%

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo + npm found: %NPM_VERSION%
echo.

REM Backend Setup
echo Configuring Backend...
echo.

if not exist "backend" (
    echo X Backend directory not found
    pause
    exit /b 1
)

cd backend

if not exist ".env" (
    echo Creating .env file from .env.example...
    copy .env.example .env >nul
    echo + .env file created. Please update it with your configuration.
) else (
    echo + .env file already exists
)

echo Installing backend dependencies...
call npm install

if %errorlevel% neq 0 (
    echo X Failed to install backend dependencies
    pause
    exit /b 1
)

echo + Backend dependencies installed successfully
cd ..
echo.

REM Frontend Setup
echo Configuring Frontend...
echo.

if not exist "frontend" (
    echo X Frontend directory not found
    pause
    exit /b 1
)

cd frontend

if not exist ".env" (
    echo Creating .env file from .env.example...
    copy .env.example .env >nul
    echo + .env file created
) else (
    echo + .env file already exists
)

echo Installing frontend dependencies...
call npm install

if %errorlevel% neq 0 (
    echo X Failed to install frontend dependencies
    pause
    exit /b 1
)

echo + Frontend dependencies installed successfully
cd ..
echo.

REM Final instructions
echo ======================================
echo + Setup Complete!
echo ======================================
echo.
echo Next steps:
echo.
echo 1. Update Configuration:
echo    - Edit backend\.env with your MongoDB URI and JWT secret
echo    - Edit frontend\.env with your API URL
echo.
echo 2. Start MongoDB:
echo    - net start MongoDB
echo.
echo 3. Start Backend (in Command Prompt 1):
echo    cd backend ^&^& npm run dev
echo.
echo 4. Start Frontend (in Command Prompt 2):
echo    cd frontend ^&^& npm start
echo.
echo 5. Open browser:
echo    http://localhost:3000
echo.
echo Default Login:
echo    Email: admin@ltms.com
echo    Password: admin123
echo.
echo For detailed instructions, see INSTALLATION.md
echo ======================================
echo.
pause
