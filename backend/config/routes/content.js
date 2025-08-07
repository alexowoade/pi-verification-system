const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Content = require('../models/Content');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// Verify content
router.post('/verify', auth, async (req, res) => {
  const { contentUrl, platform, title } = req.body;
  
  try {
    // Check if content already exists
    let content = await Content.findOne({ contentUrl });
    
    if (content) {
      return res.status(400).json({ msg: 'Content already verified' });
    }
    
    // Create new content
    content = new Content({
      contentUrl,
      platform,
      title,
      owner: req.user.id,
      verifiedBy: req.user.id
    });
    
    await content.save();
    
    // Update user balance
    const user = await User.findById(req.user.id);
    user.balance += content.rewardAmount;
    await user.save();
    
    // Create transaction
    const transaction = new Transaction({
      user: req.user.id,
      type: 'reward',
      amount: content.rewardAmount,
      description: `Content verification: ${title}`,
      relatedTo: content._id,
      onModel: 'Content'
    });
    await transaction.save();
    
    res.json({ 
      msg: 'Content verified successfully',
      reward: content.rewardAmount,
      content
    });
    
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get all verified content
router.get('/history', auth, async (req, res) => {
  try {
    const content = await Content.find({ verifiedBy: req.user.id })
      .sort('-verificationDate')
      .populate('verifiedBy', 'username');
      
    res.json(content);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
