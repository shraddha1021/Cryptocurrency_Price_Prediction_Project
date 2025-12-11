@echo off
echo Setting up Cryptocurrency Price Prediction App...

echo.
echo Installing Backend Dependencies...
cd backend
call npm install

echo.
echo Installing Python ML Dependencies...
pip install numpy pandas scikit-learn

echo.
echo Installing Frontend Dependencies...
cd ..\frontend
call npm install

echo.
echo Setup Complete!
echo.
echo To start the application:
echo 1. Make sure MongoDB is running on localhost:27017
echo 2. Open terminal 1 and run: cd backend && npm run dev
echo 3. Open terminal 2 and run: cd frontend && npm start
echo 4. Open browser to http://localhost:3000

pause