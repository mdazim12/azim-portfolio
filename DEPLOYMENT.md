# Deployment Guide

This guide provides step-by-step instructions for manually deploying your portfolio website's frontend and backend to production.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Backend Deployment](#backend-deployment)
4. [Frontend Deployment](#frontend-deployment)
5. [Post-Deployment](#post-deployment)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before deploying, ensure you have:

- Node.js (v18 or higher) and npm installed
- MongoDB Atlas account (free tier is sufficient)
- Firebase project with Authentication enabled
- Git account (GitHub/GitLab/Bitbucket)
- Hosting platform accounts (Vercel, Netlify, or similar)
- Basic knowledge of command line operations

### Required Services

1. **MongoDB Atlas** - Database for blogs, projects, and contact messages
2. **Firebase** - Authentication service
3. **Vercel/Netlify** - Frontend hosting
4. **Render/Railway/Heroku** - Backend hosting (or any Node.js hosting platform)

---

## Environment Setup

### 1. MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Build a new cluster (M0 free tier)
4. Create database user:
   - Username: Choose a secure username
   - Password: Generate a strong password
5. Network Access: Whitelist IP `0.0.0.0/0` (or add your hosting platform's IP)
6. Get connection string from "Connect" → "Connect your application"
7. Format: `mongodb+srv://username:password@cluster.mongodb.net/?appName=Cluster0`

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication:
   - Go to Build → Authentication
   - Click "Get Started"
   - Enable "Email/Password" sign-in method
4. Generate Service Account Key:
   - Go to Project Settings → Service Accounts
   - Click "Generate New Private Key"
   - Download the JSON file
   - Keep it secure - never commit to git!
5. Note down:
   - `project_id` from Firebase console
   - `private_key` from downloaded JSON
   - `client_email` from downloaded JSON

### 3. Generate Admin Token

Generate a secure random token for admin authentication:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy this token - you'll need it for the `ADMIN_TOKEN` environment variable.

---

## Backend Deployment

### Option 1: Deploy to Render (Recommended)

1. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up and verify your email

2. **Connect Your Repository**
   - Click "New +"
   - Select "Web Service"
   - Connect your GitHub repository
   - Select the `backend` folder as root directory

3. **Configure Build Settings**
   ```
   Build Command: npm install
   Start Command: node server.js
   ```

4. **Add Environment Variables**
   In Render dashboard, add these environment variables:
   
   ```
   PORT=5000
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?appName=Cluster0
   FIREBASE_PROJECT_ID=your-firebase-project-id
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nyour-actual-private-key\n-----END PRIVATE KEY-----"
   FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project-id.iam.gserviceaccount.com
   FRONTEND_URL=https://your-frontend-url.com
   ADMIN_TOKEN=your-generated-secure-token
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Copy the deployed URL (e.g., `https://your-backend.onrender.com`)

### Option 2: Deploy to Railway

1. **Create Railway Account**
   - Go to [railway.app](https://railway.app)
   - Sign up and verify your email

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure Service**
   - Select the `backend` folder
   - Railway will auto-detect Node.js settings

4. **Add Environment Variables**
   - Go to the service's "Variables" tab
   - Add all environment variables listed in Option 1

5. **Deploy**
   - Railway will auto-deploy
   - Copy the deployed URL

### Option 3: Deploy to Vercel (Serverless Functions)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy Backend**
   ```bash
   cd backend
   vercel
   ```

4. **Add Environment Variables**
   ```bash
   vercel env add PORT production
   # Enter: 5000
   
   vercel env add NODE_ENV production
   # Enter: production
   
   vercel env add MONGODB_URI production
   # Paste your MongoDB URI
   
   vercel env add FIREBASE_PROJECT_ID production
   # Enter your Firebase project ID
   
   vercel env add FIREBASE_PRIVATE_KEY production
   # Paste your Firebase private key
   
   vercel env add FIREBASE_CLIENT_EMAIL production
   # Enter your Firebase client email
   
   vercel env add FRONTEND_URL production
   # Enter your frontend URL
   
   vercel env add ADMIN_TOKEN production
   # Enter your generated admin token
   ```

5. **Redeploy**
   ```bash
   vercel --prod
   ```

6. **Copy Backend URL**
   - Note the deployed URL (e.g., `https://your-backend.vercel.app`)

---

## Frontend Deployment

### Option 1: Deploy to Vercel (Recommended)

1. **Install Vercel CLI** (if not already installed)
   ```bash
   npm install -g vercel
   ```

2. **Navigate to Frontend Directory**
   ```bash
   cd portfolio-frontend
   ```

3. **Deploy to Vercel**
   ```bash
   vercel
   ```

4. **Configure Deployment**
   - Follow the prompts
   - Framework preset: Next.js
   - Root directory: `./`
   - Build command: `npm run build`
   - Output directory: `.next`

5. **Add Environment Variable**
   ```bash
   vercel env add NEXT_PUBLIC_API_URL production
   # Enter your backend URL (e.g., https://your-backend.onrender.com)
   ```

6. **Deploy to Production**
   ```bash
   vercel --prod
   ```

7. **Copy Frontend URL**
   - Note the deployed URL (e.g., `https://your-portfolio.vercel.app`)

8. **Update Backend CORS**
   - Go back to your backend hosting platform
   - Update the `FRONTEND_URL` environment variable with your new frontend URL
   - Redeploy the backend

### Option 2: Deploy to Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Build Frontend**
   ```bash
   cd portfolio-frontend
   npm run build
   ```

4. **Deploy to Netlify**
   ```bash
   netlify deploy --prod --dir=.next
   ```

5. **Add Environment Variable**
   - Go to Netlify dashboard
   - Site settings → Environment variables
   - Add: `NEXT_PUBLIC_API_URL` = your backend URL

6. **Copy Frontend URL**
   - Note the deployed URL

### Option 3: Deploy to GitHub Pages

1. **Update Next.js Config**
   
   Edit `portfolio-frontend/next.config.ts`:
   ```typescript
   const nextConfig = {
     output: 'export',
     images: {
       unoptimized: true,
     },
   }
   
   export default nextConfig
   ```

2. **Build Static Export**
   ```bash
   cd portfolio-frontend
   npm run build
   ```

3. **Deploy to GitHub Pages**
   - Push the `out` folder to your GitHub repository
   - Go to repository Settings → Pages
   - Set source to `gh-pages` branch
   - Wait for deployment

---

## Post-Deployment

### 1. Verify Backend

Test your backend API:

```bash
# Test health endpoint
curl https://your-backend-url.com/

# Test blogs endpoint
curl https://your-backend-url.com/api/blogs

# Test projects endpoint
curl https://your-backend-url.com/api/projects
```

### 2. Verify Frontend

1. Open your frontend URL in a browser
2. Check all pages load correctly:
   - Home page
   - Blog page
   - Individual blog posts
   - Admin page
3. Test contact form submission
4. Test admin login with your `ADMIN_TOKEN`

### 3. Test Admin Panel

1. Navigate to `/admin` on your frontend
2. Enter your admin token
3. Try creating a test blog post
4. Try creating a test project
5. Verify they appear on the respective pages

### 4. Update CORS Settings

If you encounter CORS errors:

1. Go to your backend hosting platform
2. Update `FRONTEND_URL` environment variable
3. Ensure it matches your exact frontend URL (including https://)
4. Redeploy backend

---

## Troubleshooting

### Common Issues

#### 1. Backend Not Connecting to Database

**Symptoms:** API returns 500 errors or database connection errors

**Solutions:**
- Verify MongoDB URI is correct
- Check IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions
- Check MongoDB Atlas cluster status

#### 2. CORS Errors

**Symptoms:** Browser console shows CORS policy errors

**Solutions:**
- Verify `FRONTEND_URL` matches exactly (including protocol)
- Check backend CORS configuration in `backend/server.js`
- Ensure both frontend and backend use HTTPS in production

#### 3. Firebase Authentication Errors

**Symptoms:** Login fails or authentication errors

**Solutions:**
- Verify Firebase project ID is correct
- Check private key format (include newlines properly)
- Ensure Email/Password sign-in is enabled in Firebase
- Verify service account has proper permissions

#### 4. Frontend Build Errors

**Symptoms:** Build fails during deployment

**Solutions:**
- Check `NEXT_PUBLIC_API_URL` is set correctly
- Verify all dependencies are installed
- Check for TypeScript errors
- Review build logs for specific errors

#### 5. 404 Errors on Vercel

**Symptoms:** Pages return 404 after deployment

**Solutions:**
- Ensure `vercel.json` is configured correctly
- Check build output directory settings
- Verify routes are properly defined in Next.js

### Debug Mode

To enable debug logging in production:

1. Add to backend environment variables:
   ```
   DEBUG=*
   ```

2. Redeploy backend

3. Check logs in your hosting platform's dashboard

### Getting Help

If you encounter issues not covered here:

1. Check hosting platform logs
2. Review MongoDB Atlas logs
3. Check Firebase console for errors
4. Verify all environment variables are set correctly
5. Test API endpoints using tools like Postman or curl

---

## Security Checklist

Before going live, ensure:

- [ ] All secrets are stored in environment variables (not in code)
- [ ] MongoDB password is strong and unique
- [ ] Admin token is cryptographically secure
- [ ] Firebase private key is never committed to git
- [ ] HTTPS is enabled for both frontend and backend
- [ ] CORS is properly configured
- [ ] Database access is restricted (IP whitelist)
- [ ] Regular backups are enabled in MongoDB Atlas
- [ ] Rate limiting is implemented (if applicable)

---

## Maintenance

### Regular Tasks

1. **Monitor logs** - Check hosting platform logs regularly
2. **Update dependencies** - Keep packages up to date
3. **Backup database** - MongoDB Atlas provides automated backups
4. **Review security** - Periodically review access controls
5. **Test functionality** - Regularly test all features

### Updating the Application

1. **Backend Updates**
   ```bash
   cd backend
   git pull origin main
   # Hosting platform will auto-deploy
   ```

2. **Frontend Updates**
   ```bash
   cd portfolio-frontend
   git pull origin main
   vercel --prod
   ```

---

## Cost Summary

### Free Tier Options

- **MongoDB Atlas**: 512MB storage (free)
- **Firebase Authentication**: Free tier available
- **Render**: Free tier with limited resources
- **Railway**: $5 free credit monthly
- **Vercel**: Free tier for personal projects
- **Netlify**: Free tier with bandwidth limits

### Estimated Monthly Costs (Paid Tiers)

- **Backend hosting**: $5-20/month
- **Frontend hosting**: $0-20/month (often free)
- **Database**: $0-9/month (free tier sufficient for most)
- **Total**: $5-30/month for production use

---

## Additional Resources

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Documentation](https://expressjs.com/)

---

## Support

For issues specific to this project:

1. Check the main [`README.md`](README.md) for project overview
2. Review code comments for implementation details
3. Check hosting platform documentation for platform-specific issues

---

**Last Updated:** April 2026
