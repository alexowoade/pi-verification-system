import React, { useState, useEffect } from 'react';
import axios from 'axios';
import HistoryItem from './HistoryItem';

const ProductVerification = ({ userId, walletBalance, setWalletBalance }) => {
  const [verificationType, setVerificationType] = useState('qr');
  const [productCode, setProductCode] = useState('');
  const [result, setResult] = useState({ message: 'Scan or enter product code to verify authenticity', type: 'warning' });
  const [showReward, setShowReward] = useState(false);
  const [history, setHistory] = useState([]);

  const handleVerify = async () => {
    try {
      setResult({ message: "Verifying product...", type: "warning" });
      
      const response = await axios.post('/api/products/verify', { 
        productCode, 
        userId 
      });
      
      setResult({ 
        message: response.data.message, 
        type: "success" 
      });
      
      setShowReward(true);
      setWalletBalance(walletBalance + 10);
      
      // Refresh history
      const historyResponse = await axios.get('/api/products/history');
      setHistory(historyResponse.data);
      
      // Reset form after success
      setProductCode('');
      
      // Hide reward after 5 seconds
      setTimeout(() => setShowReward(false), 5000);
      
    } catch (error) {
      setResult({ 
        message: "Verification failed. Please try again.", 
        type: "error" 
      });
    }
  };

  useEffect(() => {
    // Load initial history
    const loadHistory = async () => {
      try {
        const response = await axios.get('/api/products/history');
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
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-amber-500">
          <i className="fas fa-qrcode"></i>
          Verify Product Authenticity
        </h2>
        
        <div className="flex gap-2 mb-6">
          <button 
            className={`flex-1 py-3 rounded-lg transition-all ${
              verificationType === 'qr' 
                ? 'bg-amber-500 text-white' 
                : 'bg-gray-700'
            }`}
            onClick={() => setVerificationType('qr')}
          >
            QR Code
          </button>
          <button 
            className={`flex-1 py-3 rounded-lg transition-all ${
              verificationType === 'manual' 
                ? 'bg-amber-500 text-white' 
                : 'bg-gray-700'
            }`}
            onClick={() => setVerificationType('manual')}
          >
            Manual Entry
          </button>
        </div>
        
        {verificationType === 'qr' ? (
          <div>
            <div className="max-w-md mx-auto mb-6">
              <div className="relative w-full h-80 bg-gray-700 rounded-xl border-2 border-dashed border-amber-500 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-gray-800 opacity-80 flex flex-col items-center justify-center gap-4">
                  <i className="fas fa-camera text-3xl text-amber-500"></i>
                  <p>Scan Product QR Code</p>
                  <button 
                    className="bg-amber-500 text-white py-3 px-6 rounded-lg flex items-center gap-2 mt-2"
                    onClick={() => {
                      // Simulate QR scanning
                      setTimeout(() => {
                        setProductCode(`P1-QR${Math.floor(1000 + Math.random() * 9000)}`);
                      }, 1000);
                    }}
                  >
                    <i className="fas fa-play"></i> Start Scanner
                  </button>
                </div>
                <div className="absolute w-48 h-48 border-2 border-amber-500 rounded-lg"></div>
              </div>
              <div className="mt-4 p-3 bg-gray-700 rounded-lg">
                {productCode ? (
                  <p><strong>Scanned Code:</strong> {productCode}</p>
                ) : (
                  <p>No QR code detected</p>
                )}
              </div>
            </div>
            
            <button 
              className="w-full bg-amber-500 text-white py-4 rounded-lg flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
              disabled={!productCode}
              onClick={handleVerify}
            >
              <i className="fas fa-check"></i> 
              {productCode ? `Verify ${productCode}` : 'Verify Product'}
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-4">
              <label className="block mb-2 text-gray-300">
                <i className="fas fa-barcode mr-2 text-amber-500"></i>
                Product Code
              </label>
              <input
                type="text"
                value={productCode}
                onChange={(e) => setProductCode(e.target.value)}
                placeholder="Enter product code"
                className="w-full p-4 bg-gray-700 rounded-lg border border-amber-500 border-opacity-30 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            
            <button 
              className="w-full bg-amber-500 text-white py-4 rounded-lg flex items-center justify-center gap-2 mt-2"
              onClick={handleVerify}
            >
              <i className="fas fa-check"></i> Verify Product
            </button>
          </div>
        )}
        
        <div className={`mt-6 p-5 rounded-lg text-center ${
          result.type === 'success' ? 'bg-green-900 bg-opacity-20 border border-green-500 text-green-400' :
          result.type === 'error' ? 'bg-red-900 bg-opacity-20 border border-red-500 text-red-400' :
          'bg-amber-900 bg-opacity-20 border border-amber-500 text-amber-400'
        }`}>
          {result.message}
        </div>
        
        {showReward && (
          <div className="mt-6 flex flex-col items-center justify-center gap-4 animate-bounce">
            <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center text-white text-2xl">
              <i className="fas fa-coins"></i>
            </div>
            <div className="text-4xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              +10 π
            </div>
            <p className="text-center">
              Your Pi reward has been added to your wallet
            </p>
          </div>
        )}
      </div>
      
      <div className="bg-gray-800 bg-opacity-60 rounded-xl p-6 border border-amber-500 border-opacity-15 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-amber-500">
          <i className="fas fa-history"></i>
          Recent Product Verifications
        </h2>
        
        <div className="max-h-96 overflow-y-auto pr-2">
          {history.map(item => (
            <HistoryItem 
              key={item.id}
              icon="fa-box"
              type={item.type}
              title={item.code}
              reward={item.reward}
              date={item.date}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductVerification;
