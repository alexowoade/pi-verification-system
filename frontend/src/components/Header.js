import React from 'react';

const Header = ({ walletBalance }) => {
  return (
    <header className="fixed top-0 left-0 w-full h-16 bg-gray-900 bg-opacity-95 backdrop-blur-md flex items-center px-5 z-50 shadow-md border-b border-amber-500 border-opacity-20">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white shadow-lg">
          <i className="fas fa-shield-alt"></i>
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
          Pi Verification System
        </h1>
      </div>
      
      <div className="ml-auto flex gap-3">
        <button className="bg-green-500 bg-opacity-20 text-green-400 py-2 px-4 rounded-full flex items-center gap-2 transition-all hover:bg-green-500 hover:text-white">
          <i className="fas fa-wallet"></i>
          <span>Wallet: {walletBalance} π</span>
        </button>
        <button className="bg-amber-500 bg-opacity-20 text-amber-400 py-2 px-4 rounded-full flex items-center gap-2 transition-all hover:bg-amber-500 hover:text-white">
          <i className="fas fa-download"></i>
          <span>Install</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
