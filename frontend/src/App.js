import React, { useState } from 'react'; // Removed useEffect import
import Header from './components/Header';
import Stats from './components/Stats';
import ProductVerification from './components/ProductVerification';
import ContentVerification from './components/ContentVerification';
import Wallet from './components/Wallet';

function App() {
  const [activeTab, setActiveTab] = useState('product');
  const [userId] = useState('user123');
  const [walletBalance, setWalletBalance] = useState(115);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100">
      <Header walletBalance={walletBalance} />
      
      <div className="container mx-auto px-4 py-20">
        <Stats />
        
        <div className="bg-gray-800 bg-opacity-70 rounded-xl p-1 mb-6 flex">
          <button 
            className={`flex-1 py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all ${
              activeTab === 'product' 
                ? 'bg-amber-500 text-white shadow-lg' 
                : 'bg-transparent'
            }`}
            onClick={() => setActiveTab('product')}
          >
            <i className="fas fa-qrcode"></i>
            Product Verification
          </button>
          <button 
            className={`flex-1 py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all ${
              activeTab === 'content' 
                ? 'bg-amber-500 text-white shadow-lg' 
                : 'bg-transparent'
            }`}
            onClick={() => setActiveTab('content')}
          >
            <i className="fas fa-video"></i>
            Digital Content
          </button>
          <button 
            className={`flex-1 py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all ${
              activeTab === 'wallet' 
                ? 'bg-amber-500 text-white shadow-lg' 
                : 'bg-transparent'
            }`}
            onClick={() => setActiveTab('wallet')}
          >
            <i className="fas fa-wallet"></i>
            Pi Wallet
          </button>
        </div>
        
        {activeTab === 'product' && (
          <ProductVerification 
            userId={userId} 
            walletBalance={walletBalance}
            setWalletBalance={setWalletBalance}
          />
        )}
        {activeTab === 'content' && (
          <ContentVerification 
            userId={userId} 
            walletBalance={walletBalance}
            setWalletBalance={setWalletBalance}
          />
        )}
        {activeTab === 'wallet' && (
          <Wallet 
            userId={userId} 
            walletBalance={walletBalance} 
            setWalletBalance={setWalletBalance} 
          />
        )}
      </div>
      
      <footer className="py-5 text-center text-gray-500 border-t border-gray-800">
        Pi Verification System &copy; {new Date().getFullYear()} | Secure your products and content on the blockchain
      </footer>
    </div>
  );
}

export default App;
