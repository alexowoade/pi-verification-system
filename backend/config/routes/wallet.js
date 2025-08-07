const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// Get wallet balance
router.get('/balance', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('balance walletAddress');
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Send Pi
router.post('/send', auth, async (req, res) => {
  const { recipientAddress, amount } = req.body;
  
  try {
    // Check sender
    const sender = await User.findById(req.user.id);
    
    // Check if sender has sufficient balance
    if (sender.balance < amount) {
      return res.status(400).json({ msg: 'Insufficient balance' });
    }
    
    // Find recipient
    const recipient = await User.findOne({ walletAddress: recipientAddress });
    if (!recipient) {
      return res.status(404).json({ msg: 'Recipient not found' });
    }
    
    // Update balances
    sender.balance -= amount;
    recipient.balance += amount;
    
    await sender.save();
    await recipient.save();
    
    // Create transactions
    const senderTransaction = new Transaction({
      user: sender._id,
      type: 'send',
      amount: -amount,
      description: `Sent to ${recipient.username}`,
      relatedTo: recipient._id,
      onModel: 'User'
    });
    
    const recipientTransaction = new Transaction({
      user: recipient._id,
      type: 'receive',
      amount: amount,
      description: `Received from ${sender.username}`,
      relatedTo: sender._id,
      onModel: 'User'
    });
    
    await Promise.all([
      senderTransaction.save(),
      recipientTransaction.save()
    ]);
    
    res.json({ 
      msg: 'Transaction successful',
      newBalance: sender.balance
    });
    
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get transaction history
router.get('/transactions', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id })
      .sort('-timestamp')
      .populate('relatedTo', 'name title username');
      
    res.json(transactions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
