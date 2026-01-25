import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface HomeProps {
  onSignUpClick: () => void;
  isDarkMode?: boolean;
}

const DropletAnimation: React.FC = () => {
  const [droplets, setDroplets] = useState<{ id: number; left: string; delay: string; duration: string; size: string }[]>([]);

  useEffect(() => {
    const newDroplets = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 4 + 4}s`,
      size: `${Math.random() * 8 + 6}px`
    }));
    setDroplets(newDroplets);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 rounded-[inherit]">
      {droplets.map((d) => (
        <div
          key={d.id}
          className="absolute rounded-full opacity-0"
          style={{
            left: d.left,
            top: '-20px',
            width: d.size,
            height: d.size,
            background: 'radial-gradient(circle at 35% 35%, rgba(255, 0, 127, 0.4) 0%, rgba(255, 255, 255, 0.1) 100%)',
            border: '0.5px solid rgba(255, 255, 255, 0.5)',
            boxShadow: '0 4px 12px rgba(255, 0, 127, 0.2)',
            animation: `droplet-fall ${d.duration} linear infinite`,
            animationDelay: d.delay,
          }}
        />
      ))}
      <style>{`
        @keyframes droplet-fall {
          0% { transform: translateY(0) scale(0.8); opacity: 0; }
          15% { opacity: 0.6; }
          75% { opacity: 0.4; transform: translateY(340px) scale(1); }
          95% { opacity: 0; transform: translateY(380px) scale(1.1); }
          100% { transform: translateY(400px) scale(1.2); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

const Home: React.FC<HomeProps> = ({ onSignUpClick, isDarkMode }) => {
  const [isLegacyVisible, setIsLegacyVisible] = useState(false);
  const legacyBoxRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsLegacyVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (legacyBoxRef.current) {
      observer.observe(legacyBoxRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`space-y-12 lg:space-y-24 pb-20`}>
      
      {/* Hero Section */}
      <section className={`relative px-6 pt-10 pb-32 min-h-[85vh] flex flex-col items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 z-0">
          <div className={`absolute inset-0 ${isDarkMode ? 'bg-[#05070A]/80' : 'bg-transparent'} z-10`}></div>
          <div className={`absolute inset-0 bg-gradient-to-b ${isDarkMode ? 'from-[#05070A] via-transparent to-[#05070A]' : 'from-transparent via-transparent to-transparent'} z-10`}></div>
        </div>

        <div className="max-w-5xl w-full mx-auto relative z-30 flex flex-col items-center text-center space-y-8">
          
          <div className="reveal space-y-4 lg:space-y-8">
            <h1 className={`hero-title ${isDarkMode ? 'text-white' : 'text-black'} font-black text-4xl lg:text-7xl tracking-tighter leading-[0.85]`}>
              Earn <span className="one-dollar-gradient logo-dollar">$</span><span className="one-dollar-gradient ml-2 lg:ml-4"> Passively.</span>
            </h1>
            <div className={`hero-subtitle ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} font-bold text-base lg:text-xl max-w-3xl mx-auto tracking-tight px-4 leading-relaxed`}>
              <span className="one-dollar-gradient">Play, Watch, Complete — Every</span> Action Pays when you
            </div>
          </div>
          
          <div className="reveal flex flex-col items-center justify-center gap-6 w-full px-6 pt-8">
            <button 
              onClick={() => navigate('/pricing')}
              className="w-full sm:w-[320px] h-[56px] sm:h-[72px] btn-primary rounded-[20px] text-sm sm:text-base font-black active:scale-95 shadow-[0_20px_40px_-10px_rgba(255,0,127,0.4)] whitespace-nowrap flex items-center justify-center"
            >
              Subscribe $1
            </button>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full">
              <button 
                onClick={() => navigate('/pricing')}
                className="w-full sm:w-[320px] h-[56px] sm:h-[72px] btn-primary rounded-[20px] text-sm sm:text-base font-black active:scale-95 shadow-[0_20px_40px_-10px_rgba(255,0,127,0.4)] whitespace-nowrap flex items-center justify-center"
              >
                Start Earning Now
              </button>
              <Link 
                to="/why-choose"
                className={`w-full sm:w-[320px] h-[56px] sm:h-[72px] glass-card ${isDarkMode ? 'text-white' : 'text-black'} font-black text-[10px] sm:text-xs tracking-tight rounded-[20px] ${isDarkMode ? 'border-white/5' : 'border-black/10'} hover:bg-black/5 transition-all text-center flex items-center justify-center whitespace-nowrap overflow-hidden px-4`}
              >
                Why people choose Earn $ Passively.
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Conversion Block - With Droplet Animation */}
      <section className="max-w-5xl mx-auto px-6 relative z-30 pb-16">
        <div 
          ref={legacyBoxRef}
          className={`reveal glass-card p-8 lg:p-14 max-w-4xl mx-auto rounded-[30px] lg:rounded-[45px] ${isDarkMode ? 'border-white/5' : 'border-black/5'} text-center flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br ${isDarkMode ? 'from-[#0D1117] to-[#05070A]' : 'from-white/40 to-gray-50/40'}`}
        >
          {isLegacyVisible && <DropletAnimation />}

          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF007F]/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10 flex flex-col items-center justify-center">
            <h2 className={`text-3xl lg:text-5xl font-black ${isDarkMode ? 'text-white' : 'text-black'} mb-6 tracking-tighter leading-none uppercase`}>
              Start Your <br/><span className="one-dollar-gradient">Legacy</span>
            </h2>
            <p className="text-gray-500 text-base lg:text-lg mb-8 font-medium max-w-2xl mx-auto leading-relaxed px-4">
              The barrier to institutional wealth is gone. <span onClick={() => navigate('/pricing')} className="cursor-pointer font-black border-b-2 border-[#FF007F] hover:text-[#FF007F] transition-colors">Subscribe</span> to Earn $ Passively. today for <span className={`${isDarkMode ? 'text-white' : 'text-black'}`}>$1</span> and activate your global dashboard instantly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={() => navigate('/pricing')}
                className="w-full sm:w-[240px] h-[60px] btn-primary rounded-[20px] text-base font-black shadow-[0_15px_40px_-10px_rgba(255,0,127,0.5)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
              >
                Get Started
              </button>
              <button className={`w-full sm:w-[240px] h-[60px] glass-card ${isDarkMode ? 'text-white' : 'text-black'} text-sm font-black rounded-[20px] ${isDarkMode ? 'border-white/5' : 'border-black/10'} hover:bg-black/5 transition-all flex items-center justify-center`}>
                View Full Roadmap
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;