const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a project title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a project description'],
    trim: true,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  technologies: [{
    type: String,
    trim: true
  }],
  image: {
    type: String,
    required: [true, 'Please provide a project image URL']
  },
  github: {
    type: String,
    required: [true, 'Please provide a GitHub URL']
  },
  demo: {
    type: String,
    required: [true, 'Please provide a demo URL']
  },
  featured: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt timestamp before saving
projectSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Project', projectSchema);
