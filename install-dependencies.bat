@echo off
echo Installing Cryptocurrency Prediction App Dependencies...
echo.

echo [1/4] Installing Backend Node.js Dependencies...
cd backend
call npm install
echo.

echo [2/4] Installing Python Dependencies for LSTM...
pip install tensorflow keras numpy pandas scikit-learn requests
echo.

echo [3/4] Installing Frontend React Dependencies...
cd ..\frontend
call npm install
echo.

echo [4/4] Checking MongoDB Connection...
cd ..
echo Please ensure MongoDB is running on localhost:27017
echo.

echo ✅ Installation Complete!
echo.
echo To start the application:
echo 1. Run: start-backend.bat
echo 2. Run: start-frontend.bat
echo 3. Open: http://localhost:3000
echo.
pause