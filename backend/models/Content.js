const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  contentUrl: {
    type: String,
    required: true,
    unique: true
  },
  platform: {
    type: String,
    enum: ['youtube', 'vimeo', 'instagram', 'tiktok'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  verificationDate: {
    type: Date,
    default: Date.now
  },
  rewardAmount: {
    type: Number,
    default: 25
  }
});

module.exports = mongoose.model('Content', contentSchema);
