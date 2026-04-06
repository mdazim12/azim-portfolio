const { connectToDatabase } = require('../config');
const Blog = require('../../backend/models/Blog');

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
      const { featured, category, search, limit = 10, page = 1 } = req.query;
      
      let query = { published: true };
      
      if (featured === 'true') {
        query.featured = true;
      }
      
      if (category) {
        query.category = category;
      }
      
      if (search) {
        query.$text = { $search: search };
      }

      const skip = (page - 1) * limit;
      const blogs = await Blog.find(query)
        .sort({ createdAt: -1 })
        .limit(parseInt(limit))
        .skip(skip);

      const total = await Blog.countDocuments(query);

      return res.status(200).json({
        success: true,
        count: blogs.length,
        total,
        pages: Math.ceil(total / limit),
        currentPage: parseInt(page),
        data: blogs
      });
    }

    if (req.method === 'POST') {
      const { title, excerpt, content, coverImage, tags, category, published, featured, readTime, author } = req.body;

      // Validate required fields
      if (!title || !excerpt || !content || !coverImage) {
        return res.status(400).json({
          success: false,
          message: 'Missing required fields'
        });
      }

      const blog = await Blog.create({
        title,
        excerpt,
        content,
        coverImage,
        tags: tags || [],
        category: category || 'Technology',
        published: published || false,
        featured: featured || false,
        readTime: readTime || 5,
        author: author || { name: 'MD AZIM UDDIN', email: 'azimuddin807@gmail.com' }
      });

      return res.status(201).json({
        success: true,
        message: 'Blog created successfully',
        data: blog
      });
    }

    return res.status(405).json({
      success: false,
      message: 'Method not allowed'
    });

  } catch (error) {
    console.error('Blogs API error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
