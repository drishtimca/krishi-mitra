const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    sellerName: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Crops', 'Seeds', 'Fertilizers', 'Pesticides', 'Organic'],
      default: 'Crops',
    },
    price: { type: Number, required: true, min: 0 },
    unit: { type: String, default: 'kg' },
    quantity: { type: Number, required: true, min: 0 },
    location: { type: String, default: 'India' },
    description: { type: String, default: '' },
    image: { type: String, default: '' },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);

