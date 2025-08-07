const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Product = require('../models/Product');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// Verify product
router.post('/verify', auth, async (req, res) => {
  const { productCode } = req.body;
  
  try {
    // Find product
    let product = await Product.findOne({ productCode });
    
    if (!product) {
      return res.status(404).json({ msg: 'Product not found' });
    }
    
    // Check if already verified
    if (product.verifiedBy) {
      return res.status(400).json({ msg: 'Product already verified' });
    }
    
    // Update product
    product.verifiedBy = req.user.id;
    product.verificationDate = Date.now();
    await product.save();
    
    // Update user balance
    const user = await User.findById(req.user.id);
    user.balance += product.rewardAmount;
    await user.save();
    
    // Create transaction
    const transaction = new Transaction({
      user: req.user.id,
      type: 'reward',
      amount: product.rewardAmount,
      description: `Product verification: ${product.name}`,
      relatedTo: product._id,
      onModel: 'Product'
    });
    await transaction.save();
    
    res.json({ 
      msg: 'Product verified successfully',
      reward: product.rewardAmount,
      product
    });
    
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get all verified products
router.get('/history', auth, async (req, res) => {
  try {
    const products = await Product.find({ verifiedBy: req.user.id })
      .sort('-verificationDate')
      .populate('verifiedBy', 'username');
      
    res.json(products);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
