const express = require('express');
const router = express.Router();
const ContentVerification = require('../models/ContentVerification');

// Verify content
router.post('/verify', async (req, res) => {
  try {
    const { platform, url, userId } = req.body;
    
    const verification = new ContentVerification({ 
      platform, 
      url,
      userId,
      reward: 25
    });
    
    await verification.save();
    
    res.status(201).json({
      success: true,
      message: 'Content verified successfully',
      reward: verification.reward
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get verification history
router.get('/history/:userId', async (req, res) => {
  try {
    const verifications = await ContentVerification.find({ userId })
      .sort({ verifiedAt: -1 })
      .limit(10);
      
    res.json(verifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
