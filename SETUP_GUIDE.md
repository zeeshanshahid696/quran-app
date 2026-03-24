# Quran App - Complete Setup Guide

This guide will walk you through setting up the Quran App for local network testing on your Android device.

---

## 📋 Prerequisites

Before starting, ensure you have:

1. **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
2. **PostgreSQL** (v14 or higher) - [Download](https://www.postgresql.org/download/)
3. **Expo CLI** - Will be installed automatically
4. **Expo Go App** - Install from Google Play Store on your Android device
5. **Android Device** - Phone or tablet with Expo Go installed
6. **Same Wi-Fi Network** - Both your computer and Android device must be on the same network

---

## 🚀 Quick Setup (Automated)

### For macOS/Linux:

```bash
cd /mnt/okcomputer/output/quran-app
chmod +x setup.sh
./setup.sh
```

### For Windows:

```cmd
cd C:\path\to\quran-app
setup.bat
```

The setup script will:
1. ✅ Check prerequisites
2. ✅ Detect your local IP address
3. ✅ Install all dependencies
4. ✅ Configure the mobile app with your IP
5. ✅ Create start scripts

---

## 🔧 Manual Setup (Step-by-Step)

If the automated setup doesn't work, follow these steps:

### Step 1: Find Your Local IP Address

**Windows:**
```cmd
ipconfig
```
Look for "IPv4 Address" (e.g., `192.168.1.100`)

**Mac:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**Linux:**
```bash
hostname -I
```

**Your IP will look like:** `192.168.1.100` or `10.0.0.5`

---

### Step 2: Setup Backend

```bash
cd quran-app/backend
npm install
```

Create `.env` file:
```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=quran_app_dev
```

---

### Step 3: Setup PostgreSQL Database

**Start PostgreSQL:**

```bash
# macOS with Homebrew
brew services start postgresql

# Ubuntu/Debian
sudo service postgresql start

# Windows
# Start from Services panel or pgAdmin
```

**Create Database:**

```bash
# Using createdb command
createdb quran_app_dev

# OR using psql
psql -c "CREATE DATABASE quran_app_dev;"
```

**Run Migrations & Seed:**

```bash
cd quran-app/backend
npm run migrate
npm run seed
```

This will create:
- All 114 Surahs
- Sample reciters
- Default themes
- Admin user (admin@quranapp.com / Admin@123)

---

### Step 4: Setup Mobile App

```bash
cd quran-app/mobile-app
npm install
```

**Configure your IP in `app.json`:**

```json
{
  "expo": {
    "extra": {
      "apiUrlDevelopment": "http://YOUR_LOCAL_IP:5000"
    }
  }
}
```

Replace `YOUR_LOCAL_IP` with your actual IP (e.g., `192.168.1.100`)

---

### Step 5: Setup Admin Panel

```bash
cd quran-app/admin-panel
npm install
```

---

## 🏃 Running the Application

### Option 1: Using Start Scripts

**macOS/Linux:**
```bash
./start-all.sh
```

**Windows:**
```cmd
start-all.bat
```

### Option 2: Manual Start (Multiple Terminals)

**Terminal 1 - Backend:**
```bash
cd quran-app/backend
npm run dev
```

**Terminal 2 - Admin Panel:**
```bash
cd quran-app/admin-panel
npm run dev
```

**Terminal 3 - Mobile App:**
```bash
cd quran-app/mobile-app
npx expo start
```

---

## 📱 Testing on Your Android Device

### Step 1: Install Expo Go

1. Open Google Play Store on your Android device
2. Search for "Expo Go"
3. Install the app

### Step 2: Connect to Same Wi-Fi

Ensure your Android device and computer are connected to the **same Wi-Fi network**.

### Step 3: Start the App

1. After running `npx expo start`, you'll see a QR code in the terminal
2. Open Expo Go app on your Android device
3. Tap "Scan QR Code"
4. Scan the QR code from your terminal
5. The app will load on your device!

---

## 🔍 Verifying the Connection

### Test 1: Check Backend is Running

Open your phone's browser and go to:
```
http://YOUR_LOCAL_IP:5000/health
```

You should see:
```json
{
  "status": "OK",
  "environment": "development"
}
```

### Test 2: Check in the App

1. Open the app on your device
2. Try to register a new account
3. If registration succeeds, everything is working!

---

## 🛠️ Troubleshooting

### Issue 1: "Network Error" in App

**Cause:** Phone can't reach backend

**Solutions:**
1. Verify both devices are on same Wi-Fi
2. Check Windows Firewall / Mac Security settings
3. Temporarily disable firewall for testing:
   - **Windows:** Windows Defender Firewall → Turn off
   - **Mac:** System Preferences → Security → Firewall → Turn off

4. Test with phone browser:
   ```
   http://YOUR_IP:5000/health
   ```

### Issue 2: "Connection Refused"

**Cause:** Backend not running or wrong IP

**Solutions:**
1. Verify backend is running (check terminal)
2. Double-check IP address in `app.json`
3. Try using your computer's actual IP, not localhost

### Issue 3: Database Connection Error

**Cause:** PostgreSQL not running or wrong credentials

**Solutions:**
```bash
# Check if PostgreSQL is running
pg_isready

# If not, start it
brew services start postgresql  # macOS
sudo service postgresql start   # Linux

# Verify database exists
psql -l | grep quran_app_dev
```

### Issue 4: Expo Go Won't Load

**Solutions:**
1. Clear Expo Go app cache
2. Restart Expo development server
3. Try tunnel mode:
   ```bash
   npx expo start --tunnel
   ```

### Issue 5: CORS Errors

**Cause:** Backend rejecting requests from your IP

**Solution:** The backend is already configured to accept local IPs. If issues persist, add your IP explicitly in `backend/server.js`:

```javascript
const allowedOrigins = [
  'http://192.168.1.100:5000',  // Add your IP
  'http://192.168.1.100:19006', // Add your IP with Expo port
];
```

---

## 📊 Default Login Credentials

After running `npm run seed`:

| Role | Email | Password |
|------|-------|----------|
| Super Admin | `admin@quranapp.com` | `Admin@123` |

---

## 🌐 Access Points When Running

| Service | URL | Description |
|---------|-----|-------------|
| Backend API | `http://localhost:5000` | Main API server |
| Backend Health | `http://localhost:5000/health` | Health check |
| Admin Panel | `http://localhost:3000` | Web admin dashboard |
| Mobile App | Expo QR Code | Android app via Expo Go |

---

## 📝 Useful Commands

```bash
# Check local IP (Windows)
ipconfig | findstr IPv4

# Check local IP (Mac/Linux)
ifconfig | grep "inet " | head -1

# Start PostgreSQL
brew services start postgresql

# Stop PostgreSQL
brew services stop postgresql

# View database
psql quran_app_dev

# Reset database
npm run migrate
npm run seed
```

---

## 🚀 Next Steps After Testing

Once testing is successful:

1. **Build for Production:**
   ```bash
   cd mobile-app
   eas build --platform android
   ```

2. **Submit to Play Store:**
   ```bash
   eas submit --platform android
   ```

3. **Deploy Backend:**
   - Use Render, Railway, or Heroku
   - Update `apiUrl` in app.json to production URL

---

## 📞 Need Help?

If you encounter issues:

1. Check the troubleshooting section above
2. Review backend logs for errors
3. Verify all services are running
4. Check firewall settings

---

**Happy Testing! 🎉**
