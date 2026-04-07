#!/bin/bash

# Quick deployment script for API to Vercel
echo "🚀 Deploying Portfolio API to Vercel..."
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found in root directory!"
    echo "Please run this script from the Portfolio root directory."
    exit 1
fi

# Check if api directory exists
if [ ! -d "api" ]; then
    echo "❌ Error: api directory not found!"
    exit 1
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Deploy to Vercel
echo "🌐 Deploying to Vercel..."
echo ""

# Check if vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📥 Installing Vercel CLI..."
    npm install -g vercel
fi

# Deploy
vercel --prod

echo ""
echo "✅ API Deployment complete!"
echo ""
echo "📝 Next steps:"
echo "1. Copy your API URL from above"
echo "2. Update NEXT_PUBLIC_API_URL in portfolio-frontend/.env.local"
echo "3. Redeploy frontend with: ./deploy-frontend.sh"
echo ""
echo "🔧 Required Environment Variables (set in Vercel dashboard):"
echo "   - MONGODB_URI"
echo "   - FIREBASE_PROJECT_ID"
echo "   - FIREBASE_CLIENT_EMAIL"
echo "   - FIREBASE_PRIVATE_KEY"
echo "   - JWT_SECRET"
echo ""
