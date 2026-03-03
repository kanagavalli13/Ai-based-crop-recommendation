@echo off
REM Agri Analytics - Quick Start Script for Windows
REM This script sets up and runs both frontend and backend

echo.
echo 🌾 Welcome to Agri Analytics Setup!
echo ====================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.8 or higher.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed. Please install Node.js and npm.
    pause
    exit /b 1
)

echo ✓ Python and npm found
echo.

REM Setup Backend
echo Setting up Backend...
cd backend

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install requirements
echo Installing Python dependencies...
pip install -r requirements.txt >nul 2>&1

echo ✓ Backend setup complete
echo.

REM Setup Frontend
echo Setting up Frontend...
cd ..\frontend

REM Install npm dependencies
echo Installing npm dependencies...
call npm install >nul 2>&1

echo ✓ Frontend setup complete
echo.

REM Final instructions
echo ====================================
echo ✓ Setup Complete!
echo ====================================
echo.
echo To start the development servers:
echo.
echo Terminal 1 - Backend:
echo   cd backend
echo   venv\Scripts\activate
echo   uvicorn main:app --reload
echo.
echo Terminal 2 - Frontend:
echo   cd frontend
echo   npm run dev
echo.
echo Then open http://localhost:5173 in your browser!
echo.
echo API Documentation: http://localhost:8000/docs
echo.
pause
