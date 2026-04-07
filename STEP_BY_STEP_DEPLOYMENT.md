# Step-by-Step Deployment Guide

## **Follow These Exact Steps to Deploy Your Portfolio**

### **Step 1: Deploy Your API to Vercel**

```bash
# Make sure you're in the Portfolio root directory
cd /Users/mdazimuddin/z-ai/Portfolio

# Login to Vercel (if not already logged in)
vercel login

# Deploy the API
vercel
```

**When prompted:**
- Set project name to: `portfolio-api`
- Link to existing project? **No**
- Which scope? **Your personal account**
- In which directory is your code located? **./ (current directory)**
- Want to modify these settings? **No**

**Set Environment Variables in Vercel Dashboard:**
1. Go to https://vercel.com/dashboard
2. Click on `portfolio-api` project
3. Go to **Settings → Environment Variables**
4. Add these variables:
   ```
   MONGODB_URI = your-mongodb-connection-string
   FIREBASE_PROJECT_ID = your-firebase-project-id
   FIREBASE_CLIENT_EMAIL = your-firebase-service-account-email
   FIREBASE_PRIVATE_KEY = your-firebase-private-key (use \n for newlines)
   JWT_SECRET = your-jwt-secret
   ADMIN_TOKEN = your-admin-token
   FRONTEND_URL = https://portfolio-frontend.vercel.app (we'll set this later)
   ```

**Deploy to production:**
```bash
vercel --prod
```

**Copy your API URL** from the output (e.g., `https://portfolio-api.vercel.app`)

---

### **Step 2: Deploy Your Frontend to Vercel**

```bash
# Navigate to frontend directory
cd portfolio-frontend

# Login to Vercel (if not already logged in)
vercel login

# Deploy the frontend
vercel
```

**When prompted:**
- Set project name to: `portfolio-frontend`
- Link to existing project? **No**
- Which scope? **Your personal account**
- In which directory is your code located? **./ (current directory)**
- Want to modify these settings? **No**

**Set Environment Variables in Vercel Dashboard:**
1. Go to https://vercel.com/dashboard
2. Click on `portfolio-frontend` project
3. Go to **Settings → Environment Variables**
4. Add these variables:
   ```
   NEXT_PUBLIC_API_URL = https://portfolio-api.vercel.app (use your API URL from Step 1)
   NEXT_PUBLIC_SITE_URL = https://portfolio-frontend.vercel.app (use your frontend URL after deployment)
   NEXT_PUBLIC_ADMIN_TOKEN = your-admin-token (same as API)
   ```

**Deploy to production:**
```bash
vercel --prod
```

**Copy your Frontend URL** from the output (e.g., `https://portfolio-frontend.vercel.app`)

---

### **Step 3: Update API with Frontend URL**

1. Go back to Vercel dashboard
2. Click on `portfolio-api` project
3. Go to **Settings → Environment Variables**
4. Update `FRONTEND_URL` to your frontend URL from Step 2
5. Redeploy the API:
   ```bash
   cd /Users/mdazimuddin/z-ai/Portfolio
   vercel --prod
   ```

---

### **Step 4: Test Your Deployment**

**Test the API:**
```bash
curl https://portfolio-api.vercel.app/api/projects
```

**Test the Frontend:**
```bash
curl https://portfolio-frontend.vercel.app/
```

**Test Contact Form:**
1. Visit your frontend URL
2. Scroll to "Get In Touch" section
3. Fill out the form and submit
4. Check if it shows "Message sent successfully!"

---

### **Step 5: Verify Everything Works**

Open your frontend URL in a browser and check:
- [ ] Homepage loads correctly
- [ ] Projects section displays projects
- [ ] Contact form submits successfully
- [ ] Blog section loads (if you have blogs)
- [ ] Navigation works

---

## **Common Issues & Solutions**

### **Issue: API returns 404**
**Solution:** Check that API files are in the correct directory structure and import paths are correct.

### **Issue: Frontend can't connect to API**
**Solution:** Make sure `NEXT_PUBLIC_API_URL` is set correctly in Vercel environment variables.

### **Issue: CORS errors**
**Solution:** Make sure `FRONTEND_URL` is set in API environment variables.

### **Issue: Database connection fails**
**Solution:** Verify `MONGODB_URI` is correct and MongoDB cluster is accessible.

### **Issue: Build fails**
**Solution:** Check Vercel build logs for specific error messages.

---

## **Quick Deployment Scripts**

I've created scripts to help you deploy faster:

### **Deploy API:**
```bash
cd /Users/mdazimuddin/z-ai/Portfolio
./deploy-api.sh
```

### **Deploy Frontend:**
```bash
cd /Users/mdazimuddin/z-ai/Portfolio
./deploy-frontend.sh
```

---

## **Environment Variables Checklist**

**For API (portfolio-api):**
- [ ] `MONGODB_URI`
- [ ] `FIREBASE_PROJECT_ID`
- [ ] `FIREBASE_CLIENT_EMAIL`
- [ ] `FIREBASE_PRIVATE_KEY`
- [ ] `JWT_SECRET`
- [ ] `ADMIN_TOKEN`
- [ ] `FRONTEND_URL`

**For Frontend (portfolio-frontend):**
- [ ] `NEXT_PUBLIC_API_URL`
- [ ] `NEXT_PUBLIC_SITE_URL`
- [ ] `NEXT_PUBLIC_ADMIN_TOKEN`

---

## **What I Fixed for You**

1. ✅ Fixed import paths in [`api/contact.js`](api/contact.js:1)
2. ✅ Fixed import paths in [`api/projects.js`](api/projects.js:1)
3. ✅ Fixed import paths in [`api/blogs.js`](api/blogs.js:1)
4. ✅ Updated [`vercel.json`](vercel.json:1) with proper configuration
5. ✅ Created [`portfolio-frontend/.env.production`](portfolio-frontend/.env.production:1)
6. ✅ Created deployment scripts
7. ✅ Created comprehensive documentation

---

## **Next Steps After Deployment**

1. **Monitor your deployments** in Vercel dashboard
2. **Set up custom domains** (optional)
3. **Configure analytics** (optional)
4. **Add more content** to your portfolio
5. **Test all features** thoroughly

---

## **Need Help?**

If you encounter any issues:
1. Check Vercel deployment logs
2. Review the [`COMPLETE_FIX_GUIDE.md`](COMPLETE_FIX_GUIDE.md:1)
3. Check environment variables are set correctly
4. Verify import paths in API files

---

## **Summary**

Your portfolio is now ready to deploy! Follow the steps above and you'll have:
- ✅ Frontend deployed at `https://portfolio-frontend.vercel.app`
- ✅ API deployed at `https://portfolio-api.vercel.app`
- ✅ Working contact form
- ✅ Dynamic projects and blogs from database
- ✅ Fully functional portfolio website

Good luck! 🚀
