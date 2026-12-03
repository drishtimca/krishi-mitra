const express = require('express');
const Farmer = require('../models/Farmer');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/farmers
router.get('/', protect, async (req, res) => {
  try {
    const { search, state } = req.query;
    const filter = { user: req.user._id };
    if (state && state !== 'All') filter.state = state;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { region: { $regex: search, $options: 'i' } },
        { mobileNumber: { $regex: search, $options: 'i' } },
      ];
    }
    const farmers = await Farmer.find(filter).sort({ createdAt: -1 });
    res.json(farmers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/farmers
router.post('/', protect, async (req, res) => {
  try {
    const { name, mobileNumber, state, region } = req.body;
    if (!name || !mobileNumber || !state || !region) {
      return res.status(400).json({ message: 'All farmer fields are required' });
    }
    const farmer = await Farmer.create({
      user: req.user._id,
      name,
      mobileNumber,
      state,
      region,
    });
    res.status(201).json(farmer);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /api/farmers/:id
router.put('/:id', protect, async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.id);
    if (!farmer) return res.status(404).json({ message: 'Farmer record not found' });
    if (farmer.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    farmer.name = req.body.name ?? farmer.name;
    farmer.mobileNumber = req.body.mobileNumber ?? farmer.mobileNumber;
    farmer.state = req.body.state ?? farmer.state;
    farmer.region = req.body.region ?? farmer.region;
    const updated = await farmer.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE /api/farmers/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.id);
    if (!farmer) return res.status(404).json({ message: 'Farmer record not found' });
    if (farmer.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await farmer.deleteOne();
    res.json({ message: 'Farmer record deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

