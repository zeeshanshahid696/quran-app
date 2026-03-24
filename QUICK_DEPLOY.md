# Quick Deployment Commands

## Prerequisites
Run these login commands in separate terminals (they require browser interaction):

### 1. Login to Railway (Backend)
```bash
railway login
# Press Y → Complete login in browser
```

### 2. Login to Vercel (Admin Panel)
```bash
vercel login
# Choose GitHub/Email → Complete login
```

### 3. Login to GitHub (Privacy Policy)
```bash
gh auth login
# GitHub.com → HTTPS → Yes (browser)
```

---

## Deploy Backend (Railway)
```bash
cd /home/ubuntu/.openclaw/workspace/quran-app/backend

# Initialize project
railway init
# Choose "Create new project" → Name: quran-app-backend

# Add PostgreSQL
railway add --plugin postgresql

# Deploy
railway up

# Set environment variables
railway variables set NODE_ENV=production
railway variables set JWT_SECRET=$(openssl rand -hex 32)
railway variables set JWT_EXPIRE=7d

# Get your backend URL
railway domain

# Seed database
railway run npm run seed
```

**Save your backend URL:** `https://xxx.up.railway.app`

---

## Deploy Admin Panel (Vercel)
```bash
cd /home/ubuntu/.openclaw/workspace/quran-app/admin-panel

# Deploy
vercel --prod
# Choose: Create new project → quran-app-admin

# Set API URL (replace with your backend URL)
vercel env add VITE_API_URL production
# Enter: https://YOUR-BACKEND.up.railway.app/api

# Redeploy
vercel --prod
```

**Save your admin URL:** `https://quran-app-admin.vercel.app`

---

## Create Privacy Policy Page (GitHub Pages)
```bash
# Run the setup script
/home/ubuntu/.openclaw/workspace/quran-app/setup-privacy-page.sh
```

Or manually:
```bash
# Create repo
mkdir -p ~/privacy-policy && cd ~/privacy-policy
git init

# Copy the HTML from setup-privacy-page.sh index.html
# Or create your own

gh repo create quran-app-privacy --public --source=. --push
gh api repos/$(gh api user -q .login)/quran-app-privacy/pages -X POST -f source='{"branch":"main"}'
```

**Your privacy URL:** `https://YOUR_USERNAME.github.io/quran-app-privacy/`

---

## Update & Rebuild Mobile App
```bash
cd /home/ubuntu/.openclaw/workspace/quran-app/mobile-app

# Edit app.json and update apiUrl
nano app.json
# Change: "apiUrl": "https://YOUR-BACKEND.up.railway.app"

# Rebuild
eas build --platform android --profile production
```

---

## Submit to Play Store
1. Go to: https://play.google.com/console
2. Create new app
3. Upload AAB from: `/home/ubuntu/.openclaw/workspace/quran-app/quran-app-production.aab`
4. Fill store listing
5. Submit for review

---

## All-in-One Script
```bash
/home/ubuntu/.openclaw/workspace/quran-app/deploy-all.sh
```
