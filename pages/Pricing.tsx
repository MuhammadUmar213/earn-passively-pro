import React from 'react';

interface PricingProps {
  isDarkMode?: boolean;
  onSubscribe: () => void;
}

const Pricing: React.FC<PricingProps> = ({ isDarkMode, onSubscribe }) => {
  const features = [
    { label: "Subscription Validity", basic: "1 Year", standard: "1 Year", pro: "1 Year" },
    { label: "MLM Activation", basic: "✔ Enabled", standard: "✔ Enabled", pro: "✔ Enabled" },
    { label: "Referral Eligibility", basic: "Normal", standard: "Boosted", pro: "Highest" },
    { label: "Referral Multiplier", basic: "1.0x", standard: "1.2x", pro: "1.5x" },
    { label: "Daily Tasks Access", basic: "Limited", standard: "Medium", pro: "Unlimited / Priority" },
    { label: "Task Type", basic: "Basic tasks", standard: "Advanced tasks", pro: "Premium tasks" },
    { label: "Task Payout Rate", basic: "Low", standard: "Medium", pro: "High" },
    { label: "Branding / Ads Access", basic: "Basic ads", standard: "Better ads", pro: "Premium brand ads" },
    { label: "Branding Earnings", basic: "Low", standard: "Medium", pro: "High" },
    { label: "CBS Pool Participation", basic: "✔ Low weight", standard: "✔ Medium weight", pro: "✔ Highest weight" },
    { label: "Weekly CBS Pool Share", basic: "✔", standard: "✔✔", pro: "✔✔✔" },
    { label: "Mudaraba Pool Access", basic: "✔ Basic", standard: "✔ Priority", pro: "✔ Priority + Boost" },
    { label: "Mudaraba Profit Weight", basic: "Low", standard: "Medium", pro: "High" },
    { label: "Royalty Pool Eligibility", basic: "❌ No", standard: "❌ No", pro: "✔ Yes" },
    { label: "Reward Pool Bonuses", basic: "❌ Limited", standard: "✔ Yes", pro: "✔ Priority" },
    { label: "Tier Upgrade Speed", basic: "Slow", standard: "Normal", pro: "Fast" },
    { label: "Withdrawal Priority", basic: "Normal", standard: "Better", pro: "Fast-track" },
    { label: "Support Level", basic: "Standard", standard: "Priority", pro: "VIP Support" },
    { label: "Best For", basic: "Trial / Entry users", standard: "Serious earners", pro: "Leaders & Top builders" },
  ];

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 space-y-16 ${isDarkMode ? 'text-white' : 'text-black'}`}>
      <div className="text-center space-y-6">
        <h1 className="text-3xl lg:text-5xl font-black tracking-tighter uppercase leading-none">
          Power Your <br/> <span className="one-dollar-gradient">Earning Potential</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-base lg:text-lg font-bold">
          Verified Access for Consistent Income
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        {/* Basic Tier */}
        <div className={`glass-card p-10 lg:p-12 rounded-[50px] border flex flex-col h-full hover:scale-[1.02] transition-all duration-500 shadow-xl`}>
          <div className="mb-10">
            <h3 className="text-2xl font-black uppercase tracking-widest text-gray-500 mb-2">Basic</h3>
            <div className="flex items-baseline">
              <span className="text-4xl lg:text-5xl font-black tracking-tighter">$1</span>
              <span className="text-gray-400 text-sm font-black uppercase tracking-widest ml-2">/ Year</span>
            </div>
          </div>
          
          <div className="flex-grow space-y-6 mb-12">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col space-y-1 border-b border-black/5 pb-2">
                <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">{f.label}</span>
                <span className="text-xs font-black uppercase tracking-widest">{f.basic}</span>
              </div>
            ))}
          </div>

          <button onClick={onSubscribe} className="w-full py-6 rounded-3xl border border-black/10 font-black uppercase tracking-widest text-sm hover:bg-black/5 transition-all">
            Activate Basic
          </button>
        </div>

        {/* Standard Tier */}
        <div className={`glass-card p-10 lg:p-12 rounded-[50px] border-2 border-[#FF007F]/30 bg-gradient-to-br from-[#FF007F]/5 to-transparent flex flex-col h-full hover:scale-[1.02] transition-all duration-500 shadow-2xl relative overflow-hidden`}>
          <div className="absolute top-0 right-0 px-6 py-2 bg-[#FF007F] text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-bl-3xl">Popular</div>
          <div className="mb-10">
            <h3 className="text-2xl font-black uppercase tracking-widest text-[#FF007F] mb-2">Standard</h3>
            <div className="flex items-baseline">
              <span className="text-4xl lg:text-5xl font-black tracking-tighter">$10</span>
              <span className="text-gray-400 text-sm font-black uppercase tracking-widest ml-2">/ Year</span>
            </div>
          </div>
          
          <div className="flex-grow space-y-6 mb-12">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col space-y-1 border-b border-[#FF007F]/10 pb-2">
                <span className="text-[9px] font-black uppercase tracking-widest text-[#FF007F]/60">{f.label}</span>
                <span className="text-xs font-black uppercase tracking-widest">{f.standard}</span>
              </div>
            ))}
          </div>

          <button onClick={onSubscribe} className="w-full py-6 btn-primary rounded-3xl font-black uppercase tracking-widest text-sm shadow-xl active:scale-95 transition-all">
            Activate Standard
          </button>
        </div>

        {/* Pro Tier */}
        <div className={`glass-card p-10 lg:p-12 rounded-[50px] border flex flex-col h-full hover:scale-[1.02] transition-all duration-500 shadow-xl`}>
          <div className="mb-10">
            <h3 className="text-2xl font-black uppercase tracking-widest text-gray-500 mb-2">Pro</h3>
            <div className="flex items-baseline">
              <span className="text-4xl lg:text-5xl font-black tracking-tighter">$25</span>
              <span className="text-gray-400 text-sm font-black uppercase tracking-widest ml-2">/ Year</span>
            </div>
          </div>
          
          <div className="flex-grow space-y-6 mb-12">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col space-y-1 border-b border-black/5 pb-2">
                <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">{f.label}</span>
                <span className="text-xs font-black uppercase tracking-widest text-[#FF007F]">{f.pro}</span>
              </div>
            ))}
          </div>

          <button onClick={onSubscribe} className="w-full py-6 rounded-3xl border border-black/10 font-black uppercase tracking-widest text-sm hover:bg-black/5 transition-all">
            Activate Pro
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;