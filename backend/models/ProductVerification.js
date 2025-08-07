const mongoose = require('mongoose');

const productVerificationSchema = new mongoose.Schema({
  productCode: { type: String, required: true },
  userId: { type: String, required: true },
  verifiedAt: { type: Date, default: Date.now },
  reward: { type: Number, default: 10 }
});

module.exports = mongoose.model('ProductVerification', productVerificationSchema);
