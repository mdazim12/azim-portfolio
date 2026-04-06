const admin = require('firebase-admin');

// Check if Firebase credentials are available
const hasFirebaseCredentials = 
  process.env.FIREBASE_PROJECT_ID && 
  process.env.FIREBASE_PROJECT_ID !== 'your-project-id' &&
  process.env.FIREBASE_PRIVATE_KEY && 
  process.env.FIREBASE_PRIVATE_KEY !== 'your-private-key' &&
  process.env.FIREBASE_CLIENT_EMAIL && 
  process.env.FIREBASE_CLIENT_EMAIL !== 'your-client-email';

let firebaseApp = null;
let auth = null;
let db = null;
let storage = null;

if (hasFirebaseCredentials) {
  try {
    // Initialize Firebase Admin with environment variables
    const firebaseConfig = {
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL
      }),
      databaseURL: process.env.FIREBASE_DATABASE_URL || undefined
    };

    firebaseApp = admin.initializeApp(firebaseConfig);
    auth = admin.auth();
    db = admin.firestore();
    storage = admin.storage();
    console.log('Firebase initialized successfully');
  } catch (error) {
    console.error('Firebase initialization error:', error.message);
    console.log('Continuing without Firebase services');
  }
} else {
  console.log('Firebase credentials not configured. Firebase services will be unavailable.');
}

module.exports = {
  firebaseApp,
  auth,
  db,
  storage,
  isConfigured: hasFirebaseCredentials
};
