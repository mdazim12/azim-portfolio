# 404 Error Diagnosis & Solution

## **Why You're Getting 404 Errors**

Your Vercel deployments are returning `404: NOT_FOUND` because:

### **1. Wrong Project Structure**
```
❌ Current Structure:
Portfolio/
├── portfolio-frontend/    ← Next.js app (buried in subdirectory)
├── api/                   ← Serverless functions
├── backend/               ← Express server (incompatible with Vercel)
└── vercel.json           ← Incomplete configuration
```

**Problem:** Vercel expects either:
- A Next.js app at the root, OR
- Properly configured monorepo with build instructions

### **2. Missing Root Route Handler**
Your [`vercel.json`](vercel.json:1) only handled API routes:
```json
{
  "routes": [
    {
      "src": "/api/(.*)",    ← Only API routes configured
      "dest": "/api/$1"
    }
    ← No route for "/" (root)!
  ]
}
```

**Result:** When you visit `https://your-app.vercel.app/`, there's no handler for `/`, so Vercel returns 404.

### **3. Backend Server Incompatibility**
Your [`backend/server.js`](backend/server.js:1) is an Express server that runs continuously:
```javascript
app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

**Problem:** Vercel only supports **serverless functions**, not long-running servers. Serverless functions:
- Start on request
- Process the request
- Shut down immediately
- Cannot keep a server running on port 3000

### **4. Deployment URL Confusion**
You have two different deployment URLs:
- `https://portfolio-n4nt1pnjl-jaons-projects-2036f55b.vercel.app/`
- `https://portfolio-swart-eight-85.vercel.app/`

Both return 404 because neither has a proper frontend configured.

---

## **The Fix**

### **Option 1: Deploy Frontend Separately (RECOMMENDED)**

This is the cleanest solution:

```bash
# Step 1: Deploy the frontend
cd portfolio-frontend
vercel link
vercel --prod

# Step 2: Deploy the API
cd ..
vercel link
vercel --prod
```

**Result:**
- Frontend: `https://portfolio-frontend.vercel.app/` ✅
- API: `https://portfolio-api.vercel.app/api/projects` ✅

### **Option 2: Restructure for Single Deployment**

Move everything to the root:

```bash
# Move frontend files to root
mv portfolio-frontend/* .
mv portfolio-frontend/.* . 2>/dev/null || true
rmdir portfolio-frontend

# Update vercel.json to standard Next.js config
```

Then deploy:
```bash
vercel --prod
```

---

## **What I've Done for You**

I've updated your [`vercel.json`](vercel.json:1) to try to fix the monorepo structure:

```json
{
  "version": 2,
  "buildCommand": "cd portfolio-frontend && npm run build",
  "outputDirectory": "portfolio-frontend/.next",
  "installCommand": "cd portfolio-frontend && npm install",
  "framework": "nextjs",
  "builds": [
    {
      "src": "portfolio-frontend/package.json",
      "use": "@vercel/next"
    },
    {
      "src": "api/**/*.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/portfolio-frontend/$1"
    }
  ]
}
```

**However**, this approach is complex and may not work reliably.

---

## **Recommended Next Steps**

### **Step 1: Deploy Frontend Separately**
```bash
cd portfolio-frontend
vercel
# Follow the prompts, then:
vercel --prod
```

### **Step 2: Deploy API Separately**
```bash
cd ..
vercel
# Use a different project name like "portfolio-api"
vercel --prod
```

### **Step 3: Configure Environment Variables**

**In Vercel Dashboard → Settings → Environment Variables:**

For API deployment:
- `MONGODB_URI` - Your MongoDB connection string
- `FIREBASE_PROJECT_ID` - Firebase project ID
- `FIREBASE_CLIENT_EMAIL` - Firebase service account email
- `FIREBASE_PRIVATE_KEY` - Firebase private key (use \n for newlines)
- `JWT_SECRET` - Secret for JWT tokens

For Frontend deployment:
- `NEXT_PUBLIC_API_URL` - Your API deployment URL (e.g., `https://portfolio-api.vercel.app`)

### **Step 4: Test Your Deployments**

```bash
# Test frontend
curl https://your-frontend-url.vercel.app/

# Test API
curl https://your-api-url.vercel.app/api/projects
```

---

## **Quick Deployment Scripts**

I've created two scripts to help you:

### **Deploy Frontend:**
```bash
./deploy-frontend.sh
```

### **Deploy API:**
```bash
./deploy-api.sh
```

---

## **Backend Server Issue**

Your [`backend/`](backend/server.js:1) directory contains an Express server that **cannot run on Vercel**.

**Options:**
1. **Convert to serverless functions** - Move routes to [`api/`](api/projects.js:1) directory
2. **Deploy separately** - Use Render.com, Railway.app, or Heroku
3. **Remove it** - If you don't need the Express server

---

## **Summary**

| Issue | Solution |
|-------|----------|
| Frontend in subdirectory | Deploy separately or restructure |
| Missing root route | Updated [`vercel.json`](vercel.json:1) or deploy separately |
| Backend server incompatible | Deploy to Render/Railway or convert to serverless |
| No environment variables | Configure in Vercel dashboard |

---

## **Files Created to Help You**

1. [`VERCEL_404_FIX.md`](VERCEL_404_FIX.md:1) - Comprehensive fix guide
2. [`deploy-frontend.sh`](deploy-frontend.sh:1) - Quick frontend deployment script
3. [`deploy-api.sh`](deploy-api.sh:1) - Quick API deployment script
4. [`404_ERROR_DIAGNOSIS.md`](404_ERROR_DIAGNOSIS.md:1) - This file

---

## **Need More Help?**

Check the deployment logs:
1. Go to Vercel dashboard
2. Click on your project
3. Click on the failed deployment
4. View "Build Logs" for specific errors

Or see:
- [Vercel Next.js Deployment Guide](https://vercel.com/docs/frameworks/nextjs)
- [Vercel Serverless Functions](https://vercel.com/docs/functions/serverless-functions)
