# Setup Guide - Portfolio Website

This guide will help you set up and run the portfolio website locally.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (Local or MongoDB Atlas) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/downloads)
- **Code Editor** (VS Code recommended) - [Download here](https://code.visualstudio.com/)

## 🚀 Quick Start

### 1. Clone or Navigate to Project

```bash
cd /Users/mdazimuddin/z-ai/Portfolio
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd backend
npm install
```

#### Configure Environment Variables
```bash
# Copy the example file
cp .env.example .env
```

#### Edit `.env` file with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-client-email
FRONTEND_URL=http://localhost:3000
```

#### Start MongoDB (if using local)
```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Windows
# MongoDB runs as a service

# On Linux
sudo systemctl start mongod
```

#### Start Backend Server
```bash
npm run dev
```

Backend will run on: `http://localhost:5000`

### 3. Frontend Setup

#### Install Dependencies
```bash
cd ../portfolio-frontend
npm install
```

#### Start Development Server
```bash
npm run dev
```

Frontend will run on: `http://localhost:3000`

## 🔧 MongoDB Setup

### Option 1: Local MongoDB

1. Download and install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service
3. Your connection string will be: `mongodb://localhost:27017/portfolio`

### Option 2: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Create a database user
5. Whitelist your IP address (0.0.0.0/0 for development)
6. Get your connection string
7. Update `MONGODB_URI` in `.env`

## 🔥 Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a service account:
   - Go to Project Settings > Service Accounts
   - Click "Generate new private key"
   - Download the JSON file
   - Copy the values to your `.env` file

## 📝 Environment Variables Explained

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Backend server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/portfolio` |
| `FIREBASE_PROJECT_ID` | Firebase project ID | `your-project-id` |
| `FIREBASE_PRIVATE_KEY` | Firebase private key | `-----BEGIN PRIVATE KEY-----...` |
| `FIREBASE_CLIENT_EMAIL` | Firebase service account email | `firebase-adminsdk@...` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:3000` |

## 🧪 Testing the Application

### Test Backend API

```bash
# Health check
curl http://localhost:5000/api/health

# Get projects
curl http://localhost:5000/api/projects
```

### Test Frontend

1. Open browser to `http://localhost:3000`
2. Navigate through sections
3. Test contact form
4. Test project filtering

## 🐛 Troubleshooting

### MongoDB Connection Issues

**Problem:** `MongoNetworkError: failed to connect to server`

**Solutions:**
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify MongoDB is listening on correct port
- Check firewall settings

### Port Already in Use

**Problem:** `Error: listen EADDRINUSE: address already in use`

**Solutions:**
```bash
# Find process using port
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

### Module Not Found

**Problem:** `Error: Cannot find module '...'`

**Solutions:**
```bash
# Reinstall dependencies
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../portfolio-frontend
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors

**Problem:** CORS policy error in browser

**Solutions:**
- Check `FRONTEND_URL` in backend `.env`
- Ensure backend CORS configuration includes your frontend URL
- Restart backend server after changing `.env`

## 📦 Project Structure Overview

```
Portfolio/
├── portfolio-frontend/     # Next.js frontend
│   ├── src/
│   │   ├── app/           # App router pages
│   │   └── components/    # React components
│   └── public/            # Static assets
├── backend/               # Express backend
│   ├── config/           # Database config
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   └── server.js         # Entry point
└── README.md
```

## 🎨 Customization

### Update Personal Information

1. **Hero Section** - Edit [`portfolio-frontend/src/components/Hero.tsx`](portfolio-frontend/src/components/Hero.tsx:1)
2. **About Section** - Edit [`portfolio-frontend/src/components/About.tsx`](portfolio-frontend/src/components/About.tsx:1)
3. **Skills** - Edit [`portfolio-frontend/src/components/Skills.tsx`](portfolio-frontend/src/components/Skills.tsx:1)
4. **Projects** - Add via API or edit [`portfolio-frontend/src/components/Projects.tsx`](portfolio-frontend/src/components/Projects.tsx:1)
5. **Contact** - Update email/social links in [`portfolio-frontend/src/components/Contact.tsx`](portfolio-frontend/src/components/Contact.tsx:1)

### Change Colors

Edit Tailwind configuration in [`portfolio-frontend/tailwind.config.ts`](portfolio-frontend/tailwind.config.ts:1) to customize the color scheme.

## 🚀 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Configure build settings:
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. Add environment variables
6. Deploy

### Backend (Heroku/Render/Railway)

1. Push code to GitHub
2. Create a new app on your platform
3. Add environment variables
4. Connect to MongoDB Atlas
5. Deploy

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Express Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Firebase Documentation](https://firebase.google.com/docs)

## 💡 Tips

- Use `npm run dev` for development with hot reload
- Use `npm run build` to create production build
- Always keep your `.env` files secure and never commit them
- Regularly update dependencies: `npm update`
- Use Git for version control

## 🆘 Need Help?

If you encounter any issues:

1. Check the terminal for error messages
2. Review the troubleshooting section above
3. Check MongoDB and Node.js versions
4. Ensure all environment variables are set correctly
5. Verify all services are running

---

Happy coding! 🎉
