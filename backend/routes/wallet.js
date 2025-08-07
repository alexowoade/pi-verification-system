const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');

// Get wallet balance
router.get('/balance/:userId', async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId });
    const balance = transactions.reduce((total, tx) => {
      if (tx.type === 'receive' || tx.type === 'reward') {
        return total + tx.amount;
      } else if (tx.type === 'send') {
        return total - tx.amount;
      }
      return total;
    }, 0);
    
    res.json({ balance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get transaction history
router.get('/history/:userId', async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId })
      .sort({ timestamp: -1 })
      .limit(10);
      
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add transaction
router.post('/transaction', async (req, res) => {
  try {
    const { userId, type, amount, description } = req.body;
    
    const transaction = new Transaction({
      userId,
      type,
      amount,
      description
    });
    
    await transaction.save();
    
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
