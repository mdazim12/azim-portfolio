# Portfolio Website - Full Stack Developer

A modern, responsive portfolio website built with Next.js, Tailwind CSS, Node.js, Express, MongoDB, and Firebase.

## 🚀 Tech Stack

### Frontend
- **Next.js 16** - React framework for production
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **React** - UI library

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Firebase** - Authentication and cloud services
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management
- **express-validator** - Request validation

## 📁 Project Structure

```
Portfolio/
├── portfolio-frontend/          # Next.js frontend application
│   ├── src/
│   │   ├── app/                # Next.js app directory
│   │   │   ├── layout.tsx      # Root layout
│   │   │   ├── page.tsx        # Home page
│   │   │   └── globals.css    # Global styles
│   │   └── components/         # React components
│   │       ├── Hero.tsx        # Hero section
│   │       ├── About.tsx       # About section
│   │       ├── Skills.tsx      # Skills section
│   │       ├── Projects.tsx    # Projects section
│   │       ├── Contact.tsx     # Contact section
│   │       ├── Navbar.tsx      # Navigation bar
│   │       └── Footer.tsx      # Footer
│   ├── public/                 # Static assets
│   └── package.json
├── backend/                    # Express backend API
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── models/
│   │   ├── Contact.js         # Contact model
│   │   └── Project.js        # Project model
│   ├── routes/
│   │   ├── contact.js         # Contact routes
│   │   └── projects.js        # Projects routes
│   ├── server.js             # Express server
│   ├── .env.example          # Environment variables template
│   └── package.json
└── README.md
```

## 🛠️ Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- Firebase account (for authentication/storage)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-client-email
FRONTEND_URL=http://localhost:3000
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd portfolio-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Contact Routes
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts (admin)
- `PUT /api/contact/:id/read` - Mark as read (admin)
- `DELETE /api/contact/:id` - Delete contact (admin)

### Projects Routes
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)

### Health Check
- `GET /api/health` - Server health check

## 🎨 Features

- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Smooth Animations** - Framer Motion for engaging interactions
- **Contact Form** - Functional form with backend integration
- **Project Showcase** - Dynamic project display with filtering
- **Skills Section** - Animated skill bars
- **Modern UI** - Dark theme with gradient accents
- **Navigation** - Smooth scrolling with active state
- **Social Links** - GitHub, LinkedIn, Twitter integration

## 🚀 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Backend (Heroku/Render/Railway)
1. Push code to GitHub
2. Create new app on platform
3. Configure environment variables
4. Connect MongoDB Atlas
5. Deploy

## 🔧 Configuration

### MongoDB Setup
1. Install MongoDB locally or create a free MongoDB Atlas account
2. Get your connection string
3. Update `MONGODB_URI` in `.env`

### Firebase Setup
1. Create a Firebase project
2. Get your project credentials
3. Update Firebase config in `.env`

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| PORT | Server port | No |
| NODE_ENV | Environment mode | No |
| MONGODB_URI | MongoDB connection string | Yes |
| FIREBASE_PROJECT_ID | Firebase project ID | Yes |
| FIREBASE_PRIVATE_KEY | Firebase private key | Yes |
| FIREBASE_CLIENT_EMAIL | Firebase client email | Yes |
| FRONTEND_URL | Frontend URL for CORS | Yes |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

Your Name - Full Stack Developer

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS approach
- Framer Motion for smooth animations
- The open-source community

---

Built with ❤️ using modern web technologies
