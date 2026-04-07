# Complete Fix Guide - Frontend to Backend Connection

## **All Issues Found**

### **1. Incorrect Import Paths in API Files**
Your API files have inconsistent import paths:

**Fixed Files:**
- ✅ [`api/contact.js`](api/contact.js:1) - Fixed to use `../backend/models/Contact`
- ✅ [`api/projects.js`](api/projects.js:1) - Fixed to use `../backend/models/Project`
- ✅ [`api/blogs.js`](api/blogs.js:1) - Fixed to use `./config` and `../backend/models/Blog`

**Files with Correct Paths:**
- ✅ [`api/auth.js`](api/auth.js:1) - Already correct
- ✅ [`api/auth/index.js`](api/auth/index.js:1) - Already correct
- ✅ [`api/blogs/index.js`](api/blogs/index.js:1) - Already correct
- ✅ [`api/blogs/[slug].js`](api/blogs/[slug].js:1) - Already correct
- ✅ [`api/contact/index.js`](api/contact/index.js:1) - Already correct
- ✅ [`api/projects/index.js`](api/projects/index.js:1) - Already correct

### **2. Frontend API URL Points to Localhost**
Your [`portfolio-frontend/.env.local`](portfolio-frontend/.env.local:2) has:
```env
NEXT_PUBLIC_API_URL=http://localhost:5001
```

**This won't work in production!** The frontend needs to point to your deployed API URL.

### **3. Monorepo Structure Not Compatible with Vercel**
Your structure:
```
Portfolio/
├── portfolio-frontend/  ← Next.js app
├── api/                 ← Serverless functions
├── backend/             ← Express server (incompatible)
└── vercel.json          ← Configuration
```

## **Complete Solution**

### **Step 1: Deploy API to Vercel**

```bash
# From root directory
vercel login
vercel
# When prompted, use project name: portfolio-api
# Set environment variables (see below)
vercel --prod
```

**Required Environment Variables in Vercel:**
- `MONGODB_URI` - Your MongoDB connection string
- `FIREBASE_PROJECT_ID` - Firebase project ID
- `FIREBASE_CLIENT_EMAIL` - Firebase service account email
- `FIREBASE_PRIVATE_KEY` - Firebase private key (use \n for newlines)
- `JWT_SECRET` - Secret for JWT tokens
- `ADMIN_TOKEN` - Admin authentication token
- `FRONTEND_URL` - Your frontend URL (after deployment)

### **Step 2: Deploy Frontend to Vercel**

```bash
# From portfolio-frontend directory
cd portfolio-frontend
vercel login
vercel
# When prompted, use project name: portfolio-frontend
# Set NEXT_PUBLIC_API_URL to your API deployment URL
vercel --prod
```

**Required Environment Variables in Vercel:**
- `NEXT_PUBLIC_API_URL` - Your API deployment URL (e.g., `https://portfolio-api.vercel.app`)
- `NEXT_PUBLIC_SITE_URL` - Your frontend deployment URL (e.g., `https://portfolio-frontend.vercel.app`)
- `NEXT_PUBLIC_ADMIN_TOKEN` - Admin token (same as API)

### **Step 3: Update Frontend .env.local**

Create/update [`portfolio-frontend/.env.local`](portfolio-frontend/.env.local:1):

```env
# Production Environment Variables
NEXT_PUBLIC_API_URL=https://portfolio-api.vercel.app
NEXT_PUBLIC_SITE_URL=https://portfolio-frontend.vercel.app
NEXT_PUBLIC_ADMIN_TOKEN=your-secure-admin-token
```

### **Step 4: Test the Connection**

```bash
# Test API
curl https://portfolio-api.vercel.app/api/projects

# Test Frontend
curl https://portfolio-frontend.vercel.app/
```

## **Alternative: Single Project Deployment**

If you want everything in one Vercel project, restructure your project:

### **Option A: Move Everything to Root**

```bash
# Move frontend files to root
mv portfolio-frontend/* .
mv portfolio-frontend/.* . 2>/dev/null || true
rmdir portfolio-frontend

# Update vercel.json
```

Create new [`vercel.json`](vercel.json:1):

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "/api/:path*"
    }
  ]
}
```

### **Option B: Use Vercel Monorepo**

Update [`vercel.json`](vercel.json:1):

```json
{
  "buildCommand": "cd portfolio-frontend && npm run build",
  "outputDirectory": "portfolio-frontend/.next",
  "installCommand": "cd portfolio-frontend && npm install",
  "framework": "nextjs",
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "/api/:path*"
    },
    {
      "source": "/(.*)",
      "destination": "/portfolio-frontend/$1"
    }
  ]
}
```

## **Backend Server Issue**

Your [`backend/server.js`](backend/server.js:1) Express server **cannot run on Vercel**.

**Options:**

### **Option 1: Convert to Serverless Functions**
Move all routes from [`backend/routes/`](backend/routes/projects.js:1) to [`api/`](api/projects.js:1) directory.

### **Option 2: Deploy Backend Separately**
Deploy to a platform that supports Node.js servers:
- **Render.com** (Free tier available)
- **Railway.app** (Free tier available)
- **Heroku** (Paid)
- **DigitalOcean App Platform**

**Example: Deploy to Render**

1. Create a `render.yaml` file:
```yaml
services:
  - type: web
    name: portfolio-backend
    env: node
    buildCommand: cd backend && npm install
    startCommand: cd backend && node server.js
    envVars:
      - key: MONGODB_URI
        sync: false
      - key: FIREBASE_PROJECT_ID
        sync: false
      - key: FIREBASE_CLIENT_EMAIL
        sync: false
      - key: FIREBASE_PRIVATE_KEY
        sync: false
      - key: JWT_SECRET
        sync: false
```

2. Push to GitHub and connect to Render

## **Quick Start Scripts**

I've created deployment scripts for you:

### **Deploy API:**
```bash
./deploy-api.sh
```

### **Deploy Frontend:**
```bash
./deploy-frontend.sh
```

## **Troubleshooting**

### **Issue: "Module not found"**
**Fix:** Check that all import paths are correct in API files.

### **Issue: "Cannot connect to database"**
**Fix:** Verify environment variables are set correctly in Vercel dashboard.

### **Issue: CORS errors**
**Fix:** Make sure `FRONTEND_URL` is set in API environment variables.

### **Issue: 404 on API endpoints**
**Fix:** Check that API files are in the correct directory structure.

## **Verification Checklist**

- [ ] All API import paths are correct
- [ ] Frontend API URL points to deployed API (not localhost)
- [ ] Environment variables set in Vercel dashboard
- [ ] API deployment returns JSON data
- [ ] Frontend deployment loads successfully
- [ ] Contact form submits data successfully
- [ ] Projects load from API
- [ ] Blogs load from API

## **Next Steps**

1. **Deploy API first** using `./deploy-api.sh`
2. **Copy the API URL** from the deployment output
3. **Update frontend .env.local** with the API URL
4. **Deploy frontend** using `./deploy-frontend.sh`
5. **Test all functionality** in the deployed application

## **Need Help?**

Check Vercel deployment logs:
1. Go to Vercel dashboard
2. Click on your project
3. Click on the deployment
4. View "Build Logs" and "Function Logs"

For more help, see:
- [Vercel Next.js Deployment Guide](https://vercel.com/docs/frameworks/nextjs)
- [Vercel Serverless Functions](https://vercel.com/docs/functions/serverless-functions)
