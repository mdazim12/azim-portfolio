# Production Deployment Checklist

Use this checklist to ensure your portfolio website is fully ready for production deployment.

## 🔧 Pre-Deployment Setup

### Environment Configuration
- [ ] Update all `http://localhost:5000` references to production backend URL
- [ ] Update all placeholder images with real project screenshots
- [ ] Replace "Your Name" with your actual name throughout the codebase
- [ ] Update social media links (GitHub, LinkedIn, Twitter)
- [ ] Update email addresses to your real email
- [ ] Update phone number/location in Contact component
- [ ] Customize color scheme if desired (currently purple/pink gradient)

### Backend Configuration
- [ ] Create MongoDB Atlas account and get connection string
- [ ] Create Firebase project and get credentials
- [ ] Update [`backend/.env`](backend/.env:1) with production values:
  - [ ] `MONGODB_URI` - MongoDB Atlas connection string
  - [ ] `FIREBASE_PROJECT_ID` - Firebase project ID
  - [ ] `FIREBASE_PRIVATE_KEY` - Firebase private key
  - [ ] `FIREBASE_CLIENT_EMAIL` - Firebase service account email
  - [ ] `FRONTEND_URL` - Production frontend URL
  - [ ] `ADMIN_TOKEN` - Secure admin token (generate random string)
  - [ ] `NODE_ENV=production`

### Frontend Configuration
- [ ] Create [`.env.local`](portfolio-frontend/.env.local:1) in frontend:
  ```env
  NEXT_PUBLIC_API_URL=https://your-api-url.com
  NEXT_PUBLIC_SITE_URL=https://your-portfolio.com
  ```

## 🚀 Deployment Steps

### Step 1: Deploy Backend
Choose one of the following platforms:

#### Option A: Heroku (Free tier available)
```bash
cd backend
heroku create your-portfolio-api
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/portfolio
heroku config:set FIREBASE_PROJECT_ID=your-project-id
heroku config:set FIREBASE_PRIVATE_KEY="your-private-key"
heroku config:set FIREBASE_CLIENT_EMAIL=your-email
heroku config:set FRONTEND_URL=https://your-portfolio.vercel.app
heroku config:set ADMIN_TOKEN=your-secure-token
git push heroku main
```

#### Option B: Render (Free tier available)
- Create account at [render.com](https://render.com)
- Connect GitHub repository
- Add environment variables
- Deploy `backend` folder
- Get production URL

#### Option C: Railway (Free tier available)
- Create account at [railway.app](https://railway.app)
- Create new project from GitHub
- Add environment variables
- Deploy automatically

### Step 2: Deploy Frontend (Vercel)
```bash
cd portfolio-frontend
npm run build
git init
git add .
git commit -m "Production ready"
git push origin main
```

Then:
- Go to [vercel.com](https://vercel.com)
- Import GitHub repository
- Select `portfolio-frontend` folder
- Add environment variables:
  - `NEXT_PUBLIC_API_URL` - Your backend production URL
  - `NEXT_PUBLIC_SITE_URL` - Your production domain
- Deploy

### Step 3: Domain Configuration (Optional)
- [ ] Purchase domain from registrar
- [ ] Add domain to Vercel
- [ ] Update DNS records as instructed
- [ ] Wait for DNS propagation (can take 24-48 hours)

## ✅ Post-Deployment Verification

### Backend Verification
- [ ] Test health endpoint: `https://your-api.com/api/health`
- [ ] Test blog API: `https://your-api.com/api/blogs`
- [ ] Test projects API: `https://your-api.com/api/projects`
- [ ] Test contact API: `https://your-api.com/api/contact`
- [ ] Verify MongoDB connection
- [ ] Check Firebase integration

### Frontend Verification
- [ ] Visit homepage: `https://your-portfolio.com`
- [ ] Test navigation between all sections
- [ ] Test blog listing page: `/blog`
- [ ] Test single blog post: `/blog/slug`
- [ ] Test admin login: `/admin`
- [ ] Test blog creation in admin
- [ ] Test project creation in admin
- [ ] Test contact form submission
- [ ] Verify all images load correctly
- [ ] Test on mobile devices
- [ ] Test on tablet devices
- [ ] Check all links work correctly

### Functionality Testing
- [ ] Create a new blog post and verify it appears
- [ ] Edit a blog post and verify changes
- [ ] Delete a blog post and verify removal
- [ ] Create a new project and verify it appears
- [ ] Edit a project and verify changes
- [ ] Delete a project and verify removal
- [ ] Submit contact form and verify receipt
- [ ] Test category filtering on blog page
- [ ] Test search functionality
- [ ] Verify admin statistics are accurate
- [ ] Test featured post highlighting
- [ ] Verify responsive design on all breakpoints

## 🔒️ Security Checklist

### Authentication
- [ ] Change default admin password from `admin123`
- [ ] Use strong `ADMIN_TOKEN` (minimum 32 characters)
- [ ] Enable Firebase authentication for production
- [ ] Implement rate limiting on API endpoints
- [ ] Add IP whitelisting in MongoDB Atlas

### API Security
- [ ] Enable CORS only for production domain
- [ ] Add request validation on all endpoints
- [ ] Implement error handling for all routes
- [ ] Add request logging
- [ ] Set up API rate limiting
- [ ] Use HTTPS only in production

### Data Security
- [ ] Never commit `.env` files
- [ ] Use environment variables for sensitive data
- [ ] Implement proper password hashing (if user auth added)
- [ ] Regular database backups enabled
- [ ] Sanitize all user inputs

## 📊 Performance Optimization

### Frontend
- [ ] Run Lighthouse audit (aim for 90+ score)
- [ ] Optimize all images (use WebP, lazy loading)
- [ ] Implement code splitting (Next.js does this automatically)
- [ ] Enable compression (Vercel does this automatically)
- [ ] Minimize bundle size
- [ ] Remove unused dependencies

### Backend
- [ ] Add database indexes for frequently queried fields
- [ ] Implement response caching
- [ ] Use connection pooling
- [ ] Add API response compression
- [ ] Optimize database queries
- [ ] Implement pagination for large datasets

## 📈 Monitoring Setup

### Application Monitoring
- [ ] Set up Vercel Analytics (built-in)
- [ ] Add error tracking (Sentry or similar)
- [ ] Monitor API response times
- [ ] Track user engagement metrics
- [ ] Set up uptime monitoring

### Database Monitoring
- [ ] Enable MongoDB Atlas monitoring
- [ ] Set up slow query alerts
- [ ] Monitor database size
- [ ] Track connection pool usage

### Error Tracking
- [ ] Implement centralized error logging
- [ ] Set up alert notifications
- [ ] Track 404 errors
- [ ] Monitor API error rates

## 🧪 Maintenance Plan

### Regular Tasks
- [ ] Weekly: Check for dependency updates
- [ ] Weekly: Review error logs
- [ ] Weekly: Monitor database performance
- [ ] Monthly: Review and optimize slow queries
- [ ] Monthly: Security audit
- [ ] Monthly: Backup database
- [ ] Monthly: Review analytics and user feedback

### Backup Strategy
- [ ] Database: MongoDB Atlas automated backups
- [ ] Code: Git version control
- [ ] Assets: Cloud storage for images
- [ ] Configuration: Document all environment variables

## 📝 Documentation

### Technical Documentation
- [ ] API documentation updated
- [ ] Database schema documented
- [ ] Deployment process documented
- [ ] Troubleshooting guide created
- [ ] Environment variables documented

### User Documentation
- [ ] Admin user guide created
- [ ] Content management guide created
- [ ] FAQ section added
- [ ] Contact information updated
- [ ] Privacy policy added (if collecting user data)

## 🎯 Final Checklist Before Going Live

### Critical Items
- [ ] All functionality tested locally
- [ ] All localhost URLs replaced with production URLs
- [ ] MongoDB Atlas configured and connected
- [ ] Firebase configured and working
- [ ] Admin password changed from default
- [ ] Secure ADMIN_TOKEN generated
- [ ] SSL/HTTPS enabled
- [ ] Custom domain configured (if applicable)
- [ ] DNS records updated (if using custom domain)
- [ ] Monitoring tools set up
- [ ] Error tracking configured
- [ ] Backup strategy in place
- [ ] Performance optimized
- [ ] Security best practices implemented
- [ ] Documentation complete
- [ ] Team trained on deployment process

## 🚦 Emergency Rollback Plan

### If Issues Arise
1. **Database Issues**
   - Check MongoDB Atlas status
   - Verify connection string
   - Check IP whitelist
   - Review database logs

2. **API Issues**
   - Check backend deployment status
   - Review error logs
   - Verify environment variables
   - Test endpoints individually

3. **Frontend Issues**
   - Check Vercel deployment status
   - Review build logs
   - Verify environment variables
   - Test locally first

4. **Performance Issues**
   - Check CDN status
   - Review database query performance
   - Monitor server resources
   - Check for memory leaks

### Rollback Steps
1. Identify the issue
2. Check recent changes
3. Rollback to last stable version if needed
4. Test thoroughly before re-deploying
5. Monitor for 24 hours after fix

## 📞 Support Resources

### Documentation
- [Production Deployment Guide](PRODUCTION.md)
- [Setup Instructions](SETUP.md)
- [Main README](README.md)

### Platform Documentation
- [Vercel Docs](https://vercel.com/docs)
- [Heroku Docs](https://devcenter.heroku.com/)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Firebase Docs](https://firebase.google.com/docs)

### Community Support
- [Next.js GitHub](https://github.com/vercel/next.js)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/next.js)
- [MongoDB Community](https://community.mongodb.com/)

---

## ✨ Ready to Launch!

Once all items in this checklist are completed, your portfolio website will be production-ready and fully functional. Remember to:

1. **Test thoroughly** before and after deployment
2. **Monitor performance** regularly after launch
3. **Keep dependencies updated** for security
4. **Backup regularly** to prevent data loss
5. **Gather user feedback** for continuous improvement

**Good luck with your production deployment! 🚀**
