const commentRepository = require('../repositories/comment.repository');

class CommentService {
  async addComment(data) {
    // Validation
    if (!data.content || !data.blogPostId) {
      throw new Error('Content and blogPostId are required');
    }

    // Checking if replying to a valid comment
    if (data.parentId) {
      const parentComment = await commentRepository.findById(data.parentId);
      if (!parentComment) {
        throw new Error('Parent comment not found');
      }
    }

    return await commentRepository.create(data);
  }

  async getCommentsTree(blogPostId) {
    const comments = await commentRepository.findByBlogPost(blogPostId);

    // Build the tree
    const commentMap = {};
    const tree = [];

    comments.forEach(comment => {
      comment.replies = [];
      commentMap[comment._id] = comment;
    });

    comments.forEach(comment => {
      if (comment.parentId) {
        if (commentMap[comment.parentId]) {
          commentMap[comment.parentId].replies.push(comment);
        }
      } else {
        tree.push(comment);
      }
    });

    return tree;
  }
}

module.exports = new CommentService();
