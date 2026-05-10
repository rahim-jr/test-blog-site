const Comment = require('../models/Comment');

class CommentRepository {
  async create(data) {
    return await Comment.create(data);
  }

  async findByBlogPost(blogPostId) {
    return await Comment.find({ blogPostId })
      .populate('user', 'name email')
      .sort({ createdAt: 1 })
      .lean();
  }

  async findById(id) {
    return await Comment.findById(id);
  }
}

module.exports = new CommentRepository();
