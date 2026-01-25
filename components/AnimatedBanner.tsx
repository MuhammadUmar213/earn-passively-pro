import React from 'react';

const AnimatedBanner: React.FC = () => {
  const items = [
    "Boost Your Earnings",
    "Secure • Verified • Reliable",
    "Institutional-Grade. Verified.",
    "Smart Access to Earnings",
    "Power Your Earning Potential"
  ];

  return (
    <div className="relative w-full h-[44px] bg-gradient-to-r from-black via-[#05070A] to-black border-y border-white/5 flex items-center overflow-hidden z-[90] shadow-2xl">
      {/* Glossy overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none"></div>
      
      {/* Moving Text Layer */}
      <div className="flex items-center whitespace-nowrap animate-scroll space-x-16 px-4">
        {items.map((text, index) => (
          <BannerItem key={`banner-1-${index}`} text={text} />
        ))}
        {/* Duplicates for seamless loop */}
        {items.map((text, index) => (
          <BannerItem key={`banner-2-${index}`} text={text} />
        ))}
      </div>

      <style>{`
        .animate-scroll {
          animation: scrollText 50s linear infinite;
        }
        @keyframes scrollText {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

const BannerItem: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-center space-x-4 group cursor-default">
    <span className="w-1.5 h-1.5 rounded-full bg-[#FF007F] shadow-[0_0_10px_#FF007F] group-hover:scale-125 transition-transform duration-300"></span>
    <span className="text-[10px] font-black uppercase tracking-[0.45em] text-white/80 group-hover:text-white transition-colors duration-300">
      {text}
    </span>
  </div>
);

export default AnimatedBanner;