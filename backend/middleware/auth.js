const jwt = require('jsonwebtoken');

// Simple authentication middleware (for development)
// In production, you should implement proper Firebase authentication
const auth = (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.header('Authorization');
    
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: 'No authentication token, access denied'
      });
    }

    // Check if token starts with 'Bearer '
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token format'
      });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' from token

    // For development, we'll accept a simple admin token
    // In production, verify Firebase JWT token here
    if (token === process.env.ADMIN_TOKEN || token === 'admin-secret-token') {
      req.user = { isAdmin: true };
      next();
    } else {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    }
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(401).json({
      success: false,
      message: 'Token is not valid'
    });
  }
};

module.exports = auth;
