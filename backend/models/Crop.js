const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer', default: null },
    farmerName: { type: String, default: '' },
    cropName: { type: String, required: true, trim: true },
    landAreaAcres: { type: Number, required: true, min: 0.1 },
    sowingDate: { type: Date, required: true },
    expectedHarvestDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ['Planned', 'Growing', 'Harvested', 'Failed'],
      default: 'Growing',
    },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Crop', cropSchema);

