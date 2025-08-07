const mongoose = require('mongoose');

const contentVerificationSchema = new mongoose.Schema({
  platform: { type: String, required: true },
  url: { type: String, required: true },
  userId: { type: String, required: true },
  verifiedAt: { type: Date, default: Date.now },
  reward: { type: Number, default: 25 }
});

module.exports = mongoose.model('ContentVerification', contentVerificationSchema);
