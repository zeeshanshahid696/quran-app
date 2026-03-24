#!/bin/bash
# Railway Environment Variables Setup Script
# Run this after deploying to Railway

echo "Setting up Railway environment variables..."

# Generate a secure JWT secret
JWT_SECRET=$(openssl rand -hex 32)

# Set required environment variables
railway variables set NODE_ENV=production
railway variables set JWT_SECRET="$JWT_SECRET"
railway variables set JWT_EXPIRE=7d

echo "Environment variables set!"
echo "Your JWT_SECRET is: $JWT_SECRET"
echo ""
echo "Now run: railway run npm run seed"
echo "To populate the database with initial data"
