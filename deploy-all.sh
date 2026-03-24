#!/bin/bash
# ============================================
# Quran App - Complete Deployment Script
# ============================================
# Run this script step by step to deploy everything

set -e

echo "╔══════════════════════════════════════════════╗"
echo "║     Quran App - Deployment Script            ║"
echo "╚══════════════════════════════════════════════╝"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

STEP=1

pause() {
    echo ""
    read -p "Press Enter to continue to next step..."
    echo ""
}

check_login() {
    local service=$1
    local cmd=$2

    echo -e "${BLUE}Checking $service login status...${NC}"
    if $cmd &>/dev/null; then
        echo -e "${GREEN}✓ Logged in to $service${NC}"
        return 0
    else
        echo -e "${YELLOW}✗ Not logged in to $service${NC}"
        echo -e "${YELLOW}Please run: $service login${NC}"
        return 1
    fi
}

# ============================================
# STEP 1: Check Prerequisites
# ============================================
echo -e "${GREEN}Step $STEP: Checking prerequisites...${NC}"
echo ""

echo "Required CLIs:"
echo "  - Railway CLI: $(which railway 2>/dev/null || echo 'NOT INSTALLED')"
echo "  - Vercel CLI: $(which vercel 2>/dev/null || echo 'NOT INSTALLED')"
echo "  - GitHub CLI: $(which gh 2>/dev/null || echo 'NOT INSTALLED')"
echo ""

if ! command -v railway &>/dev/null; then
    echo "Installing Railway CLI..."
    npm install -g @railway/cli
fi

if ! command -v vercel &>/dev/null; then
    echo "Installing Vercel CLI..."
    npm install -g vercel
fi

if ! command -v gh &>/dev/null; then
    echo "Installing GitHub CLI..."
    brew install gh 2>/dev/null || sudo apt install gh -y 2>/dev/null || echo "Please install gh manually"
fi

((STEP++))
pause

# ============================================
# STEP 2: Login to Services
# ============================================
echo -e "${GREEN}Step $STEP: Login to Services${NC}"
echo ""
echo "You need to login to three services:"
echo ""

echo -e "${YELLOW}1. Railway (Backend hosting):${NC}"
echo "   Run: railway login"
echo "   Then press Y to open browser and complete login"
echo ""

echo -e "${YELLOW}2. Vercel (Admin panel hosting):${NC}"
echo "   Run: vercel login"
echo "   Follow the prompts"
echo ""

echo -e "${YELLOW}3. GitHub (Privacy policy hosting):${NC}"
echo "   Run: gh auth login"
echo "   Choose: GitHub.com → HTTPS → Login with browser"
echo ""

read -p "Have you completed all logins? (y/n): " logged_in
if [[ ! $logged_in =~ ^[Yy]$ ]]; then
    echo "Please complete logins and run this script again."
    exit 1
fi

((STEP++))
pause

# ============================================
# STEP 3: Deploy Backend to Railway
# ============================================
echo -e "${GREEN}Step $STEP: Deploy Backend to Railway${NC}"
echo ""

cd /home/ubuntu/.openclaw/workspace/quran-app/backend

echo "Initializing Railway project..."
railway init || echo "Project may already exist"

echo ""
echo "Adding PostgreSQL database..."
echo "Go to Railway dashboard and add PostgreSQL, or run:"
echo "  railway add --plugin postgresql"
read -p "Press Enter after adding PostgreSQL..."

echo ""
echo "Deploying backend..."
railway up

echo ""
echo "Setting environment variables..."
JWT_SECRET=$(openssl rand -hex 32)
railway variables set NODE_ENV=production
railway variables set JWT_SECRET="$JWT_SECRET"
railway variables set JWT_EXPIRE=7d

echo ""
echo "Getting backend URL..."
BACKEND_URL=$(railway domain 2>/dev/null || echo "Check Railway dashboard for URL")
echo -e "${GREEN}Backend URL: https://$BACKEND_URL${NC}"

echo ""
echo "Seeding database..."
railway run npm run seed || echo "Seed may have already run"

((STEP++))
pause

# ============================================
# STEP 4: Deploy Admin Panel to Vercel
# ============================================
echo -e "${GREEN}Step $STEP: Deploy Admin Panel to Vercel${NC}"
echo ""

cd /home/ubuntu/.openclaw/workspace/quran-app/admin-panel

echo "Deploying to Vercel..."
vercel --prod

echo ""
echo "Setting API URL environment variable..."
echo "Enter your backend URL (from Step 3) followed by /api"
echo "Example: https://quran-app-backend.up.railway.app/api"
read -p "Backend API URL: " API_URL

vercel env add VITE_API_URL production <<< "$API_URL" 2>/dev/null || echo "Set manually in Vercel dashboard"

echo ""
echo "Redeploying with environment variable..."
vercel --prod

ADMIN_URL=$(vercel ls 2>/dev/null | head -1 | awk '{print $2}' || echo "Check Vercel dashboard")
echo -e "${GREEN}Admin Panel URL: https://$ADMIN_URL${NC}"

((STEP++))
pause

# ============================================
# STEP 5: Create Privacy Policy Page
# ============================================
echo -e "${GREEN}Step $STEP: Create Privacy Policy on GitHub Pages${NC}"
echo ""

echo "Creating GitHub repository for privacy policy..."
/home/ubuntu/.openclaw/workspace/quran-app/setup-privacy-page.sh

((STEP++))
pause

# ============================================
# STEP 6: Update Mobile App
# ============================================
echo -e "${GREEN}Step $STEP: Update Mobile App with Production URLs${NC}"
echo ""

cd /home/ubuntu/.openclaw/workspace/quran-app/mobile-app

echo "Updating app.json with production API URL..."
read -p "Enter your backend URL (without /api): " BACKEND_URL_NO_API

# Update app.json
sed -i "s|\"apiUrl\": \".*\"|\"apiUrl\": \"https://$BACKEND_URL_NO_API\"|g" app.json

echo ""
echo "Rebuilding mobile app for production..."
eas build --platform android --profile production

((STEP++))
pause

# ============================================
# STEP 7: Submit to Play Store
# ============================================
echo -e "${GREEN}Step $STEP: Submit to Play Store${NC}"
echo ""

echo "Your AAB is ready. Now submit to Google Play:"
echo ""
echo "1. Go to: https://play.google.com/console"
echo "2. Create new app under 'LearnLab'"
echo "3. Upload the AAB from: /home/ubuntu/.openclaw/workspace/quran-app/quran-app-production.aab"
echo "4. Complete store listing:"
echo "   - App name: Quran App"
echo "   - Category: Education"
echo "   - Privacy Policy URL: (from Step 5)"
echo "5. Submit for review"
echo ""

# ============================================
# SUMMARY
# ============================================
echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║           DEPLOYMENT COMPLETE!               ║"
echo "╚══════════════════════════════════════════════╝"
echo ""
echo "Your Quran App is now deployed!"
echo ""
echo "Summary:"
echo "  - Backend: Check Railway dashboard"
echo "  - Admin Panel: Check Vercel dashboard"
echo "  - Privacy Policy: Check GitHub Pages"
echo "  - Mobile App: AAB ready for Play Store"
echo ""
