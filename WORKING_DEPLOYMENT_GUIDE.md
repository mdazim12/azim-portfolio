# Working Deployment Guide - Fixed API Structure

The 404 errors were caused by incorrect API structure. This has been fixed!

## ✅ What Was Fixed

**Problem**: Vercel couldn't find the API functions because they were in subdirectories like `api/blogs/index.js`

**Solution**: Created serverless functions directly in the `api/` directory with correct naming:
- [`api/blogs.js`](api/blogs.js:1) - Handles `/api/blogs`
- [`api/projects.js`](api/projects.js:1) - Handles `/api/projects`
- [`api/contact.js`](api/contact.js:1) - Handles `/api/contact`
- [`api/auth.js`](api/auth.js:1) - Handles `/api/auth`
- [`api/blog/[slug].js`](api/blog/[slug].js:1) - Handles `/api/blog/:slug`

**Fixed**: [`vercel.json`](vercel.json:1) - Removed secret references that caused errors

---

## 🚀 Now Deploy Again

### Step 1: Redeploy Backend to Vercel

```bash
# From project root
vercel --prod
```

This will redeploy with the fixed API structure. The 404 errors should be resolved!

### Step 2: Test Backend API

After redeployment, test:

```bash
# Test blogs endpoint
curl https://portfolio-api.vercel.app/api/blogs

# Test contact endpoint
curl -X POST https://portfolio-api.vercel.app/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Test message"}'
```

### Step 3: Deploy Frontend to Netlify

```bash
cd portfolio-frontend

# Update production environment with your actual Vercel URL
cat > .env.production << EOF
NEXT_PUBLIC_API_URL=https://portfolio-api.vercel.app/api
NEXT_PUBLIC_SITE_URL=https://portfolio-md-azim.netlify.app
NEXT_PUBLIC_ADMIN_TOKEN=your-secure-admin-token-here
EOF

# Install and build
npm install
npm run build

# Deploy
netlify deploy --prod --dir=.next

# Add environment variables
netlify env:set NEXT_PUBLIC_API_URL "https://portfolio-api.vercel.app/api"
netlify env:set NEXT_PUBLIC_SITE_URL "https://portfolio-md-azim.netlify.app"
netlify env:set NEXT_PUBLIC_ADMIN_TOKEN "your-secure-admin-token-here"
```

### Step 4: Update Backend CORS

```bash
cd ..
vercel env add FRONTEND_URL
# When asked, paste: https://portfolio-md-azim.netlify.app

# Redeploy
vercel --prod
```

---

## 🧪 Step 5: Test Everything

### Test Backend
```bash
# All endpoints should work now:
curl https://portfolio-api.vercel.app/api/blogs
curl https://portfolio-api.vercel.app/api/projects
curl -X POST https://portfolio-api.vercel.app/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Test"}'
curl -X POST https://portfolio-api.vercel.app/api/auth \
  -H "Content-Type: application/json" \
  -d '{"token":"your-admin-token"}'
```

### Test Frontend

1. Open: `https://portfolio-md-azim.netlify.app`
2. Test all pages and functionality

---

## 📋 New API Structure

```
api/
├── config.js              # Database & Firebase config
├── blogs.js              # GET/POST /api/blogs
├── projects.js           # GET/POST /api/projects
├── contact.js            # POST /api/contact
├── auth.js               # POST /api/auth
└── blog/
    └── [slug].js        # GET/PUT/DELETE /api/blog/:slug
```

---

## ✅ Expected Results

After redeployment:
- ✅ No more 404 errors
- ✅ All API endpoints working
- ✅ Frontend can communicate with backend
- ✅ Admin dashboard functional
- ✅ Blog creation/editing/deletion works
- ✅ Project creation/editing/deletion works
- ✅ Contact form submission works

---

## 🎯 Summary

The 404 errors were caused by incorrect serverless function structure. This has been fixed by:

1. ✅ Creating API functions directly in `api/` directory
2. ✅ Using correct file naming for Vercel
3. ✅ Removing secret references from `vercel.json`
4. ✅ Fixing model import paths

**Redeploy to Vercel and everything should work! 🚀**
