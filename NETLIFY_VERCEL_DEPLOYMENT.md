# Deployment Guide: Netlify (Frontend) + Vercel (Backend)

This guide will help you deploy your portfolio website with **Netlify** for the frontend and **Vercel** for the backend API.

## 🎯 Architecture Overview

- **Frontend (Next.js)**: Hosted on Netlify
- **Backend (Express/Node.js)**: Hosted on Vercel as serverless functions
- **Database**: MongoDB Atlas (already configured)
- **Authentication**: Firebase (needs setup)

---

## 📋 Prerequisites

Before starting, ensure you have:

- [ ] GitHub repository with your project code
- [ ] Netlify account (free at netlify.com)
- [ ] Vercel account (free at vercel.com)
- [ ] MongoDB Atlas account (already configured)
- [ ] Firebase project created (needs setup)

---

## 🔧 Step 1: Prepare Backend for Vercel

Vercel requires serverless functions to be in a specific structure. We need to reorganize your backend.

### 1.1 Create Vercel Serverless Functions Structure

Create a new `api` directory in your project root:

```bash
mkdir -p api/blogs api/projects api/contact api/auth
```

### 1.2 Convert Backend Routes to Serverless Functions

Each route needs to be converted to a serverless function. Here's the structure:

```
Portfolio/
├── api/
│   ├── blogs/
│   │   └── index.js          # GET /api/blogs, POST /api/blogs
│   ├── blogs/
│   │   └── [id].js           # GET /api/blogs/:id, PUT, DELETE
│   ├── projects/
│   │   └── index.js          # GET /api/projects, POST /api/projects
│   ├── projects/
│   │   └── [id].js           # GET /api/projects/:id, PUT, DELETE
│   ├── contact/
│   │   └── index.js          # POST /api/contact
│   └── auth/
│       └── index.js          # POST /api/auth/login
├── portfolio-frontend/        # Next.js frontend
└── backend/                  # Original backend (keep for reference)
```

### 1.3 Create Shared Configuration

Create `api/config.js` for shared database and Firebase connections:

```javascript
// api/config.js
const mongoose = require('mongoose');
const admin = require('firebase-admin');

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI;
let cachedDb = null;

async function connectToDatabase() {
  if (cachedDb) {
    return cachedDb;
  }

  const client = await mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  cachedDb = client;
  return client;
}

// Firebase Admin
const firebaseConfig = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
};

admin.initializeApp({
  credential: admin.credential.cert(firebaseConfig),
});

module.exports = { connectToDatabase, admin };
```

### 1.4 Update Vercel Configuration

Create `vercel.json` in project root:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/**/*.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    }
  ],
  "env": {
    "MONGODB_URI": "@mongodb-uri",
    "FIREBASE_PROJECT_ID": "@firebase-project-id",
    "FIREBASE_PRIVATE_KEY": "@firebase-private-key",
    "FIREBASE_CLIENT_EMAIL": "@firebase-client-email",
    "ADMIN_TOKEN": "@admin-token"
  }
}
```

---

## 🎨 Step 2: Prepare Frontend for Netlify

### 2.1 Update Environment Variables

Create `portfolio-frontend/.env.production`:

```env
NEXT_PUBLIC_API_URL=https://your-vercel-app.vercel.app/api
NEXT_PUBLIC_SITE_URL=https://your-netlify-site.netlify.app
```

### 2.2 Update API Calls in Frontend

Replace all localhost URLs with environment variables. I'll help you do this.

### 2.3 Create Netlify Configuration

Create `netlify.toml` in project root:

```toml
[build]
  command = "cd portfolio-frontend && npm run build"
  publish = "portfolio-frontend/.next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## 🔥 Step 3: Set Up Firebase

### 3.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Name: `portfolio-md-azim`
4. Enable Google Analytics (optional)
5. Click "Create project"

### 3.2 Get Firebase Credentials

1. Go to Project Settings → Service Accounts
2. Click "Generate new private key"
3. Download JSON file
4. Extract these values:
   - `project_id`
   - `private_key`
   - `client_email`

### 3.3 Update Environment Variables

Add these to your Vercel environment variables:

```
FIREBASE_PROJECT_ID=your-actual-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project-id.iam.gserviceaccount.com
```

---

## 🚀 Step 4: Deploy Backend to Vercel

### 4.1 Push Code to GitHub

```bash
git init
git add .
git commit -m "Ready for deployment"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

### 4.2 Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - Framework Preset: Other
   - Root Directory: `./` (project root)
   - Build Command: (leave empty for serverless functions)
   - Output Directory: (leave empty)

5. Add Environment Variables:
   ```
   MONGODB_URI=mongodb+srv://azim_portfolio:azim_portfolio@cluster0.gciks.mongodb.net/?appName=Cluster0
   FIREBASE_PROJECT_ID=your-firebase-project-id
   FIREBASE_PRIVATE_KEY="your-firebase-private-key"
   FIREBASE_CLIENT_EMAIL=your-firebase-client-email
   ADMIN_TOKEN=generate-secure-random-token-here
   FRONTEND_URL=https://your-netlify-site.netlify.app
   ```

6. Click "Deploy"

7. Copy your Vercel URL: `https://your-app.vercel.app`

---

## 🌐 Step 5: Deploy Frontend to Netlify

### 5.1 Update Frontend Environment Variables

Update `portfolio-frontend/.env.production` with your actual Vercel URL:

```env
NEXT_PUBLIC_API_URL=https://your-app.vercel.app/api
NEXT_PUBLIC_SITE_URL=https://your-netlify-site.netlify.app
```

### 5.2 Deploy to Netlify

**Option A: Through Netlify Dashboard**

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect your GitHub repository
4. Configure build settings:
   - Build command: `cd portfolio-frontend && npm run build`
   - Publish directory: `portfolio-frontend/.next`
   - Base directory: `./`

5. Add Environment Variables:
   ```
   NEXT_PUBLIC_API_URL=https://your-app.vercel.app/api
   NEXT_PUBLIC_SITE_URL=https://your-netlify-site.netlify.app
   ```

6. Click "Deploy site"

7. Copy your Netlify URL: `https://your-site.netlify.app`

**Option B: Using Netlify CLI**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize site
netlify init

# Deploy
netlify deploy --prod
```

---

## ✅ Step 6: Update Backend CORS

Update your backend CORS configuration to allow Netlify domain:

In your API functions, update CORS:

```javascript
const cors = require('cors')({
  origin: process.env.FRONTEND_URL || 'https://your-site.netlify.app',
  credentials: true,
});
```

---

## 🧪 Step 7: Test Deployment

### 7.1 Test Backend API

```bash
# Test health endpoint
curl https://your-app.vercel.app/api/blogs

# Test contact endpoint
curl -X POST https://your-app.vercel.app/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Test message"}'
```

### 7.2 Test Frontend

1. Visit your Netlify URL
2. Test all pages:
   - Home page
   - Blog listing
   - Individual blog posts
   - Admin dashboard
   - Contact form
3. Test all functionality:
   - Create/edit/delete blogs
   - Create/edit/delete projects
   - Submit contact form
   - View statistics

---

## 📝 Step 8: Configure Custom Domain (Optional)

### 8.1 Purchase Domain

Buy domain from registrar (Namecheap, GoDaddy, etc.)

### 8.2 Add Domain to Netlify

1. Go to Netlify → Domain settings
2. Add custom domain
3. Update DNS records as instructed

### 8.3 Update Environment Variables

Update `NEXT_PUBLIC_SITE_URL` to your custom domain.

---

## 🔒 Step 9: Security Checklist

- [ ] Change default admin token to secure random string
- [ ] Enable Firebase authentication
- [ ] Set up CORS properly for production domain
- [ ] Enable HTTPS (automatic on Netlify/Vercel)
- [ ] Add rate limiting to API endpoints
- [ ] Implement proper error handling
- [ ] Set up monitoring and logging

---

## 📊 Step 10: Monitoring and Maintenance

### Set Up Monitoring

- **Netlify Analytics**: Built-in with Netlify
- **Vercel Analytics**: Built-in with Vercel
- **MongoDB Atlas**: Database monitoring
- **Firebase**: Authentication monitoring

### Regular Maintenance

- Weekly: Check for dependency updates
- Weekly: Review error logs
- Monthly: Security audit
- Monthly: Performance optimization

---

## 🆘 Troubleshooting

### Common Issues

**1. CORS Errors**
- Verify `FRONTEND_URL` matches exactly
- Check CORS configuration in API functions
- Ensure both services use HTTPS

**2. Database Connection Issues**
- Verify MongoDB Atlas IP whitelist allows Vercel IPs
- Check connection string format
- Ensure database user has correct permissions

**3. Build Failures**
- Check Node.js version compatibility
- Verify all dependencies are installed
- Review build logs for errors

**4. Environment Variables Not Working**
- Ensure variables are set in correct platform
- Check variable names match exactly
- Restart deployments after adding variables

---

## 📚 Additional Resources

- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Serverless Functions](https://vercel.com/docs/concepts/functions/serverless-functions)
- [Next.js on Netlify](https://docs.netlify.com/integrations/frameworks/next-js/)
- [MongoDB Atlas](https://docs.atlas.mongodb.com/)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)

---

## 🎉 You're Live!

Once all steps are completed, your portfolio will be live with:
- Frontend: `https://your-site.netlify.app`
- Backend API: `https://your-app.vercel.app/api`

**Congratulations! 🚀**
