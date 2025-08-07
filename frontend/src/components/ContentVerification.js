import React, { useState, useEffect } from 'react';
import HistoryItem from './HistoryItem';
import axios from 'axios';

const ContentVerification = ({ userId, walletBalance, setWalletBalance }) => {
  const [platform, setPlatform] = useState('youtube');
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState({ text: 'Enter content URL to begin verification', color: 'gray' });
  const [result, setResult] = useState({ message: 'Verification not started', type: 'warning' });
  const [showReward, setShowReward] = useState(false);
  const [history, setHistory] = useState([]);
  const [steps, setSteps] = useState([true, false, false, false]);

  const platforms = [
    { id: 'youtube', name: 'YouTube', icon: 'fab fa-youtube', color: '#FF0000' },
    { id: 'vimeo', name: 'Vimeo', icon: 'fab fa-vimeo-v', color: '#1AB7EA' },
    { id: 'instagram', name: 'Instagram', icon: 'fab fa-instagram', color: '#E1306C' },
    { id: 'tiktok', name: 'TikTok', icon: 'fab fa-tiktok', color: '#69C9D0' }
  ];

  const handleUrlChange = (e) => {
    const value = e.target.value;
    setUrl(value);
    
    if (!value) {
      setStatus({ text: 'Enter content URL to begin verification', color: 'gray' });
      return;
    }
    
    // Simple URL validation
    try {
      new URL(value);
      setStatus({ text: 'Loading preview...', color: 'amber' });
      
      // Simulate loading
      setTimeout(() => {
        if (platform === 'youtube' || platform === 'vimeo') {
          setStatus({ text: 'Preview loaded. Ready for verification', color: 'gray' });
          setSteps([true, true, false, false]);
        } else {
          setStatus({ text: 'Unsupported URL for selected platform', color: 'red' });
        }
      }, 1500);
    } catch {
      setStatus({ text: 'Invalid URL format', color: 'red' });
    }
  };

  const handleVerify = async () => {
    try {
      setResult({ message: "Verifying content ownership...", type: "warning" });
      setStatus({ text: "Verifying ownership on blockchain...", color: "amber" });
      
      const response = await axios.post('/api/content/verify', { 
        platform, 
        url, 
        userId 
      });
      
      setResult({ 
        message: response.data.message, 
        type: "success" 
      });
      setStatus({ text: "Ownership verified!", color: "green" });
      setShowReward(true);
      setSteps([true, true, true, true]);
      setWalletBalance(walletBalance + 25);
      
      // Refresh history
      const historyResponse = await axios.get('/api/content/history');
      setHistory(historyResponse.data);
      
      // Hide reward after 5 seconds
      setTimeout(() => setShowReward(false), 5000);
      
    } catch (error) {
      setResult({ 
        message: "Verification failed. Please try again.", 
        type: "error" 
      });
      setStatus({ text: "Ownership not verified", color: "red" });
    }
  };

  useEffect(() => {
    // Load initial history
    const loadHistory = async () => {
      try {
        const response = await axios.get('/api/content/history');
        setHistory(response.data);
      } catch (error) {
        console.error('Failed to load history:', error);
      }
    };
    
    loadHistory();
  }, []);

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center relative mb-10">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-amber-500 bg-opacity-30 -translate-y-1/2 z-0"></div>
          {steps.map((completed, index) => (
            <div key={index} className="flex flex-col items-center relative z-10 w-1/4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                completed 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gray-700 border-2 border-amber-500 text-amber-500'
              }`}>
                {index + 1}
              </div>
              <div className={`text-xs ${completed ? 'text-white' : 'text-gray-400'}`}>
                {index === 0 && 'Select Platform'}
                {index === 1 && 'Enter URL'}
                {index === 2 && 'Verify'}
                {index === 3 && 'Complete'}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-gray-800 bg-opacity-60 rounded-xl p-6 mb-6 border border-amber-500 border-opacity-15 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-amber-500">
          <i className="fas fa-video"></i>
          Digital Content Verification
        </h2>
        
        <p className="text-gray-400 mb-6">
          Protect your original content by verifying ownership on popular platforms.
        </p>
        
        <div className="mb-6">
          <label className="block mb-2 text-gray-300">
            <i className="fas fa-globe mr-2 text-amber-500"></i>
            Select Platform
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {platforms.map(p => (
              <button
                key={p.id}
                className={`py-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-all ${
                  platform === p.id 
                    ? 'bg-amber-500 text-white' 
                    : 'bg-gray-700'
                }`}
                onClick={() => setPlatform(p.id)}
                style={{ borderColor: p.color }}
              >
                <i className={`${p.icon} text-xl`} style={{ color: platform === p.id ? 'white' : p.color }}></i>
                <span>{p.name}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="mb-6">
          <label className="block mb-2 text-gray-300">
            <i className="fas fa-link mr-2 text-amber-500"></i>
            Content URL
          </label>
          <input
            type="url"
            value={url}
            onChange={handleUrlChange}
            placeholder="Enter the full URL of your content"
            className="w-full p-4 bg-gray-700 rounded-lg border border-amber-500 border-opacity-30 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
        
        <div className="mb-6">
          <label className="block mb-2 text-gray-300">
            <i className="fas fa-eye mr-2 text-amber-500"></i>
            Content Preview
          </label>
          <div className="relative w-full pt-[56.25%] bg-gray-700 rounded-xl overflow-hidden">
            {url ? (
              <iframe
                src={
                  platform === 'youtube' 
                    ? `https://www.youtube.com/embed/dQw4w9WgXcQ` 
                    : platform === 'vimeo'
                      ? `https://player.vimeo.com/video/76979871`
                      : ''
                }
                className="absolute top-0 left-0 w-full h-full"
                frameBorder="0"
                allowFullScreen
                title="Content preview"
              ></iframe>
            ) : (
              <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center gap-3 text-amber-500">
                <i className="fas fa-video text-3xl"></i>
                <p>Enter a valid content URL to preview</p>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-3 bg-gray-700 rounded-lg mb-6">
          <div className={`w-3 h-3 rounded-full ${
            status.color === 'green' ? 'bg-green-500' :
            status.color === 'red' ? 'bg-red-500' :
            status.color === 'amber' ? 'bg-amber-500 animate-pulse' : 'bg-gray-500'
          }`}></div>
          <span>{status.text}</span>
        </div>
        
        <button 
          className="w-full bg-amber-500 text-white py-4 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50"
          disabled={!url || status.color === 'red'}
          onClick={handleVerify}
        >
          <i className="fas fa-check-circle"></i> Verify Content Ownership
        </button>
        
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
              +25 π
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
          Recent Content Verifications
        </h2>
        
        <div className="max-h-96 overflow-y-auto pr-2">
          {history.map(item => {
            const platformData = platforms.find(p => p.id === item.platform);
            return (
              <HistoryItem 
                key={item.id}
                icon={platformData?.icon || 'fa-video'}
                type={`${platformData?.name || 'Platform'} Content`}
                title={item.title}
                reward={item.reward}
                date={item.date}
                iconColor={platformData?.color}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ContentVerification;
