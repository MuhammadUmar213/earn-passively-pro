import React from 'react';

interface PremiumCoinProps {
  size?: number;
  className?: string;
}

const PremiumCoin: React.FC<PremiumCoinProps> = ({ size = 40, className = "" }) => {
  return (
    <div 
      className={`relative inline-block ${className}`}
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0 bg-[#FF007F] rounded-full blur-[10px] opacity-20 animate-pulse"></div>
      <div 
        className="w-full h-full rounded-full bg-gradient-to-br from-[#FF007F] to-[#8B004B] border border-white/20 flex items-center justify-center shadow-xl relative overflow-hidden"
      >
        <span className="text-white font-black leading-none relative z-10" style={{ fontSize: size * 0.5 }}>$</span>
      </div>
    </div>
  );
};

export default PremiumCoin;