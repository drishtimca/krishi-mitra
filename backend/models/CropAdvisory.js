const mongoose = require('mongoose');

const cropAdvisorySchema = new mongoose.Schema(
  {
    cropName: { type: String, required: true, trim: true },
    season: {
      type: String,
      enum: ['Kharif', 'Rabi', 'Zaid', 'All Season'],
      default: 'Kharif',
    },
    soilType: { type: String, required: true },
    irrigation: { type: String, required: true },
    fertilizerSchedule: { type: String, required: true },
    commonDiseases: [
      {
        name: String,
        symptoms: String,
        remedy: String,
      },
    ],
    tips: { type: String, default: '' },
    authorName: { type: String, default: 'Agri Expert' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CropAdvisory', cropAdvisorySchema);

