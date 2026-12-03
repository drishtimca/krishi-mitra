const express = require('express');
const Equipment = require('../models/Equipment');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/equipment
router.get('/', async (req, res) => {
  try {
    const { type, search } = req.query;
    const filter = {};
    if (type && type !== 'All') filter.type = type;
    if (search) filter.name = { $regex: search, $options: 'i' };
    const list = await Equipment.find(filter).sort({ createdAt: -1 });
    res.json(list);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/equipment
router.post('/', protect, async (req, res) => {
  try {
    const item = await Equipment.create({
      owner: req.user._id,
      ownerName: req.user.name,
      contactPhone: req.body.contactPhone || req.user.phone || '',
      ...req.body,
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /api/equipment/:id/book
router.put('/:id/book', protect, async (req, res) => {
  try {
    const item = await Equipment.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Equipment not found' });
    if (!item.available) return res.status(400).json({ message: 'Equipment already booked' });
    item.available = false;
    item.bookedBy = req.user._id;
    const updated = await item.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

