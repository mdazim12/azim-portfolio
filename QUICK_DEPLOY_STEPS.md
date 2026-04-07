# Quick Deployment Steps - No GitHub Required

Follow these exact steps to deploy your portfolio using CLI tools.

## ✅ Firebase Already Configured!

Your Firebase credentials are already configured in [`backend/.env`](backend/.env:9):
- Project ID: `portfolio-md-azim`
- Client Email: `firebase-adminsdk-fbsvc@portfolio-md-azim.iam.gserviceaccount.com`
- Private Key: Already set

You can skip the Firebase setup step!

---

## 🚀 STEP 1: Deploy Backend to Vercel

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy backend (from project root)
vercel

# 4. Add environment variables
vercel env add MONGODB_URI production
# Paste: mongodb+srv://username:password@cluster.mongodb.net/?appName=Cluster0

vercel env add FIREBASE_PROJECT_ID production
# Paste: portfolio-md-azim

vercel env add FIREBASE_PRIVATE_KEY production
# Paste from backend/.env: -----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----

vercel env add FIREBASE_CLIENT_EMAIL production
# Paste: firebase-adminsdk-fbsvc@portfolio-md-azim.iam.gserviceaccount.com

vercel env add ADMIN_TOKEN production
# Generate secure token: openssl rand -base64 32
# Paste the generated token

# 5. Redeploy to production
vercel --prod

# 6. Copy your Vercel URL (looks like: https://portfolio-api.vercel.app)
```

---

## 🌐 STEP 2: Deploy Frontend to Netlify

```bash
# 1. Install Netlify CLI
npm install -g netlify-cli

# 2. Login to Netlify
netlify login

# 3. Build frontend
cd portfolio-frontend

# Create production environment file
cat > .env.production << EOF
NEXT_PUBLIC_API_URL=https://portfolio-api.vercel.app/api
NEXT_PUBLIC_SITE_URL=https://portfolio-md-azim.netlify.app
NEXT_PUBLIC_ADMIN_TOKEN=your-secure-admin-token-here
EOF

# Install dependencies and build
npm install
npm run build

# 4. Deploy to Netlify
netlify deploy --prod --dir=.next

# 5. Add environment variables to Netlify
netlify env:set NEXT_PUBLIC_API_URL "https://portfolio-api.vercel.app/api"
netlify env:set NEXT_PUBLIC_SITE_URL "https://portfolio-md-azim.netlify.app"
netlify env:set NEXT_PUBLIC_ADMIN_TOKEN "your-secure-admin-token-here"

# 6. Copy your Netlify URL (looks like: https://portfolio-md-azim.netlify.app)
```

---

## 🔧 STEP 3: Update Backend CORS

```bash
# Go back to project root
cd ..

# Update FRONTEND_URL in Vercel
vercel env add FRONTEND_URL production
# Paste: https://portfolio-md-azim.netlify.app

# Redeploy backend
vercel --prod
```

---

## 🧪 STEP 4: Test Your Deployment

```bash
# Test backend API
curl https://portfolio-api.vercel.app/api/blogs

# Test contact endpoint
curl -X POST https://portfolio-api.vercel.app/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Test message"}'

# Open your frontend in browser
# https://portfolio-md-azim.netlify.app
```

---

## ✅ What to Test

- [ ] Homepage loads
- [ ] Blog listing works
- [ ] Individual blog posts load
- [ ] Projects display correctly
- [ ] Contact form submits
- [ ] Admin dashboard accessible
- [ ] Can create/edit/delete blogs
- [ ] Can create/edit/delete projects

---

## 🔄 Future Updates

**Update Backend:**
```bash
# Make changes to api/ files
vercel --prod
```

**Update Frontend:**
```bash
cd portfolio-frontend
# Make changes
npm run build
netlify deploy --prod --dir=.next
```

---

## 📝 Important Notes

1. **Generate Secure Admin Token:**
   ```bash
   openssl rand -base64 32
   ```

2. **Keep Firebase Private Key Secure**
   - Never commit it to Git
   - Never share it publicly
   - Store it safely

3. **Environment Variables:**
   - Backend (Vercel): MONGODB_URI, FIREBASE_PROJECT_ID, FIREBASE_PRIVATE_KEY, FIREBASE_CLIENT_EMAIL, ADMIN_TOKEN, FRONTEND_URL
   - Frontend (Netlify): NEXT_PUBLIC_API_URL, NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_ADMIN_TOKEN

---

## 🆘 Troubleshooting

**Build fails:**
```bash
cd portfolio-frontend
rm -rf .next node_modules
npm install
npm run build
```

**CORS errors:**
- Verify FRONTEND_URL matches exactly
- Both URLs must use HTTPS
- Clear browser cache

**Check environment variables:**
```bash
# Vercel
vercel env ls

# Netlify
netlify env:list
```

---

## 🎉 You're Live!

- **Frontend:** https://portfolio-md-azim.netlify.app
- **Backend:** https://portfolio-api.vercel.app/api

**Your portfolio is now deployed! 🚀**
