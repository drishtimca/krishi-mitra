const express = require('express');
const ForumPost = require('../models/ForumPost');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/forum
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    const posts = await ForumPost.find(filter).sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/forum
router.post('/', protect, async (req, res) => {
  try {
    const post = await ForumPost.create({
      author: req.user._id,
      authorName: req.user.name,
      authorRole: req.user.role,
      title: req.body.title,
      category: req.body.category || 'Crop Help',
      content: req.body.content,
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// POST /api/forum/:id/reply
router.post('/:id/reply', protect, async (req, res) => {
  try {
    const post = await ForumPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    post.replies.push({
      user: req.user._id,
      userName: req.user.name,
      text: req.body.text,
    });
    await post.save();
    res.json(post);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

