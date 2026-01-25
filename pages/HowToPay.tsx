import React from 'react';

interface HowToPayProps {
  isDarkMode?: boolean;
}

const HowToPay: React.FC<HowToPayProps> = ({ isDarkMode }) => {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24 ${isDarkMode ? 'text-white' : 'text-black'}`}>
      <div className="text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#FF007F]/5 blur-[100px] rounded-full pointer-events-none"></div>
        <h1 className="text-3xl lg:text-5xl font-black mb-4 tracking-tighter uppercase leading-none">
          Node <br/> <span className="one-dollar-gradient">Activation</span>
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto text-base lg:text-lg font-bold leading-relaxed px-4">
          A one-time $1 subscription unlocks your global dashboard and authorizes your participation in the protocol.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        {/* TRC-20 Method */}
        <div className={`glass-card p-12 lg:p-16 rounded-[60px] border shadow-xl relative group`}>
          <div className="w-24 h-24 bg-[#26A17B]/10 rounded-[36px] flex items-center justify-center mb-10 shadow-inner group-hover:scale-110 transition-transform duration-500">
            <svg className="w-12 h-12 text-[#26A17B]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM11 7h2v2h-2zm0 4h2v6h-2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-black tracking-tight mb-4 uppercase">TRC-20 USDT</h3>
          <p className="text-gray-400 mb-10 text-lg lg:text-xl leading-relaxed font-bold">
            The blockchain standard for stability. Send exactly 1.00 USDT via the Tron Network for instant, decentralized node activation.
          </p>
          <ul className="space-y-5 mb-12 text-sm font-black uppercase tracking-[0.2em] opacity-80">
            <li className="flex items-center space-x-4">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF007F] shadow-[0_0_8px_#FF007F]"></div>
              <span>Sub-Second Finality</span>
            </li>
            <li className="flex items-center space-x-4">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF007F] shadow-[0_0_8px_#FF007F]"></div>
              <span>Institutional Transparency</span>
            </li>
            <li className="flex items-center space-x-4">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF007F] shadow-[0_0_8px_#FF007F]"></div>
              <span>Immutable Reciept</span>
            </li>
          </ul>
          <button className="w-full py-6 bg-[#26A17B] text-white font-black rounded-3xl hover:brightness-110 transition-all shadow-[0_20px_40px_rgba(38,161,123,0.3)] text-xl uppercase tracking-widest">
            Authorize USDT
          </button>
        </div>

        {/* Stripe Method */}
        <div className={`glass-card p-12 lg:p-16 rounded-[60px] border shadow-xl relative group`}>
          <div className="w-24 h-24 bg-[#635BFF]/10 rounded-[36px] flex items-center justify-center mb-10 shadow-inner group-hover:scale-110 transition-transform duration-500">
            <svg className="w-12 h-12 text-[#635BFF]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-black tracking-tight mb-4 uppercase">Credit / Debit</h3>
          <p className="text-gray-400 mb-10 text-lg lg:text-xl leading-relaxed font-bold">
            Powered by Stripe. Standard financial onboarding for global citizens who prefer traditional card-based authentication.
          </p>
          <ul className="space-y-5 mb-12 text-sm font-black uppercase tracking-[0.2em] opacity-80">
            <li className="flex items-center space-x-4">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF007F] shadow-[0_0_8px_#FF007F]"></div>
              <span>PCI-DSS Compliant</span>
            </li>
            <li className="flex items-center space-x-4">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF007F] shadow-[0_0_8px_#FF007F]"></div>
              <span>Instant Card Auth</span>
            </li>
            <li className="flex items-center space-x-4">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF007F] shadow-[0_0_8px_#FF007F]"></div>
              <span>Global Support</span>
            </li>
          </ul>
          <button className="w-full py-6 bg-[#635BFF] text-white font-black rounded-3xl hover:brightness-110 transition-all shadow-[0_20px_40px_rgba(99,91,255,0.3)] text-xl uppercase tracking-widest">
            Authorize Card
          </button>
        </div>
      </div>

      {/* Trust & Verification Footer */}
      <div className={`glass-card p-12 rounded-[40px] border shadow-lg flex flex-wrap justify-center gap-x-16 gap-y-8 items-center`}>
        {[
          "SSL 256-Bit Encrypted",
          "Fraud Guard v2.1",
          "Audit Complete",
          "GDPR Compliant"
        ].map((tag, tIdx) => (
          <div key={tIdx} className="flex items-center space-x-3 group cursor-default">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF007F] group-hover:scale-150 transition-transform"></div>
            <span className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">{tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowToPay;