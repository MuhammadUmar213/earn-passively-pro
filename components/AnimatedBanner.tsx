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
    <div className="relative w-full h-[40px] bg-black border-y border-[#FF007F]/10 flex items-center overflow-hidden z-[90]">
      {/* Moving Text Layer */}
      <div className="flex items-center whitespace-nowrap animate-scroll space-x-12 px-4">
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
          animation: scrollText 40s linear infinite;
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
  <div className="flex items-center space-x-3">
    <span className="w-1.5 h-1.5 rounded-full bg-[#FF007F] shadow-[0_0_8px_#FF007F]"></span>
    <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/90">
      {text}
    </span>
  </div>
);

export default AnimatedBanner;