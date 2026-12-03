const express = require('express');
const Crop = require('../models/Crop');
const Farmer = require('../models/Farmer');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/crops
router.get('/', protect, async (req, res) => {
  try {
    const { status, search } = req.query;
    const filter = { user: req.user._id };
    if (status && status !== 'All') filter.status = status;
    if (search) filter.cropName = { $regex: search, $options: 'i' };
    const crops = await Crop.find(filter).sort({ createdAt: -1 });
    res.json(crops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/crops
router.post('/', protect, async (req, res) => {
  try {
    const { farmerId, cropName, landAreaAcres, sowingDate, expectedHarvestDate, status, notes } = req.body;
    if (!cropName || !landAreaAcres || !sowingDate || !expectedHarvestDate) {
      return res.status(400).json({ message: 'Crop name, land area, sowing date & harvest date are required' });
    }

    let farmerName = req.user.name;
    let validFarmerId = null;
    if (farmerId) {
      const f = await Farmer.findById(farmerId);
      if (f && f.user.toString() === req.user._id.toString()) {
        validFarmerId = f._id;
        farmerName = f.name;
      }
    }

    const crop = await Crop.create({
      user: req.user._id,
      farmer: validFarmerId,
      farmerName,
      cropName,
      landAreaAcres: Number(landAreaAcres),
      sowingDate,
      expectedHarvestDate,
      status: status || 'Growing',
      notes: notes || '',
    });
    res.status(201).json(crop);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /api/crops/:id
router.put('/:id', protect, async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);
    if (!crop) return res.status(404).json({ message: 'Crop record not found' });
    if (crop.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    crop.cropName = req.body.cropName ?? crop.cropName;
    crop.landAreaAcres = req.body.landAreaAcres ?? crop.landAreaAcres;
    crop.sowingDate = req.body.sowingDate ?? crop.sowingDate;
    crop.expectedHarvestDate = req.body.expectedHarvestDate ?? crop.expectedHarvestDate;
    crop.status = req.body.status ?? crop.status;
    crop.notes = req.body.notes ?? crop.notes;
    const updated = await crop.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE /api/crops/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);
    if (!crop) return res.status(404).json({ message: 'Crop record not found' });
    if (crop.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await crop.deleteOne();
    res.json({ message: 'Crop record deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

