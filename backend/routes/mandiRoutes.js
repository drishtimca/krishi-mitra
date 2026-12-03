const express = require('express');
const MandiPrice = require('../models/MandiPrice');

const router = express.Router();

// GET /api/mandi
router.get('/', async (req, res) => {
  try {
    const { state, search } = req.query;
    const filter = {};
    if (state && state !== 'All') filter.state = state;
    if (search) filter.cropName = { $regex: search, $options: 'i' };
    const prices = await MandiPrice.find(filter).sort({ cropName: 1 });
    res.json(prices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

