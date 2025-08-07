import React from 'react';

const HistoryItem = ({ icon, type, title, reward, date, iconColor, isNegative }) => {
  return (
    <div className="flex items-start gap-4 p-4 bg-gray-700 bg-opacity-50 rounded-lg mb-3 transition-all hover:bg-gray-700 hover:translate-x-1">
      <div 
        className="text-xl mt-1" 
        style={{ color: iconColor || '#f59e0b' }}
      >
        <i className={icon}></i>
      </div>
      
      <div className="flex-1">
        <div className="font-semibold">{type}</div>
        <div className="text-sm">{title}</div>
        <div className={`mt-2 inline-block px-3 py-1 rounded-full text-xs ${
          isNegative 
            ? 'bg-red-500 bg-opacity-20 text-red-400' 
            : 'bg-amber-500 bg-opacity-20 text-amber-400'
        }`}>
          {reward > 0 ? '+' : ''}{reward} π
        </div>
      </div>
      
      <div className="text-xs text-gray-400 whitespace-nowrap">{date}</div>
    </div>
  );
};

export default HistoryItem;
