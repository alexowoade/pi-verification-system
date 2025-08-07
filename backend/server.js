require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pi-verification')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Middleware
app.use(cors());
app.use(express.json());

// Test endpoint
app.get('/test', (req, res) => {
  res.send('🚀 Backend is working!');
});

// Simple in-memory database for demo
let productHistory = [
  { id: 1, type: "Product Verification", code: "P1-ABC2-3DEF", reward: 10, date: "Today at 10:30 AM" },
  { id: 2, type: "Product Verification", code: "P1-GHI4-5JKL", reward: 10, date: "Yesterday at 3:45 PM" },
  { id: 3, type: "Product Verification", code: "P1-MN6O-7PQR", reward: 10, date: "2 days ago" }
];

let contentHistory = [
  { id: 1, platform: "youtube", title: "How to Build a Blockchain App", reward: 25, date: "Today at 09:15 AM" },
  { id: 2, platform: "tiktok", title: "Pi Network Explained in 60s", reward: 15, date: "Yesterday at 02:30 PM" },
  { id: 3, platform: "instagram", title: "Blockchain Art Showcase", reward: 20, date: "2 days ago" }
];

let walletHistory = [
  { id: 1, type: "Sent Pi", description: "To: John Doe (GDH5...Y3Z4)", amount: -20, date: "Today at 09:15 AM" },
  { id: 2, type: "Received Pi", description: "From: Jane Smith (AB12...CD34)", amount: 15, date: "Yesterday at 02:30 PM" },
  { id: 3, type: "Verification Reward", description: "Product: P1-ABC2-3DEF", amount: 10, date: "Yesterday at 10:30 AM" },
  { id: 4, type: "Content Reward", description: "Video: How to Build a Blockchain App", amount: 25, date: "2 days ago" }
];

// Product Verification API
app.post('/api/products/verify', (req, res) => {
  const { productCode, userId } = req.body;
  
  // Add to history
  const newItem = {
    id: Date.now(),
    type: "Product Verification",
    code: productCode || `P1-QR${Math.floor(1000 + Math.random() * 9000)}`,
    reward: 10,
    date: new Date().toLocaleString()
  };
  
  productHistory = [newItem, ...productHistory];
  
  // Add to wallet history
  const walletItem = {
    id: Date.now(),
    type: "Verification Reward",
    description: `Product: ${productCode || newItem.code}`,
    amount: 10,
    date: new Date().toLocaleString()
  };
  
  walletHistory = [walletItem, ...walletHistory];
  
  res.json({
    success: true,
    message: "Product verified successfully!",
    reward: 10,
    productCode: productCode || newItem.code
  });
});

// Content Verification API
app.post('/api/content/verify', (req, res) => {
  const { platform, url, userId } = req.body;
  
  // Add to history
  const newItem = {
    id: Date.now(),
    platform,
    title: url.substring(0, 30) + '...',
    reward: 25,
    date: new Date().toLocaleString()
  };
  
  contentHistory = [newItem, ...contentHistory];
  
  // Add to wallet history
  const walletItem = {
    id: Date.now(),
    type: "Content Reward",
    description: `${platform.charAt(0).toUpperCase() + platform.slice(1)}: ${url.substring(0, 30)}...`,
    amount: 25,
    date: new Date().toLocaleString()
  };
  
  walletHistory = [walletItem, ...walletHistory];
  
  res.json({
    success: true,
    message: "Content ownership verified successfully!",
    reward: 25
  });
});

// Wallet API
app.post('/api/wallet/send', (req, res) => {
  const { recipient, amount, userId } = req.body;
  
  // Add transaction to history
  const newItem = {
    id: Date.now(),
    type: "Sent Pi",
    description: `To: ${recipient.substring(0, 6)}...${recipient.substring(recipient.length-4)}`,
    amount: -parseFloat(amount),
    date: new Date().toLocaleString()
  };
  
  walletHistory = [newItem, ...walletHistory];
  
  res.json({
    success: true,
    message: `Successfully sent ${amount} π to ${recipient}`
  });
});

// Get history endpoints
app.get('/api/products/history', (req, res) => {
  res.json(productHistory);
});

app.get('/api/content/history', (req, res) => {
  res.json(contentHistory);
});

app.get('/api/wallet/history', (req, res) => {
  res.json(walletHistory);
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🔗 Test URL: http://localhost:${PORT}/test`);
});
