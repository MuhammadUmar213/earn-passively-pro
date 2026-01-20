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
      onMouseMove={triggerControls}
      onTouchStart={triggerControls}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ease-in-out ${
        isScrolled 
          ? (isDarkMode ? 'bg-[#05070A]/80' : 'bg-white/80') + ' backdrop-blur-xl border-b border-black/5 py-3 shadow-md' 
          : 'bg-transparent py-5 lg:py-6'
      }`}
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between h-full relative">
        
        {/* Left: Navigation Buttons (Back) */}
        <div className="hidden lg:flex w-20 justify-start">
          <button 
            onClick={() => window.history.back()}
            className={`flex-shrink-0 w-12 h-12 rounded-full bg-[#FF007F]/10 flex items-center justify-center text-[#FF007F] hover:bg-[#FF007F]/20 active:scale-90 transition-all duration-300 border border-[#FF007F]/20 shadow-lg ${
              showControls ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 pointer-events-none'
            }`}
            aria-label="Go Back"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        {/* Center: Brand & Tabs */}
        <div className="flex items-center gap-6 md:gap-8 lg:gap-12 transition-all duration-500 flex-1 justify-center">
          
          <Link to="/" className="flex-shrink-0 flex items-center group">
            <span className={`text-lg sm:text-xl lg:text-2xl font-black tracking-tighter ${isDarkMode ? 'text-white' : 'text-black'} whitespace-nowrap transition-transform duration-300 group-hover:scale-[1.02]`}>
              Earn <span className="one-dollar-gradient logo-dollar transition-transform group-hover:rotate-12 group-hover:scale-125">$</span><span className="one-dollar-gradient ml-1"> Passively.</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`relative px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 rounded-xl flex items-center gap-2 group ${
                    isActive 
                      ? (isDarkMode ? 'text-white bg-white/5 shadow-[0_0_15px_rgba(255,127,0,0.15)]' : 'text-black bg-black/5 shadow-sm')
                      : (isDarkMode ? 'text-gray-500 hover:text-white' : 'text-gray-400 hover:text-black')
                  } ${link.isLocked ? 'cursor-not-allowed opacity-70' : ''}`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {link.isLocked && (
                    <svg className="w-3.5 h-3.5 text-[#FF007F] animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  )}
                  {!isActive && !link.isLocked && (
                    <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-[#FF007F] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center rounded-full"></span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div 
              onClick={onThemeToggle}
              className={`relative w-[48px] h-[24px] sm:w-[56px] sm:h-[28px] rounded-full cursor-pointer transition-all duration-500 flex items-center p-0.5 sm:p-1 border flex-shrink-0 ${
                isDarkMode ? 'bg-[#1A1D23] border-white/10' : 'bg-[#e5e7eb] border-black/10'
              } hover:scale-105 active:scale-95 shadow-inner`}
              title="Toggle Theme"
            >
              <div 
                className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full shadow-lg transition-all duration-500 transform flex items-center justify-center bg-gradient-to-br from-[#FF007F] to-[#8B004B] ${
                  isDarkMode ? 'translate-x-[24px] sm:translate-x-[28px]' : 'translate-x-0'
                }`}
              >
                <span className="text-[8px] sm:text-[10px] text-white font-black">$</span>
              </div>
            </div>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`w-10 h-10 lg:w-11 lg:h-11 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90 ${
                isDarkMode ? 'text-white hover:bg-white/10' : 'text-black hover:bg-black/10'
              } relative z-[110]`}
              aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            >
              <div className="space-y-1.5 flex flex-col items-center">
                <span className={`block w-6 h-[3px] rounded-full transition-all duration-500 ${isDarkMode ? 'bg-white' : 'bg-black'} ${isMenuOpen ? 'rotate-45 translate-y-[9px]' : ''}`}></span>
                <span className={`block w-6 h-[3px] rounded-full transition-all duration-300 ${isDarkMode ? 'bg-white' : 'bg-black'} ${isMenuOpen ? 'opacity-0 scale-0' : ''}`}></span>
                <span className={`block w-6 h-[3px] rounded-full transition-all duration-500 ${isDarkMode ? 'bg-white' : 'bg-black'} ${isMenuOpen ? '-rotate-45 -translate-y-[9px]' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>

        <div className="hidden lg:flex w-20 justify-end">
          <button 
            onClick={() => window.history.forward()}
            className={`flex-shrink-0 w-12 h-12 rounded-full bg-[#FF007F]/10 flex items-center justify-center text-[#FF007F] hover:bg-[#FF007F]/20 active:scale-90 transition-all duration-300 border border-[#FF007F]/20 shadow-lg ${
              showControls ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'
            }`}
            aria-label="Go Forward"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </button>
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
                        className={`group relative text-3xl sm:text-4xl font-black tracking-tighter uppercase transition-all duration-300 flex items-center gap-4 animate-in slide-in-from-right-12 ${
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