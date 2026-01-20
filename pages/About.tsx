import React from 'react';

interface AboutProps {
  isDarkMode?: boolean;
}

const About: React.FC<AboutProps> = ({ isDarkMode }) => {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-16 lg:space-y-24 relative overflow-hidden ${isDarkMode ? 'text-white' : 'text-black'}`}>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        <div className="order-2 lg:order-1">
          <h1 className="text-4xl lg:text-7xl font-black leading-tight mb-8 lg:mb-8">
            Empowering the <span className="one-dollar-gradient">Next Billion</span> Earners
          </h1>
          <p className="text-gray-400 text-xl lg:text-xl leading-relaxed mb-10 lg:mb-10 px-1 font-medium">
            Founded in 2023, 1$Earning was born out of a desire to democratize access to 
            financial growth. We believe that everyone should have a path to prosperity, 
            starting with the smallest possible barrier to entry.
          </p>
          <div className="flex flex-wrap gap-10 lg:gap-12">
            <div className="group">
              <div className="text-3xl lg:text-3xl font-black group-hover:text-[#FFEA00] transition-colors">42K+</div>
              <div className="text-xs font-black text-gray-500 uppercase tracking-widest mt-1">Active Users</div>
            </div>
            <div className="group">
              <div className="text-3xl lg:text-3xl font-black group-hover:text-[#FFEA00] transition-colors">120+</div>
              <div className="text-xs font-black text-gray-500 uppercase tracking-widest mt-1">Countries</div>
            </div>
            <div className="group">
              <div className="text-3xl lg:text-3xl font-black group-hover:text-[#FFEA00] transition-colors">$2.5M</div>
              <div className="text-xs font-black text-gray-500 uppercase tracking-widest mt-1">Rewards Paid</div>
            </div>
          </div>
        </div>
        <div className="relative order-1 lg:order-2 px-4 lg:px-0">
          <div className={`aspect-square glass rounded-[40px] lg:rounded-[60px] ${isDarkMode ? 'border-white/5' : 'border-black/5'} overflow-hidden relative group shadow-2xl`}>
            <img 
              src="https://picsum.photos/800/800?grayscale" 
              alt="Blockchain office" 
              className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8 lg:p-10 z-20">
              <div className="text-white">
                <p className="text-xl lg:text-xl font-bold italic mb-4 lg:mb-2">"Ethical earning isn't just a mission, it's our architecture."</p>
                <p className="one-dollar-gradient font-black uppercase tracking-widest text-xs lg:text-xs">The 1$Earning Foundation</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-8 relative z-10">
        {[
          { 
            title: 'Our Vision', 
            desc: 'To become the global standard for ethical, blockchain-based micro-earning platforms.',
            icon: '🌍'
          },
          { 
            title: 'Our Mission', 
            desc: 'Removing barriers to financial entry through innovative technology and fair profit-sharing.',
            icon: '🚀'
          },
          { 
            title: 'Our Values', 
            desc: 'Transparency, Security, and Scalability are built into every smart contract we deploy.',
            icon: '💎'
          }
        ].map((item, i) => (
          <div key={i} className={`glass p-10 lg:p-10 rounded-[40px] ${isDarkMode ? 'border-white/5' : 'border-black/5'} hover:border-[#FFEA00]/20 transition-all group shadow-lg`}>
            <div className="text-4xl lg:text-4xl mb-6 lg:mb-6 group-hover:scale-110 transition-transform duration-500">{item.icon}</div>
            <h3 className="text-2xl lg:text-2xl font-bold mb-4 lg:mb-4">{item.title}</h3>
            <p className="text-lg lg:text-base text-gray-400 leading-relaxed font-medium">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="text-center space-y-8 lg:space-y-8 max-w-3xl mx-auto relative z-10 pt-10">
        <h2 className="text-3xl lg:text-3xl font-bold uppercase tracking-tighter">Institutional Trust</h2>
        <p className="text-gray-400 text-lg lg:text-base px-6 lg:px-2 font-medium">
          We collaborate with blockchain security firms and ethical finance advisors to ensure 
          that our platform remains robust and aligned with our core mission of global empowerment.
        </p>
        <div className="flex flex-wrap justify-center gap-10 lg:gap-12 grayscale opacity-40 hover:grayscale-0 transition-all duration-700">
           <span className="text-lg lg:text-lg font-black tracking-widest text-[#FFEA00]">BLOCKGUARD</span>
           <span className="text-lg lg:text-lg font-black tracking-widest text-[#FFEA00]">FINTECH COUNCIL</span>
           <span className="text-lg lg:text-lg font-black tracking-widest text-[#FFEA00]">TRUSTLEDGER</span>
        </div>
      </div>
    </div>
  );
};

export default About;