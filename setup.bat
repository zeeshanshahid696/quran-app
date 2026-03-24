@echo off
setlocal EnableDelayedExpansion

echo ==========================================
echo   Quran App - Local Network Setup
echo ==========================================
echo.

set "SCRIPT_DIR=%~dp0"
cd /d "%SCRIPT_DIR%"

echo Detected OS: Windows
echo.

REM ============================================
REM Step 1: Check Prerequisites
REM ============================================
echo Step 1: Checking Prerequisites...
echo -------------------------------------------

node --version >nul 2>&1
if %errorlevel% == 0 (
    for /f "tokens=*" %%a in ('node -v') do echo [OK] Node.js found: %%a
) else (
    echo [ERROR] Node.js not found. Please install from https://nodejs.org/
    pause
    exit /b 1
)

npm --version >nul 2>&1
if %errorlevel% == 0 (
    for /f "tokens=*" %%a in ('npm -v') do echo [OK] npm found: %%a
) else (
    echo [ERROR] npm not found.
    pause
    exit /b 1
)

echo.

REM ============================================
REM Step 2: Get Local IP Address
REM ============================================
echo Step 2: Detecting Local IP Address...
echo -------------------------------------------

for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "IPv4" ^| findstr /v "127.0.0.1"') do (
    set "LOCAL_IP=%%a"
    set "LOCAL_IP=!LOCAL_IP: =!"
    goto :found_ip
)

:found_ip
if "!LOCAL_IP!"=="" (
    echo [WARNING] Could not detect local IP automatically.
    set /p LOCAL_IP="Please enter your local IP address (e.g., 192.168.1.100): "
) else (
    echo [OK] Detected Local IP: !LOCAL_IP!
    set /p CONFIRM="Is this correct? (Y/n): "
    if /i "!CONFIRM!"=="n" (
        set /p LOCAL_IP="Please enter your local IP address: "
    )
)

echo.
echo Using Local IP: !LOCAL_IP!
echo.

REM ============================================
REM Step 3: Setup Backend
REM ============================================
echo Step 3: Setting up Backend...
echo -------------------------------------------

cd /d "%SCRIPT_DIR%backend"

echo Installing backend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install backend dependencies
    pause
    exit /b 1
)
echo [OK] Backend dependencies installed

if not exist ".env" (
    echo Creating .env file...
    (
        echo # Server Configuration
        echo NODE_ENV=development
        echo PORT=5000
        echo ADMIN_PANEL_URL=http://localhost:3000
        echo MOBILE_APP_URL=http://localhost:19006
        echo.
        echo # Database Configuration ^(PostgreSQL^)
        echo DB_DIALECT=postgres
        echo DB_HOST=localhost
        echo DB_PORT=5432
        echo DB_USER=postgres
        echo DB_PASSWORD=password
        echo DB_NAME=quran_app_dev
        echo.
        echo # JWT Configuration
        echo JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
        echo JWT_EXPIRES_IN=7d
        echo JWT_REFRESH_SECRET=your_refresh_token_secret
        echo JWT_REFRESH_EXPIRES_IN=30d
        echo.
        echo # Stripe Configuration
        echo STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
        echo STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
        echo STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
        echo.
        echo # Firebase Configuration
        echo FIREBASE_PROJECT_ID=your_project_id
        echo FIREBASE_PRIVATE_KEY=your_private_key
        echo FIREBASE_CLIENT_EMAIL=your_client_email
        echo.
        echo # Email Configuration
        echo SMTP_HOST=smtp.gmail.com
        echo SMTP_PORT=587
        echo SMTP_USER=your_email@gmail.com
        echo SMTP_PASS=your_app_password
        echo.
        echo # Cloudinary Configuration
        echo CLOUDINARY_CLOUD_NAME=your_cloud_name
        echo CLOUDINARY_API_KEY=your_api_key
        echo CLOUDINARY_API_SECRET=your_api_secret
        echo.
        echo # AdMob Configuration
        echo ADMOB_APP_ID_ANDROID=ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyy
        echo ADMOB_BANNER_UNIT_ID=ca-app-pub-xxxxxxxxxxxxxxxx/zzzzzzzzzz
        echo.
        echo # Security
        echo BCRYPT_ROUNDS=12
        echo SESSION_SECRET=your_session_secret
    ) > .env
    echo [OK] .env file created
    echo [WARNING] Please edit .env file with your actual database credentials
) else (
    echo [OK] .env file already exists
)

echo.

REM ============================================
REM Step 4: Setup Mobile App
REM ============================================
echo Step 4: Setting up Mobile App...
echo -------------------------------------------

cd /d "%SCRIPT_DIR%mobile-app"

echo Installing mobile app dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install mobile app dependencies
    pause
    exit /b 1
)
echo [OK] Mobile app dependencies installed

echo Configuring mobile app with local IP...
powershell -Command "(Get-Content app.json) -replace 'YOUR_LOCAL_IP', '!LOCAL_IP!' | Set-Content app.json"
echo [OK] Mobile app configured with IP: !LOCAL_IP!

echo.

REM ============================================
REM Step 5: Setup Admin Panel
REM ============================================
echo Step 5: Setting up Admin Panel...
echo -------------------------------------------

cd /d "%SCRIPT_DIR%admin-panel"

echo Installing admin panel dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install admin panel dependencies
    pause
    exit /b 1
)
echo [OK] Admin panel dependencies installed

echo.

REM ============================================
REM Setup Complete
REM ============================================
echo ==========================================
echo   Setup Complete!
echo ==========================================
echo.
echo Your Local IP: !LOCAL_IP!
echo.
echo Next Steps:
echo -----------
echo 1. Start PostgreSQL service from Services panel
echo 2. Create database: createdb quran_app_dev
echo 3. Update backend/.env with your DB credentials
echo 4. Run database setup: cd backend ^&^& npm run migrate ^&^& npm run seed
echo 5. Start all services: start-all.bat
echo 6. In another terminal: cd mobile-app ^&^& npx expo start
echo 7. Scan QR code with Expo Go app on your Android device
echo.
echo Admin Login:
echo   Email: admin@quranapp.com
echo   Password: Admin@123
echo.
echo Happy Testing!
echo ==========================================
echo.
pause
