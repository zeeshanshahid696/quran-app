# Quran App - Complete Deployment Guide

## 📱 Mobile App Status: READY

### Files Generated:
- **Development APK**: `/home/ubuntu/.openclaw/workspace/quran-app/quran-app-dev.apk`
- **Production AAB**: `/home/ubuntu/.openclaw/workspace/quran-app/quran-app-production.aab`

### Direct Download Links:
- Dev APK: https://expo.dev/artifacts/eas/rhQn9HfZHoZgyf8ciUW6Rz.apk
- Production AAB: https://expo.dev/artifacts/eas/bWbbsEf5yZ8Vcd6xacvFAp.aab

---

## 🚀 Step-by-Step Play Store Submission

### Step 1: Prepare Store Assets

You need these assets:

| Asset | Size | Description |
|-------|------|-------------|
| App Icon | 512x512 | High-res icon for Play Store |
| Feature Graphic | 1024x500 | Banner image |
| Phone Screenshots | 1080x1920 | 2-8 screenshots |
| Tablet Screenshots | 2560x1600 | Optional, for tablets |

### Step 2: Go to Google Play Console

1. Open: https://play.google.com/console
2. Select your app under "LearnLab" or create new app
3. Fill in app details:
   - **App name**: Quran App
   - **Package name**: com.zeeshanshahid.quranapp
   - **Category**: Education or Lifestyle
   - **Privacy Policy URL**: (see below)

### Step 3: Privacy Policy

Host this file online (Google Sites, GitHub Pages, etc.):
- Privacy Policy file: `/home/ubuntu/.openclaw/workspace/quran-app/docs/PRIVACY_POLICY.md`

**Quick option - GitHub Pages:**
1. Create a GitHub repository
2. Push the PRIVACY_POLICY.md file
3. Enable GitHub Pages in repo settings
4. Use the URL: `https://yourusername.github.io/repo-name/PRIVACY_POLICY.md`

### Step 4: Upload AAB

1. In Play Console, go to **Production** → **Create new release**
2. Upload: `quran-app-production.aab`
3. Add release notes (what's new in this version)

### Step 5: Complete Store Listing

Fill in all required sections:
- [ ] App name and description
- [ ] Screenshots (phone + tablet)
- [ ] Feature graphic
- [ ] App category
- [ ] Contact details
- [ ] Privacy policy URL
- [ ] Content rating questionnaire
- [ ] Target audience selection

### Step 6: Submit for Review

1. Click **Review release**
2. Click **Start rollout to Production**
3. Wait for Google review (typically 1-3 days)

---

## 🖥️ Backend Deployment

### Option A: Railway (Recommended)

1. **Login to Railway:**
   ```bash
   railway login
   ```

2. **Deploy:**
   ```bash
   cd /home/ubuntu/.openclaw/workspace/quran-app/backend
   railway init
   railway up
   ```

3. **Add PostgreSQL database:**
   - In Railway dashboard, click "Add" → "PostgreSQL"
   - Copy the database URL

4. **Set environment variables:**
   ```
   NODE_ENV=production
   DB_DIALECT=postgres
   DB_HOST=<from-postgres-addon>
   DB_PORT=5432
   DB_USER=<from-postgres-addon>
   DB_PASSWORD=<from-postgres-addon>
   DB_NAME=<from-postgres-addon>
   JWT_SECRET=<generate-a-secure-secret>
   ADMIN_PANEL_URL=https://your-admin-panel.vercel.app
   ```

5. **Seed the database:**
   ```bash
   railway run npm run seed
   ```

### Option B: Render (Free Tier Available)

1. Go to https://render.com
2. Create account and connect GitHub
3. Create new Web Service
4. Connect your repository
5. Set:
   - Build Command: `npm install`
   - Start Command: `npm start`
6. Add PostgreSQL database
7. Set environment variables

---

## 🎨 Admin Panel Deployment (Vercel)

### Step 1: Login to Vercel
```bash
vercel login
```

### Step 2: Deploy
```bash
cd /home/ubuntu/.openclaw/workspace/quran-app/admin-panel
vercel --prod
```

### Step 3: Set Environment Variable

In Vercel dashboard:
- Go to your project → Settings → Environment Variables
- Add: `VITE_API_URL` = `https://your-backend-url.up.railway.app/api`

### Step 4: Redeploy
After setting the variable, redeploy the project.

---

## 🔗 Update Mobile App with Backend URL

After deploying your backend, update the API URL:

1. Edit `mobile-app/app.json`:
   ```json
   "apiUrl": "https://your-backend-url.up.railway.app"
   ```

2. Rebuild the app:
   ```bash
   cd mobile-app
   eas build --platform android --profile production
   ```

3. Upload new AAB to Play Store

---

## 📋 Post-Launch Checklist

### Immediate:
- [ ] Backend deployed and running
- [ ] Admin panel deployed and accessible
- [ ] AAB uploaded to Play Store
- [ ] Store listing complete
- [ ] Submitted for review

### After Approval:
- [ ] Monitor crash reports (add Firebase Crashlytics)
- [ ] Monitor API logs for errors
- [ ] Set up uptime monitoring (UptimeRobot)
- [ ] Create feedback channel for users

### Ongoing:
- [ ] Regular database backups
- [ ] Monitor Play Store reviews
- [ ] Plan feature updates

---

## 🆘 Troubleshooting

### App Crashes on Launch
- Check if API URL is correct
- Verify backend is accessible
- Check Android logs via `adb logcat`

### Play Store Rejection
- Read rejection email carefully
- Fix the specific issue mentioned
- Update the app and resubmit

### API Connection Issues
- Verify CORS settings on backend
- Check if backend URL uses HTTPS
- Test API directly with curl/Postman

### Database Errors
- Verify PostgreSQL connection string
- Check if database exists
- Run migrations/seed scripts

---

## 📞 Support Resources

- **EAS Build Logs**: https://expo.dev/accounts/zeeshanshahid/projects/quran-app/builds
- **Play Console Help**: https://support.google.com/googleplay/android-developer
- **Railway Docs**: https://docs.railway.app
- **Vercel Docs**: https://vercel.com/docs
