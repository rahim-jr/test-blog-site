const commentService = require('../services/comment.service');
const logger = require('../utils/logger');

class CommentController {
  async addComment(req, res) {
    try {
      const ObjectToSave = {
        ...req.body,
        user: req.user._id,
      };

      const newComment = await commentService.addComment(ObjectToSave);
      res.status(201).json({ success: true, data: newComment });
    } catch (error) {
      logger.error(`Error adding comment: ${error.message}`);
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async getComments(req, res) {
    try {
      const { blogPostId } = req.params;
      const commentsTree = await commentService.getCommentsTree(blogPostId);
      res.status(200).json({ success: true, data: commentsTree });
    } catch (error) {
      logger.error(`Error getting comments tree: ${error.message}`);
      res.status(400).json({ success: false, error: error.message });
    }
  }
}

module.exports = new CommentController();
