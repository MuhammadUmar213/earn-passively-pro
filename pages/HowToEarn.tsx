import React from 'react';
import { EARNING_STREAMS } from '../constants';

interface HowToEarnProps {
  isDarkMode?: boolean;
}

const HowToEarn: React.FC<HowToEarnProps> = ({ isDarkMode }) => {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20 ${isDarkMode ? 'text-white' : 'text-black'}`}>
      <div className="text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#FF007F]/5 blur-[100px] rounded-full pointer-events-none"></div>
        <h1 className="text-3xl lg:text-5xl font-black mb-4 tracking-tighter uppercase leading-none">
          Earning <br/> <span className="one-dollar-gradient">Methodology</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-base lg:text-lg font-bold leading-relaxed px-4">
          A multi-tiered protocol designed for consistent micro-wealth generation. 
          Verified by blockchain nodes, accessible to everyone.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {EARNING_STREAMS.map((stream, idx) => (
          <div key={stream.id} className={`glass-card p-12 rounded-[50px] border relative overflow-hidden group hover:scale-[1.01] transition-transform duration-500`}>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#FF007F]/5 rounded-full blur-3xl group-hover:bg-[#FF007F]/10 transition-colors"></div>
            
            <div className="flex items-center space-x-6 mb-10">
              <div className="w-20 h-20 bg-black/5 rounded-[28px] flex items-center justify-center text-5xl group-hover:scale-110 transition-transform duration-700 border border-black/5 shadow-inner">
                {stream.icon}
              </div>
              <div>
                <span className="text-[#FF007F] font-black tracking-widest text-xs uppercase block mb-1">Channel {idx + 1}</span>
                <h3 className="text-3xl font-black tracking-tight">{stream.title}</h3>
              </div>
            </div>

            <p className="text-gray-400 text-base lg:text-lg mb-8 leading-relaxed font-bold">
              {stream.description} This channel operates on a high-frequency settlement cycle, ensuring that your institutional score increases with every successful validation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Immutable Wallet Credit",
                "Node Verified Rewards",
                "Instant Payout Trigger",
                "Zero-Fee Distribution"
              ].map((benefit, bIdx) => (
                <div key={bIdx} className="flex items-center space-x-3 text-sm font-black uppercase tracking-widest opacity-80">
                  <div className="w-5 h-5 rounded-full bg-[#FF007F]/10 flex items-center justify-center border border-[#FF007F]/20">
                    <svg className="w-3 h-3 text-[#FF007F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className={`glass-card p-16 rounded-[60px] text-center border-[#FF007F]/20 bg-gradient-to-br from-[#FF007F]/5 to-transparent relative overflow-hidden`}>
        <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl z-0"></div>
        <div className="relative z-10">
          <h2 className="text-3xl lg:text-4xl font-black uppercase tracking-tighter mb-6">Start Your Institutional Journey</h2>
          <p className="text-gray-500 mb-12 text-xl font-bold max-w-2xl mx-auto px-4">Activate your node today and join thousands of global citizens earning through the Earnify protocol.</p>
          <button className="px-16 py-7 btn-primary rounded-[28px] active:scale-95 text-xl uppercase tracking-widest font-black shadow-[0_20px_50px_rgba(255,0,127,0.3)]">
            Activate My Node
          </button>
        </div>
      </div>
    </div>
  );
};

export default HowToEarn;