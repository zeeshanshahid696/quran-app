# Quran App - Complete Islamic Learning Platform

A comprehensive Quran application with backend API, mobile app (React Native/Expo), and admin panel. Features include Quran reading with multiple translations, audio recitation, memorization tracking, bookmarks, prayer times, and premium subscription management.

---

## 📁 Project Structure

```
quran-app/
├── backend/              # Node.js/Express API
│   ├── models/          # Database models
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth, validation, error handling
│   ├── scripts/         # Database seeding
│   └── server.js        # Main server file
├── mobile-app/          # React Native (Expo) App
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── screens/     # App screens
│   │   ├── navigation/  # Navigation config
│   │   ├── context/     # React Context providers
│   │   └── services/    # API services
│   └── App.tsx          # Main entry point
├── admin-panel/         # React Admin Dashboard
│   ├── src/
│   │   ├── components/  # Admin components
│   │   ├── pages/       # Admin pages
│   │   └── contexts/    # Auth context
│   └── App.tsx          # Main entry point
├── database/            # Database schemas and migrations
└── docs/                # Documentation
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- PostgreSQL 14+ or MySQL 8+
- Expo CLI (`npm install -g expo-cli`)

### 1. Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your database credentials

# Setup database
npm run migrate
npm run seed

# Start server
npm run dev
```

### 2. Mobile App Setup

```bash
cd mobile-app
npm install

# Update app.json with your local IP for testing

# Start Expo
npx expo start
```

### 3. Admin Panel Setup

```bash
cd admin-panel
npm install
npm run dev
```

---

## 📱 Features

### Core Quran Features
- ✅ Complete Quran text (Arabic Uthmani script)
- ✅ Multiple translations (Sahih International, Yusuf Ali, etc.)
- ✅ Tafsir/Commentary (Ibn Kathir, Jalalayn, etc.)
- ✅ Word-by-word analysis
- ✅ Multiple reciters (Alafasy, Sudais, Basit, etc.)
- ✅ Audio playback with speed control
- ✅ Verse bookmarking with folders
- ✅ Last read position tracking

### Learning Features
- ✅ Memorization mode (Hifz assistant)
- ✅ Spaced repetition system (SRS)
- ✅ Reading goals & progress tracking
- ✅ Daily review queue
- ✅ Thematic search

### Utility Features
- ✅ Prayer times calculation
- ✅ Qibla direction finder
- ✅ Islamic calendar (Hijri)
- ✅ Verse sharing with templates

### Premium Features
- ✅ Offline access
- ✅ All translations
- ✅ All reciters
- ✅ Advanced bookmarks
- ✅ Ad-free experience
- ✅ Cloud sync

### Admin Features
- ✅ User management
- ✅ Subscription management
- ✅ Payment tracking (Stripe)
- ✅ Ad configuration (AdMob)
- ✅ Analytics dashboard
- ✅ Content management

---

## 🔧 Technology Stack

### Backend
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Database:** PostgreSQL (with Sequelize ORM)
- **Authentication:** JWT
- **Payments:** Stripe
- **Notifications:** Firebase
- **File Storage:** Cloudinary

### Mobile App
- **Framework:** React Native with Expo
- **State Management:** Zustand + React Query
- **UI Library:** React Native Paper
- **Audio:** Expo AV
- **Storage:** AsyncStorage + SecureStore
- **Ads:** Google Mobile Ads

### Admin Panel
- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **State:** Zustand + React Query

---

## 📊 Database Schema

### Core Tables
- `users` - User accounts and profiles
- `surahs` - 114 Surahs of Quran
- `ayahs` - 6236 verses
- `translations` - Multi-language translations
- `tafsirs` - Quranic commentary
- `word_analyses` - Word-by-word breakdown
- `reciters` - Audio reciters
- `audio_files` - Audio file URLs

### User Data Tables
- `bookmarks` - User bookmarks
- `bookmark_folders` - Bookmark organization
- `memorization_status` - Hifz progress
- `reading_goals` - User reading targets
- `reading_progress` - Daily reading stats
- `user_settings` - App preferences

### Premium Tables
- `subscriptions` - Premium subscriptions
- `payments` - Payment records
- `ad_configs` - Advertisement settings

---

## 🔐 Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=quran_app
JWT_SECRET=your-secret-key
STRIPE_SECRET_KEY=sk_test_...
FIREBASE_PROJECT_ID=...
```

### Mobile App (app.json)
```json
{
  "extra": {
    "apiUrl": "https://api.yourapp.com",
    "apiUrlDevelopment": "http://192.168.1.100:5000"
  }
}
```

---

## 📚 API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user

### Quran
- `GET /api/quran/surahs` - List all Surahs
- `GET /api/quran/surahs/:number` - Get Surah with Ayahs
- `GET /api/quran/ayahs/:verseKey` - Get specific Ayah
- `GET /api/quran/pages/:pageNumber` - Get page content
- `GET /api/quran/juz/:juzNumber` - Get Juz content

### User
- `GET /api/users/profile` - Get profile
- `PATCH /api/users/profile` - Update profile
- `GET /api/users/settings` - Get settings
- `PATCH /api/users/settings` - Update settings

### Bookmarks
- `GET /api/bookmarks` - List bookmarks
- `POST /api/bookmarks` - Create bookmark
- `DELETE /api/bookmarks/:id` - Delete bookmark

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/users` - List users
- `PATCH /api/admin/users/:id` - Update user
- `GET /api/admin/payments` - List payments
- `GET /api/admin/subscriptions` - List subscriptions

---

## 🧪 Testing

### Local Network Testing
See [docs/LOCAL_NETWORK_TESTING.md](docs/LOCAL_NETWORK_TESTING.md) for detailed instructions on testing the app on your local network.

Quick steps:
1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Update `mobile-app/app.json` with your IP
3. Start backend: `npm run dev`
4. Start mobile app: `npx expo start`
5. Scan QR code with Expo Go app

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Mobile app tests
cd mobile-app
npm test
```

---

## 📦 Building for Production

### Backend
```bash
cd backend
npm start
```

### Mobile App (Android)
```bash
cd mobile-app

# Build APK
eas build --platform android --profile preview

# Build AAB for Play Store
eas build --platform android --profile production
```

### Admin Panel
```bash
cd admin-panel
npm run build
```

---

## 🚀 Deployment

### Backend Deployment (Render/Railway/Heroku)
1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables
4. Deploy

### Mobile App (Play Store)
1. Build production AAB: `eas build --platform android`
2. Submit to Play Store: `eas submit --platform android`

### Admin Panel (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy `dist/` folder

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- Quran text from [Tanzil](https://tanzil.net/)
- Translations from various sources
- Audio from [EveryAyah](https://everyayah.com/)

---

## 📞 Support

For support, email support@yourapp.com or join our Discord community.

---

**Built with ❤️ for the Ummah**
