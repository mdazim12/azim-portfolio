#!/bin/bash

# Quick deployment script for portfolio-frontend to Vercel
echo "🚀 Deploying Portfolio Frontend to Vercel..."
echo ""

# Check if we're in the right directory
if [ ! -f "portfolio-frontend/package.json" ]; then
    echo "❌ Error: portfolio-frontend/package.json not found!"
    echo "Please run this script from the Portfolio root directory."
    exit 1
fi

# Navigate to frontend directory
cd portfolio-frontend

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "⚠️  Warning: .env.local not found"
    echo "Creating .env.local template..."
    cat > .env.local << EOF
NEXT_PUBLIC_API_URL=https://your-api-url.vercel.app
EOF
    echo "✅ Created .env.local - please update NEXT_PUBLIC_API_URL"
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
echo "✅ Deployment complete!"
echo ""
echo "📝 Next steps:"
echo "1. Copy your frontend URL from above"
echo "2. Update NEXT_PUBLIC_API_URL in .env.local if needed"
echo "3. Deploy your API separately from the root directory"
echo ""
