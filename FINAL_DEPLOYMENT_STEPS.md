# Final Deployment Steps - CLI Tools Connected

You have Vercel and Netlify CLI installed and connected. Follow these exact steps to complete deployment.

## ✅ Pre-Flight Check

- [x] Vercel CLI installed and connected
- [x] Netlify CLI installed and connected
- [x] Firebase credentials configured
- [x] MongoDB configured
- [ ] Backend deployed to Vercel
- [ ] Frontend deployed to Netlify
- [ ] CORS configured

---

## 🚀 STEP 1: Deploy Backend to Vercel

### 1.1 Initial Deployment

```bash
# From project root
vercel
```

**When prompted:**
- **Set up and deploy?** → `Y`
- **Which scope?** → Select your account
- **Link to existing project?** → `N`
- **What's your project's name?** → `portfolio-api`
- **In which directory is your code located?** → `./`
- **Want to modify these settings?** → `N`

### 1.2 Add Environment Variables

```bash
# MongoDB connection
vercel env add MONGODB_URI production
# Paste: mongodb+srv://username:password@cluster.mongodb.net/?appName=Cluster0

# Firebase Project ID
vercel env add FIREBASE_PROJECT_ID production
# Paste: portfolio-md-azim

# Firebase Private Key
vercel env add FIREBASE_PRIVATE_KEY production
# Paste the entire private key from your Firebase JSON:
# -----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDzS4HMbEIhKXJx\n+Tebn1HlX6qPTUPNI/IK/2rNsFC8K8Q4Z2pW7WGCwwfFdasHRGi+UHjgQjeZKkcA\ndV9cO/1RZap5PcUoBp1KYuJLhdz+wvhOBvZ//kI+zrSL23okWCPXM0E8LwJBN49o\n6fmZnsdd9k5viH4B+ttNh7q/YYUa066e1E5jS2LdmZMJjmIg+tBfM05XaA6mAxYe\nw4UKjVYw6sLaJv4Qozld6q+i4M6Xez8dt7ecoWOs8Y6QXFD/6v2gaF65o0TSZeR9\nSCQ7ZOnFHw2ETohXUN6wKxJkPKXhltGBCwPpI/RgoVDTw/JkLlTlPXE8tt1lSOUF\nUxG/QjxdAgMBAAECggEAFQdLNkCLLLOY5Tn9sPFB0loE83Lhr9ryAjpWYGXjbIg5\n4wgpPE8zNOqngs0rVar3hK+O6w8+H/pz/ZmnfuDegckQRX9tyYpc0P+gAJgW5Fw0\nuwXGC4UN88DJASectIR7wI95DXsgrkNfnVlPzhPXtorh96jr/z7P8rEPFpiWuR00\nn8apigf3A2gWL0GzpH2YMPBb1v21GbJ5yuo3PNo1Lwn9LEAZwORhwMYxDoiy8V7W\nH2qGxEmQUjeltM5JH3Z/fttmGUlFkgGbq7j69fh1ULkVZ28oQUGMBATGWLofB+sl\nYT/NEvyxUf6xObwxSdMTlv2Q5EEVSgcu3H+56ats3wKBgQD6OGwjDZXJ9iWbkvz9\n60Bfeh4IRtAIaIDCpRMBx8swloRjB/Tii/Kr+30WODn1NjrjnBxOHRaotmj8XjFw\n1fyagrRmYUMGfci7g1sT8dLZtFmimnXHQ9fdUOjscjt4ZLmZDWfuFP2a1sZD2Z6Y\nO60j/BlsAOGCMNGSJb742dRWIwKBgQD46iI9hDx0E7c7wgvwWNVHImLb1/yNwg8V\nHOgGv7i47HD8OdAJcO8SPz9OUSaisTtRkyh5460j9T8z1WKUhVSBG89E5SNC0JKC\nSWo99ThXGhXsr79S/O4RRv+yaEz6geUvCJZk0HogBV6fUVnX+hL9bpc/SxCactWx\nem5Ru2gLfwKBgQCDffMV2KXGpFvPDcd1iJMjmYD+yHe6c3B22VjLrrrQpcicYioG\ng5TbXCW374RFoGICCp+1TQQDVRiGxtkkes9sQxOaWbJnTuKV58mNCZ/MWEJieNk8\nBiMCYuqEluM5uXTvQWREcTN0kzlNnqcBSRsLtgeGAlB/ojf/nWZmT9KOEQKBgGx5\nHBLS3cV4EhHorms/SzKEubA0n8rnFsuMnVDTnBx6bYJ9bzuuC4FYLq5ijwO3WLJj\n/u+fWISjC7f69crjj7/z7o+Hi6ZCXpaIh9QYWUUcCRHsRORVdSnyVtvYuDMzCD1G\n8MNeVto9fM7RFOYaBMyMtTzP6ZxlDtsZD5puoRjhAoGBALpnnChKzD0cgfnPYNu4\nE9zxjPH29wIzp3yZOrUaXdlUAycYIw3GCR1POAMcEtk6zwwoOIdmUkmPr/7nkCTF\n01jwu+eJkFOH1VlWFCO3BEXOqQO0AhAGvenMgfTdKrImxJOwKVwK492v4ieAcis3\n9NHr++jOBdsbi1YRp4wtedUb\n-----END PRIVATE KEY-----

# Firebase Client Email
vercel env add FIREBASE_CLIENT_EMAIL production
# Paste: firebase-adminsdk-fbsvc@portfolio-md-azim.iam.gserviceaccount.com

# Generate and add Admin Token
vercel env add ADMIN_TOKEN production
# Generate: openssl rand -base64 32
# Paste the generated token
```

### 1.3 Deploy to Production

```bash
vercel --prod
```

### 1.4 Copy Your Vercel URL

After deployment, Vercel will show something like:
```
Production: https://portfolio-api.vercel.app [copied to clipboard]
```

**Copy this URL!** You'll need it for frontend deployment.

---

## 🌐 STEP 2: Deploy Frontend to Netlify

### 2.1 Build Frontend

```bash
cd portfolio-frontend

# Update production environment
cat > .env.production << EOF
NEXT_PUBLIC_API_URL=https://portfolio-api.vercel.app/api
NEXT_PUBLIC_SITE_URL=https://portfolio-md-azim.netlify.app
NEXT_PUBLIC_ADMIN_TOKEN=your-secure-admin-token-here
EOF

# Install dependencies
npm install

# Build project
npm run build
```

### 2.2 Deploy to Netlify

```bash
# Deploy to production
netlify deploy --prod --dir=.next
```

**When prompted:**
- **What would you like to do?** → `Create & deploy a new site`
- **Team:** → Select your team
- **Site name:** → `portfolio-md-azim`

### 2.3 Add Environment Variables to Netlify

```bash
# Go back to project root
cd ..

# Add environment variables
netlify env:set NEXT_PUBLIC_API_URL "https://portfolio-api.vercel.app/api"
netlify env:set NEXT_PUBLIC_SITE_URL "https://portfolio-md-azim.netlify.app"
netlify env:set NEXT_PUBLIC_ADMIN_TOKEN "your-secure-admin-token-here"
```

### 2.4 Copy Your Netlify URL

After deployment, Netlify will show something like:
```
Website URL: https://portfolio-md-azim.netlify.app
```

**Copy this URL!**

---

## 🔧 STEP 3: Update Backend CORS

Now that you have your Netlify URL, update the backend:

```bash
# Add FRONTEND_URL to Vercel
vercel env add FRONTEND_URL production
# Paste: https://portfolio-md-azim.netlify.app

# Redeploy backend
vercel --prod
```

---

## 🧪 STEP 4: Test Your Deployment

### 4.1 Test Backend API

```bash
# Test blogs endpoint
curl https://portfolio-api.vercel.app/api/blogs

# Test contact endpoint
curl -X POST https://portfolio-api.vercel.app/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Test message"}'
```

### 4.2 Test Frontend

1. Open your browser and go to: `https://portfolio-md-azim.netlify.app`
2. Test all pages:
   - [ ] Homepage loads
   - [ ] Blog listing works
   - [ ] Individual blog posts load
   - [ ] Projects display correctly
   - [ ] Contact form submits
   - [ ] Admin dashboard accessible

### 4.3 Test Admin Functionality

1. Go to: `https://portfolio-md-azim.netlify.app/admin`
2. Login with your admin token
3. Test:
   - [ ] Create a blog post
   - [ ] Edit a blog post
   - [ ] Delete a blog post
   - [ ] Create a project
   - [ ] Edit a project
   - [ ] Delete a project
   - [ ] View contact messages

---

## ✅ Deployment Complete!

Your portfolio is now live:

- **Frontend:** `https://portfolio-md-azim.netlify.app`
- **Backend API:** `https://portfolio-api.vercel.app/api`

### Next Steps

1. **Set up custom domain** (optional)
2. **Configure analytics** (Netlify Analytics, Vercel Analytics)
3. **Set up monitoring** for errors
4. **Create backup strategy** for database
5. **Test thoroughly** all functionality

---

## 🔄 Future Updates

### Update Backend

```bash
# Make changes to api/ files
vercel --prod
```

### Update Frontend

```bash
cd portfolio-frontend
# Make changes
npm run build
netlify deploy --prod --dir=.next
```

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

### Check Environment Variables

**Vercel:**
```bash
vercel env ls
```

**Netlify:**
```bash
netlify env:list
```

---

## 🎉 Congratulations!

Your portfolio is now deployed and live! 🚀

**Remember to:**
- Keep your admin token secure
- Regularly update dependencies
- Monitor performance and errors
- Backup your database regularly

**Your portfolio is ready to share with the world!**
