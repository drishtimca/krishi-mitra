const mongoose = require('mongoose');

const chatHistorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    language: { type: String, enum: ['en', 'hi'], default: 'en' },
    userQuestion: { type: String, required: true },
    aiResponse: { type: String, required: true },
    provider: { type: String, default: 'gemini' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ChatHistory', chatHistorySchema);

