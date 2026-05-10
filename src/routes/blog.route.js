const express = require('express');
const blogController = require('../controllers/blog.controller');
const { protect } = require('../middlewares/auth.middleware');

const router = express.Router();

// Public routes
router.get('/', blogController.getAllBlogs);
router.get('/:id', blogController.getBlogById);

// Protected routes
router.post('/', protect, blogController.createBlog);

module.exports = router;
