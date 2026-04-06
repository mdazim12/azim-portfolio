const { connectToDatabase } = require('../config');
const Project = require('../../backend/models/Project');

module.exports = async (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', process.env.FRONTEND_URL || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    await connectToDatabase();

    if (req.method === 'GET') {
      const { featured } = req.query;
      
      let query = {};
      if (featured === 'true') {
        query.featured = true;
      }

      const projects = await Project.find(query).sort({ createdAt: -1 });

      return res.status(200).json({
        success: true,
        count: projects.length,
        data: projects
      });
    }

    if (req.method === 'POST') {
      const { title, description, technologies, image, github, demo, featured } = req.body;

      // Validate required fields
      if (!title || !description || !technologies || !image || !github || !demo) {
        return res.status(400).json({
          success: false,
          message: 'Missing required fields'
        });
      }

      const project = await Project.create({
        title,
        description,
        technologies,
        image,
        github,
        demo,
        featured: featured || false
      });

      return res.status(201).json({
        success: true,
        message: 'Project created successfully',
        data: project
      });
    }

    return res.status(405).json({
      success: false,
      message: 'Method not allowed'
    });

  } catch (error) {
    console.error('Projects API error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
