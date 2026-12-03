const mongoose = require('mongoose');

const equipmentSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    ownerName: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['Tractor', 'Harvester', 'Rotavator', 'Sprayer', 'Seeder', 'Other'],
      default: 'Tractor',
    },
    pricePerDay: { type: Number, required: true, min: 0 },
    location: { type: String, required: true },
    contactPhone: { type: String, default: '' },
    description: { type: String, default: '' },
    available: { type: Boolean, default: true },
    bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Equipment', equipmentSchema);

