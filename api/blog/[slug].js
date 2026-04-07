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
      const { slug } = req.query;

      const blog = await Blog.findOneAndUpdate(
        { slug },
        { $inc: { views: 1 } },
        { new: true }
      );

      if (!blog) {
        return res.status(404).json({
          success: false,
          message: 'Blog not found'
        });
      }

      return res.status(200).json({
        success: true,
        data: blog
      });
    }

    if (req.method === 'PUT') {
      const { slug } = req.query;

      const blog = await Blog.findOneAndUpdate(
        { slug },
        req.body,
        { new: true, runValidators: true }
      );

      if (!blog) {
        return res.status(404).json({
          success: false,
          message: 'Blog not found'
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Blog updated successfully',
        data: blog
      });
    }

    if (req.method === 'DELETE') {
      const { slug } = req.query;

      const blog = await Blog.findOneAndDelete({ slug });

      if (!blog) {
        return res.status(404).json({
          success: false,
          message: 'Blog not found'
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Blog deleted successfully'
      });
    }

    return res.status(405).json({
      success: false,
      message: 'Method not allowed'
    });

  } catch (error) {
    console.error('Blog API error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
