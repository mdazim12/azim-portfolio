# Manual Deployment Guide - No GitHub Required

This guide helps you deploy your portfolio using CLI tools without GitHub integration.

## 🎯 Architecture

- **Frontend (Next.js)**: Netlify (manual deployment via CLI)
- **Backend (API)**: Vercel (manual deployment via CLI)
- **Database**: MongoDB Atlas (already configured)
- **Firebase**: Project created, need admin credentials

---

## 📋 Prerequisites

Before starting, ensure you have:

- [ ] Node.js 18+ installed
- [ ] Netlify account (free at netlify.com)
- [ ] Vercel account (free at vercel.com)
- [ ] MongoDB Atlas configured (already done)
- [ ] Firebase project created (you have the web config)

---

## 🔥 Step 1: Get Firebase Admin Credentials

You have the Firebase web app config, but for the backend you need **Firebase Admin SDK** credentials:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `portfolio-md-azim`
3. Go to **Project Settings** (gear icon) → **Service Accounts**
4. Click **"Generate new private key"**
5. Download the JSON file
6. Open the JSON file and copy these values:
   - `project_id` → `portfolio-md-azim`
   - `private_key` → (the long key starting with `-----BEGIN PRIVATE KEY-----`)
   - `client_email` → (looks like `firebase-adminsdk@portfolio-md-azim.iam.gserviceaccount.com`)

**Keep this file secure! Never commit it to Git.**

---

## 🚀 Step 2: Deploy Backend to Vercel (Manual)

### 2.1 Install Vercel CLI

```bash
npm install -g vercel
```

### 2.2 Login to Vercel

```bash
vercel login
```

This will open your browser for authentication.

### 2.3 Deploy Backend

Navigate to your project root and deploy:

```bash
# From project root
vercel
```

When prompted:
- **Set up and deploy?** → `Y`
- **Which scope?** → Select your account
- **Link to existing project?** → `N` (create new)
- **What's your project's name?** → `portfolio-api` (or your preference)
- **In which directory is your code located?** → `./` (current directory)
- **Want to modify these settings?** → `N`

### 2.4 Add Environment Variables to Vercel

After deployment, add environment variables:

```bash
vercel env add MONGODB_URI production
# Paste: mongodb+srv://username:password@cluster.mongodb.net/?appName=Cluster0

vercel env add FIREBASE_PROJECT_ID production
# Paste: portfolio-md-azim

vercel env add FIREBASE_PRIVATE_KEY production
# Paste: -----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----
# (Make sure to include the actual key with \n for newlines)

vercel env add FIREBASE_CLIENT_EMAIL production
# Paste: firebase-adminsdk@portfolio-md-azim.iam.gserviceaccount.com

vercel env add ADMIN_TOKEN production
# Paste: generate-a-secure-random-token-here
# (Use: openssl rand -base64 32)

vercel env add FRONTEND_URL production
# We'll add this after deploying frontend
```

### 2.5 Redeploy with Environment Variables

```bash
vercel --prod
```

### 2.6 Get Your Vercel URL

After successful deployment, Vercel will show:
```
Production: https://portfolio-api.vercel.app [copied to clipboard]
```

**Copy this URL!** You'll need it for the frontend.

---

## 🌐 Step 3: Deploy Frontend to Netlify (Manual)

### 3.1 Install Netlify CLI

```bash
npm install -g netlify-cli
```

### 3.2 Login to Netlify

```bash
netlify login
```

This will open your browser for authentication.

### 3.3 Build Frontend Locally

```bash
cd portfolio-frontend

# Update environment variables for production
cat > .env.production << EOF
NEXT_PUBLIC_API_URL=https://portfolio-api.vercel.app/api
NEXT_PUBLIC_SITE_URL=https://your-site.netlify.app
NEXT_PUBLIC_ADMIN_TOKEN=your-secure-admin-token-here
EOF

# Install dependencies
npm install

# Build the project
npm run build
```

### 3.4 Deploy to Netlify

```bash
# From portfolio-frontend directory
netlify deploy --prod --dir=.next
```

When prompted:
- **What would you like to do?** → `Create & deploy a new site`
- **Team:** → Select your team
- **Site name:** → `portfolio-md-azim` (or your preference)

### 3.5 Add Environment Variables to Netlify

```bash
# From project root
netlify env:set NEXT_PUBLIC_API_URL "https://portfolio-api.vercel.app/api"
netlify env:set NEXT_PUBLIC_SITE_URL "https://portfolio-md-azim.netlify.app"
netlify env:set NEXT_PUBLIC_ADMIN_TOKEN "your-secure-admin-token-here"
```

### 3.6 Get Your Netlify URL

After deployment, Netlify will show:
```
Website URL: https://portfolio-md-azim.netlify.app
```

**Copy this URL!**

---

## 🔧 Step 4: Update Backend CORS

Now that you have your Netlify URL, update the backend:

```bash
vercel env add FRONTEND_URL production
# Paste: https://portfolio-md-azim.netlify.app

# Redeploy backend
vercel --prod
```

---

## 🧪 Step 5: Test Your Deployment

### 5.1 Test Backend API

```bash
# Test blogs endpoint
curl https://portfolio-api.vercel.app/api/blogs

# Test contact endpoint
curl -X POST https://portfolio-api.vercel.app/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Test message"}'
```

### 5.2 Test Frontend

1. Open your Netlify URL: `https://portfolio-md-azim.netlify.app`
2. Test all pages:
   - Home page
   - Blog listing
   - Individual blog posts
   - Projects section
   - Contact form
   - Admin dashboard

### 5.3 Test Functionality

- [ ] Create a blog post in admin
- [ ] Edit a blog post
- [ ] Delete a blog post
- [ ] Create a project
- [ ] Submit contact form
- [ ] View statistics in admin

---

## 📝 Step 6: Update Local Environment Files

For future local development, update your local files:

### Update `portfolio-frontend/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5001
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_ADMIN_TOKEN=your-secure-admin-token-here
```

### Update `backend/.env`

```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?appName=Cluster0
FIREBASE_PROJECT_ID=portfolio-md-azim
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@portfolio-md-azim.iam.gserviceaccount.com
FRONTEND_URL=http://localhost:3000
ADMIN_TOKEN=your-secure-admin-token-here
```

---

## 🔄 Step 7: Future Updates

### To Update Backend

```bash
# Make changes to api/ files
# Redeploy to Vercel
vercel --prod
```

### To Update Frontend

```bash
cd portfolio-frontend
# Make changes
npm run build
netlify deploy --prod --dir=.next
```

---

## 🔒 Security Notes

### Generate Secure Admin Token

```bash
# Generate a secure random token
openssl rand -base64 32
```

Use this token for:
- `ADMIN_TOKEN` in Vercel environment variables
- `NEXT_PUBLIC_ADMIN_TOKEN` in Netlify environment variables

### Important Security Practices

- ✅ Never commit `.env` files
- ✅ Never share Firebase private key
- ✅ Use HTTPS (automatic on Netlify/Vercel)
- ✅ Keep admin token secure
- ✅ Regularly update dependencies

---

## 🆘 Troubleshooting

### Build Fails

**Frontend:**
```bash
cd portfolio-frontend
rm -rf .next node_modules
npm install
npm run build
```

**Backend:**
```bash
rm -rf node_modules
npm install
```

### CORS Errors

1. Verify `FRONTEND_URL` in Vercel matches your Netlify URL exactly
2. Check both URLs use HTTPS
3. Clear browser cache

### Environment Variables Not Working

**Vercel:**
```bash
vercel env ls
```

**Netlify:**
```bash
netlify env:list
```

### Database Connection Issues

1. Check MongoDB Atlas IP whitelist allows all IPs: `0.0.0.0/0`
2. Verify connection string format
3. Check database user permissions

---

## 📊 Monitoring

### Vercel Dashboard

Visit: https://vercel.com/dashboard

- View deployment logs
- Monitor API performance
- Check error rates

### Netlify Dashboard

Visit: https://app.netlify.com

- View deployment logs
- Monitor site performance
- Check bandwidth usage

### MongoDB Atlas

Visit: https://cloud.mongodb.com/

- Monitor database performance
- Check connection stats
- View slow queries

---

## 🎉 You're Live!

Your portfolio is now deployed:

- **Frontend:** `https://portfolio-md-azim.netlify.app`
- **Backend API:** `https://portfolio-api.vercel.app/api`

### Next Steps

1. **Set up custom domain** (optional)
2. **Configure analytics** (Netlify Analytics, Vercel Analytics)
3. **Set up monitoring** for errors
4. **Create backup strategy** for database
5. **Test thoroughly** all functionality

---

## 📞 Quick Reference Commands

### Backend (Vercel)
```bash
vercel login                    # Login
vercel                          # Deploy to preview
vercel --prod                   # Deploy to production
vercel env add KEY production    # Add environment variable
vercel env ls                  # List environment variables
vercel logs                    # View logs
```

### Frontend (Netlify)
```bash
netlify login                   # Login
netlify deploy --prod --dir=.next  # Deploy to production
netlify env:set KEY "value"     # Set environment variable
netlify env:list               # List environment variables
netlify status                # Check status
```

---

**Congratulations! Your portfolio is live! 🚀**
