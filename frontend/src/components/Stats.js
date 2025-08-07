import React from 'react';

const Stats = () => {
  const stats = [
    { icon: 'fa-qrcode', value: '12,589', label: 'Products Verified' },
    { icon: 'fa-video', value: '8,742', label: 'Content Protected' },
    { icon: 'fa-coins', value: '2.4M π', label: 'Rewards Distributed' },
    { icon: 'fa-users', value: '56,321', label: 'Active Users' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className="bg-gray-800 bg-opacity-60 rounded-xl p-6 text-center border border-amber-500 border-opacity-15 transition-all hover:translate-y-[-5px] hover:shadow-lg"
        >
          <i className={`fas ${stat.icon} text-2xl text-amber-500 mb-3`}></i>
          <div className="text-3xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
            {stat.value}
          </div>
          <div className="text-gray-400 mt-1">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

export default Stats;
