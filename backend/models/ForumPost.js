const mongoose = require('mongoose');

const forumPostSchema = new mongoose.Schema(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    authorRole: { type: String, default: 'farmer' },
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Crop Help', 'Pest Control', 'Market', 'Govt Schemes', 'General'],
      default: 'Crop Help',
    },
    content: { type: String, required: true },
    replies: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        userName: String,
        text: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('ForumPost', forumPostSchema);

