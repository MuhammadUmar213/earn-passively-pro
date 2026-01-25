import React, { useState } from 'react';

interface WhyChooseProps {
  isDarkMode?: boolean;
}

const WhyChoose: React.FC<WhyChooseProps> = ({ isDarkMode }) => {
  const [showComingSoon, setShowComingSoon] = useState(false);

  const earningMethods = [
    {
      num: "01",
      title: "Task and Earn",
      icon: "🧠"
    },
    {
      num: "02",
      title: "Watch and Earn",
      icon: "📺"
    },
    {
      num: "03",
      title: "Play and Earn",
      icon: "🎮"
    },
    {
      num: "04",
      title: "Marketplace Earn",
      icon: "🏪"
    },
    {
      num: "05",
      title: "Mudarba",
      icon: "🏦"
    }
  ];

  return (
    <div className={`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16 lg:py-16 space-y-8 lg:space-y-12 ${isDarkMode ? 'text-white' : 'text-black'}`}>
      
      {/* Heading: Pink '5' with motion above the title */}
      <div className="text-center pt-10 pb-6 lg:pt-20 lg:pb-12 flex flex-col items-center">
        <div className="mb-2 lg:mb-4 animate-float">
          <span className="text-6xl lg:text-[120px] font-black leading-none one-dollar-gradient drop-shadow-[0_15px_30px_rgba(255,0,127,0.5)] select-none">
            5
          </span>
        </div>
        <h1 className="text-2xl lg:text-5xl font-black tracking-tighter uppercase drop-shadow-sm leading-none">
          Ways of Earning
        </h1>
        
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
          .animate-float {
            animation: float 4s ease-in-out infinite;
            will-change: transform;
          }
        `}</style>
      </div>

      {/* Ways Share Box: Horizontal Rectangular Boxes */}
      <div className="flex flex-col space-y-4 lg:space-y-6 pb-24">
        {earningMethods.map((item, idx) => (
          <div 
            onClick={() => setShowComingSoon(true)}
            key={idx} 
            className={`glass-card p-6 lg:p-8 rounded-[30px] lg:rounded-[40px] border group hover:border-[#FF007F]/30 transition-all flex items-center cursor-pointer shadow-sm relative overflow-hidden`}
          >
            <div className="flex items-center w-full relative z-10">
              {/* Numbering */}
              <span className="text-2xl lg:text-4xl font-black one-dollar-gradient opacity-30 w-12 lg:w-20">
                {item.num}
              </span>
              
              {/* Icon */}
              <div className="text-3xl lg:text-5xl mr-6 lg:mr-10 group-hover:scale-110 transition-transform duration-500">
                {item.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-lg lg:text-3xl font-black uppercase tracking-tight group-hover:one-dollar-gradient transition-all flex-grow">
                {item.title}
              </h3>

              {/* Arrow Indicator */}
              <div className="w-10 h-10 lg:w-14 lg:h-14 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-[#FF007F] group-hover:text-white transition-colors">
                <svg className="w-5 h-5 lg:w-7 lg:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dream Message Box (Coming Soon Modal) */}
      {showComingSoon && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
            onClick={() => setShowComingSoon(false)}
          />
          <div className={`relative w-full max-sm p-12 rounded-[60px] border ${isDarkMode ? 'bg-[#0D1117] border-white/10' : 'bg-white border-black/5'} shadow-2xl text-center transform animate-in zoom-in duration-300`}>
            <div className="mb-8 flex justify-center">
              <div className="w-20 h-20 bg-[#FF007F]/10 rounded-full flex items-center justify-center text-5xl animate-bounce">
                ✨
              </div>
            </div>
            <h2 className="text-4xl font-black uppercase tracking-tighter one-dollar-gradient mb-4">Coming Soon</h2>
            <p className="text-gray-500 text-lg font-bold leading-relaxed mb-8">
              This earning path is currently being initialized by our protocol.
            </p>
            <button 
              onClick={() => setShowComingSoon(false)}
              className="w-full py-4 btn-primary rounded-full font-black text-sm uppercase tracking-widest"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WhyChoose;