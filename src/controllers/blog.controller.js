const blogService = require('../services/blog.service');
const logger = require('../utils/logger');

class BlogController {
  async createBlog(req, res) {
    try {
      const newBlog = await blogService.createBlog(req.body, req.user._id);
      res.status(201).json({ success: true, data: newBlog });
    } catch (error) {
      logger.error(`Error creating blog: ${error.message}`);
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async getAllBlogs(req, res) {
    try {
      const blogs = await blogService.getAllBlogs();
      res.status(200).json({ success: true, data: blogs });
    } catch (error) {
       logger.error(`Error getting blogs: ${error.message}`);
       res.status(400).json({ success: false, error: error.message });
    }
  }

  async getBlogById(req, res) {
    try {
      const blog = await blogService.getBlogById(req.params.id);
      res.status(200).json({ success: true, data: blog });
    } catch (error) {
      logger.error(`Error getting blog by id: ${error.message}`);
      res.status(404).json({ success: false, error: error.message });
    }
  }
}

module.exports = new BlogController();
