const express = require('express');
const CropAdvisory = require('../models/CropAdvisory');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/advisories
router.get('/', async (req, res) => {
  try {
    const { season, search } = req.query;
    const filter = {};
    if (season && season !== 'All') filter.season = season;
    if (search) filter.cropName = { $regex: search, $options: 'i' };
    const advisories = await CropAdvisory.find(filter).sort({ createdAt: -1 });
    res.json(advisories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/advisories
router.post('/', protect, async (req, res) => {
  try {
    const advisory = await CropAdvisory.create({
      ...req.body,
      authorName: req.user.name,
    });
    res.status(201).json(advisory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

