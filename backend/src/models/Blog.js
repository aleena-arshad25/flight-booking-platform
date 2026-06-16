const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, default: 'Admin' },
  date: { type: String, default: () => new Date().toISOString().split('T')[0] },
  excerpt: { type: String, default: '' },
  category: { type: String, default: 'General' },
  image: { type: String, default: '' },
  content: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Blog', blogSchema);