import React from 'react';

interface ComingSoonProps {
  isDarkMode?: boolean;
}

const ComingSoon: React.FC<ComingSoonProps> = ({ isDarkMode }) => {
  return (
    <div className={`min-h-[70vh] flex flex-col items-center justify-center py-20 px-6 ${isDarkMode ? 'text-white' : 'text-black'}`}>
      <div className="text-center space-y-8">
        <div className="inline-flex items-center space-x-3 px-6 py-2.5 rounded-full border border-[#FFA500]/20 bg-[#FFA500]/5 backdrop-blur-2xl">
          <span className="w-2 h-2 rounded-full bg-[#FFA500] animate-ping"></span>
          <span className="text-[10px] font-black tracking-[0.4em] text-[#FFA500] uppercase">System Integration in Progress</span>
        </div>
        <h1 className="text-6xl lg:text-[140px] font-black tracking-tighter leading-none uppercase one-dollar-gradient drop-shadow-xl">
          Coming Soon
        </h1>
        <p className="text-gray-400 text-xl lg:text-2xl font-bold max-w-2xl mx-auto leading-relaxed">
          Our specialized earning modules are being deployed to the protocol. Check back shortly to activate this stream.
        </p>
      </div>
    </div>
  );
};

export default ComingSoon;