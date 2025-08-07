const express = require('express');
const router = express.Router();
const ProductVerification = require('../models/ProductVerification');

// Verify product
router.post('/verify', async (req, res) => {
  try {
    const { productCode, userId } = req.body;
    
    const verification = new ProductVerification({ 
      productCode, 
      userId,
      reward: 10
    });
    
    await verification.save();
    
    res.status(201).json({
      success: true,
      message: 'Product verified successfully',
      reward: verification.reward
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get verification history
router.get('/history/:userId', async (req, res) => {
  try {
    const verifications = await ProductVerification.find({ userId })
      .sort({ verifiedAt: -1 })
      .limit(10);
      
    res.json(verifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
