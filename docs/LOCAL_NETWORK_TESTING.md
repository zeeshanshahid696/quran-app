# Local Network Testing Guide
## Quran App - Android Testing on Local Network

This guide explains how to test your Quran app on Android devices over your local network before publishing to the Play Store.

---

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Backend Server Setup](#backend-server-setup)
3. [Finding Your Local IP Address](#finding-your-local-ip-address)
4. [Mobile App Configuration](#mobile-app-configuration)
5. [Running the App on Your Device](#running-the-app-on-your-device)
6. [Troubleshooting](#troubleshooting)
7. [Publishing to Play Store](#publishing-to-play-store)

---

## Prerequisites

### Required Software
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v14 or higher) or **MySQL** (v8 or higher)
- **Expo CLI** - Install with: `npm install -g expo-cli`
- **Expo Go App** - Install from Play Store on your Android device
- **Git** (optional, for version control)

### Hardware Requirements
- Computer (Windows/Mac/Linux)
- Android device (phone or tablet)
- Both devices connected to the **same Wi-Fi network**

---

## Backend Server Setup

### Step 1: Install Dependencies

```bash
cd quran-app/backend
npm install
```

### Step 2: Configure Environment Variables

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Edit the `.env` file with your settings:

```env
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
DB_PASSWORD=your_password
DB_NAME=quran_app_dev

# JWT Configuration
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d

# Stripe (for payments - optional for testing)
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_key

# Firebase (for notifications - optional for testing)
FIREBASE_PROJECT_ID=your_project_id
```

### Step 3: Setup Database

**For PostgreSQL:**
```bash
# Create database
createdb quran_app_dev

# Run migrations
npm run migrate

# Seed database with Quran data
npm run seed
```

**For MySQL:**
```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE quran_app_dev;

# Update .env to use MySQL
DB_DIALECT=mysql
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=quran_app_dev
```

### Step 4: Start the Backend Server

```bash
npm run dev
```

You should see output like:
```
========================================
  Quran App Backend Server
========================================
  Environment: development
  Port: 5000
  
  Available endpoints:
  - Health:    http://localhost:5000/health
  - API:       http://localhost:5000/api
========================================
```

---

## Finding Your Local IP Address

### Windows

**Method 1: Using Command Prompt**
```cmd
ipconfig
```

Look for "IPv4 Address" under your active network adapter:
```
Wireless LAN adapter Wi-Fi:
   IPv4 Address. . . . . . . . . . . : 192.168.1.100
```

**Method 2: Using PowerShell**
```powershell
(Get-NetIPAddress -AddressFamily IPv4 | Where-Object {$_.InterfaceAlias -like "*Wi-Fi*"}).IPAddress
```

### macOS

```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

Or:
```bash
ipconfig getifaddr en0
```

### Linux

```bash
ip addr show | grep "inet " | grep -v 127.0.0.1
```

Or:
```bash
hostname -I
```

**Your local IP will be something like:** `192.168.1.100` or `10.0.0.5`

---

## Mobile App Configuration

### Step 1: Update API Configuration

Edit `mobile-app/app.json`:

```json
{
  "expo": {
    "extra": {
      "apiUrl": "https://your-production-api.com",
      "apiUrlDevelopment": "http://YOUR_LOCAL_IP:5000"
    }
  }
}
```

**Replace `YOUR_LOCAL_IP` with your actual local IP address.**

Example:
```json
"apiUrlDevelopment": "http://192.168.1.100:5000"
```

### Step 2: Update API Service

Edit `mobile-app/src/services/api.ts`:

```typescript
const DEV_API_URL = Constants.expoConfig?.extra?.apiUrlDevelopment || 'http://192.168.1.100:5000';
```

### Step 3: Configure CORS on Backend

The backend is already configured to accept requests from local network IPs. The CORS configuration in `server.js` includes:

```javascript
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      // ... other origins
      /^http:\/\/192\.168\.\d+\.\d+(:\d+)?$/,
      /^http:\/\/10\.\d+\.\d+\.\d+(:\d+)?$/,
    ];
    // ...
  }
};
```

---

## Running the App on Your Device

### Step 1: Start the Mobile App

```bash
cd mobile-app
npm install
npx expo start
```

### Step 2: Connect Your Android Device

**Option A: Using Expo Go (Recommended for Testing)**

1. Install **Expo Go** from Google Play Store
2. Make sure your phone and computer are on the **same Wi-Fi network**
3. Open Expo Go app
4. Scan the QR code shown in the terminal
5. The app will load on your device

**Option B: Using Android Emulator**

```bash
# Start Android emulator
npx expo start --android
```

**Option C: Using USB Connection**

```bash
# Connect device via USB and enable USB debugging
npx expo start --localhost --android
```

### Step 3: Test the Connection

1. Open the app on your device
2. Try to login or register
3. Check the backend terminal for incoming requests
4. If successful, you'll see API calls in the backend logs

---

## Troubleshooting

### Issue 1: "Network Error" or "Connection Refused"

**Solution:**
1. Verify both devices are on the same Wi-Fi network
2. Check your firewall settings:
   - **Windows:** Allow Node.js through Windows Defender Firewall
   - **Mac:** Check Security & Privacy > Firewall
3. Try accessing the API from your phone's browser:
   ```
   http://YOUR_LOCAL_IP:5000/health
   ```
4. If the above doesn't work, try disabling firewall temporarily for testing

### Issue 2: CORS Errors

**Solution:**
1. Verify the IP in `apiUrlDevelopment` matches your computer's IP
2. Check backend CORS configuration
3. Try adding your specific IP to the allowed origins:
   ```javascript
   allowedOrigins: [
     'http://192.168.1.100:5000',
     'http://192.168.1.100:19006',
   ]
   ```

### Issue 3: Database Connection Errors

**Solution:**
1. Verify PostgreSQL/MySQL is running:
   ```bash
   # PostgreSQL
   pg_isready
   
   # MySQL
   mysqladmin ping
   ```
2. Check database credentials in `.env`
3. Ensure database exists:
   ```bash
   # PostgreSQL
   psql -l
   
   # MySQL
   SHOW DATABASES;
   ```

### Issue 4: Expo Go Not Loading

**Solution:**
1. Clear Expo Go app cache
2. Restart the Expo development server
3. Try using tunnel mode:
   ```bash
   npx expo start --tunnel
   ```
4. Check if your router blocks port 19000

### Issue 5: Slow Network Performance

**Solution:**
1. Use 5GHz Wi-Fi band if available
2. Move closer to the router
3. Close other bandwidth-heavy applications
4. Use USB connection for faster testing

---

## Testing Checklist

### Basic Functionality
- [ ] App launches without errors
- [ ] Can connect to backend API
- [ ] User registration works
- [ ] User login works
- [ ] Surah list loads
- [ ] Ayah display works
- [ ] Translations load
- [ ] Audio playback works

### Features to Test
- [ ] Bookmark creation
- [ ] Bookmark retrieval
- [ ] Memorization tracking
- [ ] Reading progress
- [ ] Search functionality
- [ ] Theme switching (light/dark)
- [ ] Font size changes
- [ ] Prayer times (if implemented)

### Offline Testing
- [ ] App works without internet (if offline mode implemented)
- [ ] Data syncs when back online

---

## Publishing to Play Store

### Step 1: Build Production Version

Update `mobile-app/app.json`:
```json
{
  "expo": {
    "extra": {
      "apiUrl": "https://your-production-api.com"
    }
  }
}
```

### Step 2: Configure EAS Build

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure
```

### Step 3: Build for Android

```bash
# Build APK for testing
eas build --platform android --profile preview

# Build AAB for Play Store
eas build --platform android --profile production
```

### Step 4: Submit to Play Store

```bash
# Submit to Play Store
eas submit --platform android
```

---

## Advanced: Using ngrok for Remote Testing

If you need to test with people outside your local network:

```bash
# Install ngrok
npm install -g ngrok

# Expose your backend
ngrok http 5000

# Use the HTTPS URL provided by ngrok in your app configuration
```

---

## Security Notes for Production

Before publishing:

1. **Change JWT secrets** to strong random strings
2. **Enable HTTPS** on your production API
3. **Configure proper CORS** with only your domain
4. **Set up environment variables** securely
5. **Remove debug tokens** and test accounts
6. **Enable rate limiting** properly
7. **Set up monitoring** and logging

---

## Quick Reference Commands

```bash
# Start backend
npm run dev

# Start mobile app
npx expo start

# Start with tunnel (for external testing)
npx expo start --tunnel

# Build for Android
eas build --platform android

# Submit to Play Store
eas submit --platform android

# Check local IP (Windows)
ipconfig

# Check local IP (Mac/Linux)
ifconfig | grep "inet "
```

---

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the backend logs for errors
3. Check Expo documentation: https://docs.expo.dev/
4. Review React Native documentation: https://reactnative.dev/

---

**Happy Testing! 🚀**
