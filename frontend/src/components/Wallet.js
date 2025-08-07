import React, { useState, useEffect } from 'react';
import HistoryItem from './HistoryItem';
import axios from 'axios';

const Wallet = ({ userId, walletBalance, setWalletBalance }) => {
  const [activeAction, setActiveAction] = useState(null);
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [history, setHistory] = useState([]);

  const handleSend = async () => {
    try {
      if (!recipient) {
        alert('Please enter a recipient address');
        return;
      }
      
      if (!amount || amount <= 0) {
        alert('Please enter a valid amount');
        return;
      }
      
      if (amount > walletBalance) {
        alert('Insufficient balance');
        return;
      }
      
      const response = await axios.post('/api/wallet/send', {
        recipient,
        amount,
        userId
      });
      
      alert(response.data.message);
      
      // Update wallet balance
      setWalletBalance(prev => prev - parseFloat(amount));
      
      // Refresh history
      const historyResponse = await axios.get('/api/wallet/history');
      setHistory(historyResponse.data);
      
      // Reset form
      setRecipient('');
      setAmount('');
      setActiveAction(null);
      
    } catch (error) {
      alert('Transaction failed: ' + error.message);
    }
  };

  useEffect(() => {
    // Load initial history
    const loadHistory = async () => {
      try {
        const response = await axios.get('/api/wallet/history');
        setHistory(response.data);
      } catch (error) {
        console.error('Failed to load history:', error);
      }
    };
    
    loadHistory();
  }, []);

  return (
    <div>
      <div className="bg-gray-800 bg-opacity-60 rounded-xl p-6 mb-6 border border-amber-500 border-opacity-15 shadow-lg">
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto">
            <i className="fas fa-coins"></i>
          </div>
          <div className="text-5xl font-bold my-5 bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
            {walletBalance} π
          </div>
          <p className="text-gray-400">Available Balance</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 my-6">
          <button 
            className="bg-amber-500 text-white py-4 rounded-lg flex items-center justify-center gap-2 transition-all hover:bg-amber-600"
            onClick={() => setActiveAction('send')}
          >
            <i className="fas fa-paper-plane"></i> Send Pi
          </button>
          <button 
            className="bg-green-500 text-white py-4 rounded-lg flex items-center justify-center gap-2 transition-all hover:bg-green-600"
            onClick={() => setActiveAction('receive')}
          >
            <i className="fas fa-qrcode"></i> Receive Pi
          </button>
        </div>
        
        {activeAction === 'send' && (
          <div className="mt-6">
            <div className="mb-4">
              <label className="block mb-2 text-gray-300">
                <i className="fas fa-user mr-2 text-amber-500"></i>
                Recipient Address
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Enter Pi wallet address"
                className="w-full p-4 bg-gray-700 rounded-lg border border-amber-500 border-opacity-30 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            
            <div className="mb-4">
              <label className="block mb-2 text-gray-300">
                <i className="fas fa-coins mr-2 text-amber-500"></i>
                Amount (π)
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount to send"
                className="w-full p-4 bg-gray-700 rounded-lg border border-amber-500 border-opacity-30 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            
            <button 
              className="w-full bg-amber-500 text-white py-4 rounded-lg flex items-center justify-center gap-2"
              onClick={handleSend}
            >
              <i className="fas fa-paper-plane"></i> Send Payment
            </button>
          </div>
        )}
        
        {activeAction === 'receive' && (
          <div className="mt-6 text-center">
            <div className="w-40 h-40 bg-white rounded-xl flex items-center justify-center mx-auto p-3">
              <i className="fas fa-qrcode text-6xl text-black"></i>
            </div>
            <div className="mt-4 p-4 bg-gray-700 rounded-lg font-mono break-all">
              GDH5Y7J8K9L0M1N2O3P4Q5R6S7T8U9V0W1X2Y3Z4
            </div>
            <p className="mt-4 text-gray-400">
              Share this address to receive Pi payments
            </p>
          </div>
        )}
      </div>
      
      <div className="bg-gray-800 bg-opacity-60 rounded-xl p-6 border border-amber-500 border-opacity-15 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-amber-500">
          <i className="fas fa-exchange-alt"></i>
          Recent Transactions
        </h2>
        
        <div className="max-h-96 overflow-y-auto pr-2">
          {history.map(item => (
            <HistoryItem 
              key={item.id}
              icon={
                item.type === "Sent Pi" ? "fa-arrow-up" : 
                item.type === "Received Pi" ? "fa-arrow-down" : 
                item.type.includes("Reward") ? "fa-coins" : 
                "fa-exchange-alt"
              }
              type={item.type}
              title={item.description}
              reward={item.amount}
              date={item.date}
              iconColor={
                item.amount < 0 ? "#ef4444" : 
                item.type.includes("Reward") ? "#f59e0b" : 
                "#10b981"
              }
              isNegative={item.amount < 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wallet;
