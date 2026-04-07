# Vercel 404 Error Fix Guide

## **Root Cause Analysis**

Your Vercel deployments are returning 404 errors because of **structural and configuration issues**:

### **Problem 1: Monorepo Structure Not Properly Configured**
```
Portfolio/
├── portfolio-frontend/    # Next.js app (should be at root or properly configured)
├── api/                   # Serverless functions
├── backend/               # Express server (won't work on Vercel)
└── vercel.json           # Incomplete configuration
```

### **Problem 2: Missing Root Route Handler**
Your [`vercel.json`](vercel.json:1) only handled `/api/*` routes but had no configuration for serving the frontend at `/`.

### **Problem 3: Backend Server Incompatibility**
The [`backend/server.js`](backend/server.js:1) Express server cannot run on Vercel - Vercel only supports serverless functions, not long-running servers.

---

## **Solutions (Choose One)**

### **Solution 1: Deploy Frontend Separately (RECOMMENDED)**

Deploy [`portfolio-frontend/`](portfolio-frontend/package.json:1) as a separate Vercel project:

```bash
# From portfolio-frontend directory
cd portfolio-frontend
vercel link
vercel --prod
```

**Then deploy API functions separately:**
```bash
# From root directory
vercel link
vercel --prod
```

**Update frontend environment variables** to point to the API URL.

---

### **Solution 2: Restructure for Single Deployment**

Move all Next.js files to the root:

```bash
# Move frontend contents to root
mv portfolio-frontend/* .
mv portfolio-frontend/.* . 2>/dev/null || true
rmdir portfolio-frontend

# Update vercel.json to standard Next.js config
```

Then create a proper [`vercel.json`](vercel.json:1):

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

---

### **Solution 3: Use Vercel's Monorepo Support**

Create [`vercel.json`](vercel.json:1) with proper workspace configuration:

```json
{
  "buildCommand": "cd portfolio-frontend && npm install && npm run build",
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

---

## **Backend Server Issue**

Your [`backend/server.js`](backend/server.js:1) Express server **cannot run on Vercel**. You have two options:

### **Option A: Convert to Serverless Functions**
Move routes from [`backend/routes/`](backend/routes/projects.js:1) to Vercel serverless functions in [`api/`](api/projects.js:1).

### **Option B: Deploy Backend Separately**
Deploy the backend to a platform that supports Node.js servers:
- Render.com
- Railway.app
- Heroku
- DigitalOcean App Platform

---

## **Quick Fix Steps**

### **For Immediate Frontend Deployment:**

1. **Deploy frontend separately:**
   ```bash
   cd portfolio-frontend
   vercel login
   vercel
   # Follow prompts, then:
   vercel --prod
   ```

2. **Deploy API separately:**
   ```bash
   cd ..
   vercel
   # Deploy to a different project name
   ```

3. **Update frontend API URLs** in [`portfolio-frontend/src/components/`](portfolio-frontend/src/components/Contact.tsx:1) to point to the API deployment URL.

---

## **Environment Variables Needed**

Make sure these are set in Vercel:

**For API Deployment:**
- `MONGODB_URI` - MongoDB connection string
- `FIREBASE_PROJECT_ID` - Firebase project ID
- `FIREBASE_CLIENT_EMAIL` - Firebase service account email
- `FIREBASE_PRIVATE_KEY` - Firebase private key
- `JWT_SECRET` - Secret for JWT tokens

**For Frontend Deployment:**
- `NEXT_PUBLIC_API_URL` - URL of your deployed API

---

## **Verification Steps**

After deployment:

1. **Check frontend:** Visit your Vercel URL - should show the portfolio
2. **Check API:** Visit `https://your-api-url.vercel.app/api/projects` - should return JSON
3. **Check logs:** Go to Vercel dashboard → Deployments → View logs

---

## **Common Issues & Fixes**

### **Issue: "Module not found" errors**
**Fix:** Make sure all dependencies are in [`portfolio-frontend/package.json`](portfolio-frontend/package.json:1)

### **Issue: API routes return 404**
**Fix:** Ensure API files are in the `api/` directory at the root of the deployment

### **Issue: Build fails**
**Fix:** Check build logs in Vercel dashboard for specific error messages

---

## **Recommended Architecture**

```
portfolio-frontend/     → Deploy to Vercel (Next.js)
api/                    → Deploy to Vercel (Serverless)
backend/                → Deploy to Render/Railway (Express)
```

This separation gives you:
- ✅ Free hosting for frontend
- ✅ Serverless API scaling
- ✅ Full backend capabilities
- ✅ Independent deployments

---

## **Next Steps**

1. **Choose your deployment strategy** (Solution 1, 2, or 3)
2. **Deploy frontend to Vercel**
3. **Deploy API to Vercel** (or backend to Render)
4. **Configure environment variables**
5. **Test all endpoints**
6. **Update frontend API URLs**

---

## **Need Help?**

Check Vercel deployment logs:
- Go to your project in Vercel dashboard
- Click on the failed deployment
- View "Build Logs" and "Function Logs"

For more help, see:
- [Vercel Next.js Deployment Guide](https://vercel.com/docs/frameworks/nextjs)
- [Vercel Serverless Functions](https://vercel.com/docs/functions/serverless-functions)
