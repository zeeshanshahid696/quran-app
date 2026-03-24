#!/bin/bash

# Quran App Setup Script
# Run this script to set up the entire project

echo "=========================================="
echo "  Quran App - Local Network Setup"
echo "=========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

# Get the directory where the script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Detect OS
OS="unknown"
if [[ "$OSTYPE" == "linux-gnu"* ]]; then
    OS="linux"
elif [[ "$OSTYPE" == "darwin"* ]]; then
    OS="mac"
elif [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "cygwin" ]] || [[ "$OSTYPE" == "win32" ]]; then
    OS="windows"
fi

echo "Detected OS: $OS"
echo ""

# ============================================
# Step 1: Check Prerequisites
# ============================================
echo "Step 1: Checking Prerequisites..."
echo "-------------------------------------------"

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    print_success "Node.js found: $NODE_VERSION"
else
    print_error "Node.js not found. Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    print_success "npm found: $NPM_VERSION"
else
    print_error "npm not found. Please install npm."
    exit 1
fi

# Check PostgreSQL
if command -v psql &> /dev/null; then
    PSQL_VERSION=$(psql --version | head -n1)
    print_success "PostgreSQL found: $PSQL_VERSION"
else
    print_warning "PostgreSQL not found. You'll need to install it manually."
    echo "  - Ubuntu/Debian: sudo apt-get install postgresql"
    echo "  - macOS: brew install postgresql"
    echo "  - Windows: Download from https://www.postgresql.org/download/windows/"
fi

echo ""

# ============================================
# Step 2: Get Local IP Address
# ============================================
echo "Step 2: Detecting Local IP Address..."
echo "-------------------------------------------"

LOCAL_IP=""

if [[ "$OS" == "mac" ]]; then
    LOCAL_IP=$(ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -n1)
elif [[ "$OS" == "linux" ]]; then
    LOCAL_IP=$(hostname -I | awk '{print $1}')
elif [[ "$OS" == "windows" ]]; then
    LOCAL_IP=$(ipconfig | grep "IPv4" | head -n1 | awk -F: '{print $2}' | tr -d ' ')
fi

if [ -z "$LOCAL_IP" ]; then
    print_error "Could not detect local IP automatically."
    read -p "Please enter your local IP address manually (e.g., 192.168.1.100): " LOCAL_IP
else
    print_success "Detected Local IP: $LOCAL_IP"
    read -p "Is this correct? (Y/n): " CONFIRM
    if [[ "$CONFIRM" == "n" ]] || [[ "$CONFIRM" == "N" ]]; then
        read -p "Please enter your local IP address: " LOCAL_IP
    fi
fi

echo ""
echo "Using Local IP: $LOCAL_IP"
echo ""

# ============================================
# Step 3: Setup Backend
# ============================================
echo "Step 3: Setting up Backend..."
echo "-------------------------------------------"

cd "$SCRIPT_DIR/backend"

# Install dependencies
echo "Installing backend dependencies..."
npm install
if [ $? -eq 0 ]; then
    print_success "Backend dependencies installed"
else
    print_error "Failed to install backend dependencies"
    exit 1
fi

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cat > .env << EOF
# Server Configuration
NODE_ENV=development
PORT=5000
ADMIN_PANEL_URL=http://localhost:3000
MOBILE_APP_URL=http://localhost:19006

# Database Configuration (PostgreSQL)
DB_DIALECT=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=quran_app_dev

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your_refresh_token_secret
JWT_REFRESH_EXPIRES_IN=30d

# Stripe Configuration (Payment Gateway)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
STRIPE_MONTHLY_PRICE_ID=price_monthly
STRIPE_YEARLY_PRICE_ID=price_yearly
STRIPE_LIFETIME_PRICE_ID=price_lifetime

# Firebase Configuration (Push Notifications)
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
FIREBASE_DATABASE_URL=https://your-project.firebaseio.com

# Email Configuration (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
EMAIL_FROM=Quran App <noreply@yourdomain.com>

# Cloudinary Configuration (Image Uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# AdMob Configuration
ADMOB_APP_ID_ANDROID=ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyy
ADMOB_APP_ID_IOS=ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyy
ADMOB_BANNER_UNIT_ID=ca-app-pub-xxxxxxxxxxxxxxxx/zzzzzzzzzz
ADMOB_INTERSTITIAL_UNIT_ID=ca-app-pub-xxxxxxxxxxxxxxxx/zzzzzzzzzz
ADMOB_REWARDED_UNIT_ID=ca-app-pub-xxxxxxxxxxxxxxxx/zzzzzzzzzz

# Redis Configuration (Optional - for caching)
REDIS_URL=redis://localhost:6379

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=debug
LOG_FILE=logs/app.log

# Security
BCRYPT_ROUNDS=12
SESSION_SECRET=your_session_secret

# Quran API Sources
QURAN_API_BASE_URL=https://api.quran.com/api/v4
AUDIO_CDN_URL=https://audio.qurancdn.com

# Feature Flags
ENABLE_PREMIUM=true
ENABLE_ADS=true
ENABLE_ANALYTICS=true
ENABLE_PUSH_NOTIFICATIONS=true
EOF
    print_success ".env file created"
    print_warning "Please edit .env file with your actual database credentials"
else
    print_success ".env file already exists"
fi

echo ""

# ============================================
# Step 4: Setup Mobile App
# ============================================
echo "Step 4: Setting up Mobile App..."
echo "-------------------------------------------"

cd "$SCRIPT_DIR/mobile-app"

# Install dependencies
echo "Installing mobile app dependencies..."
npm install
if [ $? -eq 0 ]; then
    print_success "Mobile app dependencies installed"
else
    print_error "Failed to install mobile app dependencies"
    exit 1
fi

# Update app.json with local IP
echo "Configuring mobile app with local IP..."
if [[ "$OS" == "mac" ]] || [[ "$OS" == "linux" ]]; then
    sed -i.bak "s|YOUR_LOCAL_IP|$LOCAL_IP|g" app.json && rm app.json.bak
else
    sed -i "s|YOUR_LOCAL_IP|$LOCAL_IP|g" app.json
fi
print_success "Mobile app configured with IP: $LOCAL_IP"

echo ""

# ============================================
# Step 5: Setup Admin Panel
# ============================================
echo "Step 5: Setting up Admin Panel..."
echo "-------------------------------------------"

cd "$SCRIPT_DIR/admin-panel"

# Install dependencies
echo "Installing admin panel dependencies..."
npm install
if [ $? -eq 0 ]; then
    print_success "Admin panel dependencies installed"
else
    print_error "Failed to install admin panel dependencies"
    exit 1
fi

echo ""

# ============================================
# Step 6: Database Setup Instructions
# ============================================
echo "Step 6: Database Setup Instructions"
echo "-------------------------------------------"
echo ""
echo "To complete the setup, you need to:"
echo ""
echo "1. Start PostgreSQL service:"
if [[ "$OS" == "mac" ]]; then
    echo "   brew services start postgresql"
elif [[ "$OS" == "linux" ]]; then
    echo "   sudo service postgresql start"
elif [[ "$OS" == "windows" ]]; then
    echo "   Start PostgreSQL from Services panel"
fi
echo ""
echo "2. Create the database:"
echo "   createdb quran_app_dev"
echo "   OR using psql:"
echo "   psql -c 'CREATE DATABASE quran_app_dev;'"
echo ""
echo "3. Update database credentials in backend/.env"
echo ""
echo "4. Run database migrations and seed:"
echo "   cd backend"
echo "   npm run migrate"
echo "   npm run seed"
echo ""

# ============================================
# Step 7: Create Start Scripts
# ============================================
echo "Step 7: Creating Start Scripts..."
echo "-------------------------------------------"

cd "$SCRIPT_DIR"

# Create start-all script
cat > start-all.sh << 'EOF'
#!/bin/bash

echo "Starting Quran App Services..."
echo ""

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "Stopping all services..."
    kill $BACKEND_PID $ADMIN_PID 2>/dev/null
    exit 0
}

trap cleanup INT TERM

# Start Backend
echo "Starting Backend Server..."
cd "$SCRIPT_DIR/backend"
npm run dev &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"
echo ""

# Wait for backend to start
sleep 3

# Start Admin Panel
echo "Starting Admin Panel..."
cd "$SCRIPT_DIR/admin-panel"
npm run dev &
ADMIN_PID=$!
echo "Admin Panel PID: $ADMIN_PID"
echo ""

echo "=========================================="
echo "All services started!"
echo ""
echo "Backend API:    http://localhost:5000"
echo "Admin Panel:    http://localhost:3000"
echo ""
echo "To start mobile app:"
echo "  cd mobile-app && npx expo start"
echo ""
echo "Press Ctrl+C to stop all services"
echo "=========================================="

wait
EOF

chmod +x start-all.sh
print_success "Created start-all.sh"

# Create Windows batch file
cat > start-all.bat << 'EOF'
@echo off
echo Starting Quran App Services...
echo.

echo Starting Backend Server...
start "Backend" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak > nul

echo Starting Admin Panel...
start "Admin Panel" cmd /k "cd admin-panel && npm run dev"

echo.
echo ==========================================
echo All services started!
echo.
echo Backend API:    http://localhost:5000
echo Admin Panel:    http://localhost:3000
echo.
echo To start mobile app:
echo   cd mobile-app && npx expo start
echo ==========================================
EOF

print_success "Created start-all.bat"

echo ""

# ============================================
# Setup Complete
# ============================================
echo "=========================================="
echo "  Setup Complete!"
echo "=========================================="
echo ""
echo "Your Local IP: $LOCAL_IP"
echo ""
echo "Next Steps:"
echo "-----------"
echo "1. Start PostgreSQL and create database"
echo "2. Update backend/.env with your DB credentials"
echo "3. Run: cd backend && npm run migrate && npm run seed"
echo "4. Start all services: ./start-all.sh"
echo "5. In another terminal: cd mobile-app && npx expo start"
echo "6. Scan QR code with Expo Go app on your Android device"
echo ""
echo "Admin Login:"
echo "  Email: admin@quranapp.com"
echo "  Password: Admin@123"
echo ""
echo "Happy Testing!"
echo "=========================================="
