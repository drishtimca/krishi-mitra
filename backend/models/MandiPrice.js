const mongoose = require('mongoose');

const mandiPriceSchema = new mongoose.Schema(
  {
    cropName: { type: String, required: true, trim: true },
    mandiName: { type: String, required: true },
    state: { type: String, required: true },
    minPrice: { type: Number, required: true },
    maxPrice: { type: Number, required: true },
    modalPrice: { type: Number, required: true },
    unit: { type: String, default: 'Quintal' },
    trend: { type: String, enum: ['up', 'down', 'stable'], default: 'stable' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MandiPrice', mandiPriceSchema);

