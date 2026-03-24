# Quran App - Quick Start Card

## ⚡ 5-Minute Setup

### 1. Run Setup Script

**Mac/Linux:**
```bash
cd quran-app
chmod +x setup.sh && ./setup.sh
```

**Windows:**
```cmd
cd quran-app
setup.bat
```

### 2. Setup Database

```bash
# Start PostgreSQL
brew services start postgresql  # macOS
sudo service postgresql start   # Linux

# Create database
createdb quran_app_dev

# Run migrations & seed
cd backend
npm run migrate
npm run seed
```

### 3. Start All Services

```bash
# From project root
./start-all.sh        # Mac/Linux
start-all.bat         # Windows
```

### 4. Start Mobile App

```bash
cd mobile-app
npx expo start
```

### 5. Test on Android

1. Install **Expo Go** from Play Store
2. Scan QR code with Expo Go
3. Test the app!

---

## 🔑 Default Login

| Service | URL | Credentials |
|---------|-----|-------------|
| Admin Panel | http://localhost:3000 | admin@quranapp.com / Admin@123 |
| Backend API | http://localhost:5000 | - |

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| "Network Error" | Check firewall, ensure same Wi-Fi |
| "Connection Refused" | Verify backend is running |
| Database error | Start PostgreSQL, check credentials |
| Expo won't load | Clear cache, restart Expo |

---

## 📱 Your Local IP

Find your IP to configure the mobile app:

```bash
# Windows
ipconfig | findstr IPv4

# Mac
ifconfig | grep "inet " | head -1

# Linux
hostname -I
```

**Update in:** `mobile-app/app.json`

```json
"apiUrlDevelopment": "http://YOUR_IP:5000"
```

---

## ✅ Testing Checklist

- [ ] Backend running on http://localhost:5000
- [ ] Admin panel on http://localhost:3000
- [ ] Mobile app loads via Expo Go
- [ ] Can register/login on device
- [ ] Surah list loads
- [ ] Can play audio

---

**Need help?** See `SETUP_GUIDE.md` for detailed instructions.
