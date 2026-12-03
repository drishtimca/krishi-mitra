const express = require('express');
const Farmer = require('../models/Farmer');
const Crop = require('../models/Crop');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/dashboard/stats
router.get('/stats', protect, async (req, res) => {
  try {
    const [totalUsersFarmers, myFarmersCount, allUserCrops] = await Promise.all([
      User.countDocuments({ role: 'farmer' }),
      Farmer.countDocuments({ user: req.user._id }),
      Crop.find({ user: req.user._id }).sort({ updatedAt: -1 }),
    ]);

    const totalCrops = allUserCrops.length;
    const activeCrops = allUserCrops.filter((c) => c.status === 'Growing' || c.status === 'Planned').length;
    const totalCultivatedLand = allUserCrops.reduce((sum, c) => sum + (Number(c.landAreaAcres) || 0), 0);
    const recentActivities = allUserCrops.slice(0, 5);

    res.json({
      totalRegisteredFarmers: totalUsersFarmers + myFarmersCount,
      myFarmerRecords: myFarmersCount,
      totalCrops,
      activeCrops,
      totalCultivatedLand: Number(totalCultivatedLand.toFixed(2)),
      recentActivities,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

