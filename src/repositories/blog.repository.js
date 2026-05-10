const Blog = require('../models/Blog');

class BlogRepository {
  async create(data) {
    return await Blog.create(data);
  }

  async findAll() {
    return await Blog.find().populate('author', 'name email').sort({ createdAt: -1 });
  }

  async findById(id) {
    return await Blog.findById(id).populate('author', 'name email');
  }
}

module.exports = new BlogRepository();
