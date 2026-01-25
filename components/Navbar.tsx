import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  onSignUpClick: () => void;
  onThemeToggle: () => void;
  isDarkMode: boolean;
  isAuthenticated?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ onSignUpClick, onThemeToggle, isDarkMode, isAuthenticated }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const location = useLocation();
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const triggerControls = () => {
    setShowControls(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setShowControls(false);
    }, 2500);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { 
      name: 'User Homepage', 
      path: isAuthenticated ? '/user-homepage' : '#',
      isLocked: !isAuthenticated 
    },
    { name: 'How to Earn', path: '/how-to-earn' },
    { name: 'How to Pay', path: '/how-to-pay' },
    { name: 'FAQ', path: '/faq' },
    { name: 'About', path: '/about' },
  ];

  const handleLinkClick = (e: React.MouseEvent, link: any) => {
    if (link.isLocked) {
      e.preventDefault();
      onSignUpClick(); // Trigger signup as requested when locked tab is clicked
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ease-in-out ${
        isScrolled 
          ? (isDarkMode ? 'bg-[#05070A]/80' : 'bg-white/80') + ' backdrop-blur-xl border-b border-black/5 py-3 shadow-md' 
          : 'bg-transparent py-5 lg:py-6'
      }`}
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between h-full relative">
        
        {/* Main 3-Column Layout */}
        <div className="flex items-center justify-between w-full gap-4 lg:gap-8 transition-all duration-500">
          
          {/* 1. Brand */}
          <Link to="/" className="flex-shrink-0 flex items-center group z-10">
            <span className={`text-base sm:text-lg lg:text-xl font-black tracking-tighter ${isDarkMode ? 'text-white' : 'text-black'} whitespace-nowrap transition-transform duration-300 group-hover:scale-[1.02]`}>
              Earn <span className="one-dollar-gradient logo-dollar transition-transform group-hover:rotate-12 group-hover:scale-125">$</span><span className="one-dollar-gradient ml-1"> Passively.</span>
            </span>
          </Link>

          {/* 2. Tabs (Center) */}
          <div className="hidden lg:flex items-center bg-transparent p-1 rounded-2xl gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`relative px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.25em] transition-all duration-500 rounded-xl flex items-center gap-2 group whitespace-nowrap ${
                    isActive 
                      ? (isDarkMode ? 'text-white bg-white/10' : 'text-black bg-black/5 shadow-sm')
                      : (isDarkMode ? 'text-gray-500 hover:text-white hover:bg-white/5' : 'text-gray-400 hover:text-black hover:bg-black/[0.03]')
                  } ${link.isLocked ? 'cursor-not-allowed opacity-60' : ''}`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {link.isLocked && (
                    <div className="p-1 rounded-md bg-[#FF007F]/10 border border-[#FF007F]/20">
                      <svg className="w-3 h-3 text-[#FF007F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                  )}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[#FF007F] rounded-full shadow-[0_0_8px_#FF007F]"></span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* 3. Controls (Right) */}
          <div className="flex items-center gap-3 sm:gap-5">
            <div 
              onClick={onThemeToggle}
              className={`relative w-[48px] h-[24px] sm:w-[52px] sm:h-[26px] rounded-full cursor-pointer transition-all duration-500 flex items-center p-1 border flex-shrink-0 ${
                isDarkMode ? 'bg-[#1A1D23] border-white/10' : 'bg-gray-200 border-black/10'
              } hover:scale-105 active:scale-95 shadow-inner`}
              title="Toggle Theme"
            >
              <div 
                className={`w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full shadow-lg transition-all duration-500 transform flex items-center justify-center bg-gradient-to-br from-[#FF007F] to-[#8B004B] ${
                  isDarkMode ? 'translate-x-[22px] sm:translate-x-[24px]' : 'translate-x-0'
                }`}
              >
                <span className="text-[8px] text-white font-black">$</span>
              </div>
            </div>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90 border ${
                isDarkMode 
                  ? 'text-white border-white/10 hover:bg-white/10' 
                  : 'text-black border-black/10 hover:bg-black/5'
              } relative z-[110]`}
              aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            >
              <div className="space-y-1.5 flex flex-col items-center">
                <span className={`block w-5 h-[2px] rounded-full transition-all duration-500 ${isDarkMode ? 'bg-white' : 'bg-black'} ${isMenuOpen ? 'rotate-45 translate-y-[8px]' : ''}`}></span>
                <span className={`block w-5 h-[2px] rounded-full transition-all duration-300 ${isDarkMode ? 'bg-white' : 'bg-black'} ${isMenuOpen ? 'opacity-0 scale-0' : ''}`}></span>
                <span className={`block w-5 h-[2px] rounded-full transition-all duration-500 ${isDarkMode ? 'bg-white' : 'bg-black'} ${isMenuOpen ? '-rotate-45 -translate-y-[8px]' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="fixed inset-0 z-[101] flex justify-end overflow-hidden">
            <div 
              className="absolute inset-0 bg-black/40 backdrop-blur-md animate-in fade-in duration-700"
              onClick={() => setIsMenuOpen(false)}
            />
            
            <div className={`relative w-[320px] sm:w-[450px] h-full shadow-2xl animate-in slide-in-from-right duration-500 flex flex-col border-l transition-colors ${
              isDarkMode ? 'bg-[#05070A] border-white/5' : 'bg-[#f9fafb] border-black/5'
            }`}>
              <div className="flex-1 overflow-y-auto px-10 sm:px-14 pt-32 pb-16 flex flex-col">
                <div className="space-y-6 sm:space-y-8 flex flex-col">
                  {navLinks.map((link, idx) => {
                    const isActive = location.pathname === link.path;
                    return (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={(e) => handleLinkClick(e, link)}
                        style={{ animationDelay: `${idx * 50}ms` }}
                        className={`group relative text-2xl sm:text-3xl font-black tracking-tighter uppercase transition-all duration-300 flex items-center gap-4 animate-in slide-in-from-right-12 ${
                          isActive 
                            ? 'one-dollar-gradient' 
                            : (isDarkMode ? 'text-white hover:text-[#FF007F]' : 'text-black hover:text-[#FF007F]')
                        } ${link.isLocked ? 'opacity-60 grayscale' : ''}`}
                      >
                        {isActive && (
                          <span className="absolute -left-8 w-2 h-2 rounded-full bg-[#FF007F] shadow-[0_0_15px_#FF007F]"></span>
                        )}
                        <span className="group-hover:translate-x-2 transition-transform duration-300 flex items-center gap-4">
                          {link.name}
                          {link.isLocked && (
                            <svg className="w-6 h-6 text-[#FF007F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                          )}
                        </span>
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-auto pt-16">
                  {!isAuthenticated && (
                    <div className={`p-8 rounded-[40px] ${isDarkMode ? 'bg-white/[0.03]' : 'bg-black/[0.03]'} border ${isDarkMode ? 'border-white/10' : 'border-black/10'} mb-10 group cursor-pointer hover:border-[#FF007F]/30 transition-all`}
                         onClick={() => { setIsMenuOpen(false); onSignUpClick(); }}>
                      <p className={`text-[10px] font-black uppercase tracking-[0.4em] mb-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        Protocol Access
                      </p>
                      <button className="w-full py-5 btn-primary rounded-3xl text-lg font-black shadow-xl group-hover:scale-[1.02] active:scale-95 transition-all">
                        Join Network
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;