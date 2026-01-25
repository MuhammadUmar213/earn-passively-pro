import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebase';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import HowToEarn from './pages/HowToEarn';
import HowToPay from './pages/HowToPay';
import FAQ from './pages/FAQ';
import About from './pages/About';
import WhyChoose from './pages/WhyChoose';
import Pricing from './pages/Pricing';
import ComingSoon from './pages/ComingSoon';
import UserHomepage from './pages/UserHomepage';
import PaymentModal from './components/PaymentModal';
import AuthModal from './components/AuthModal';
import CreateProfileModal from './components/CreateProfileModal';
import AnimatedBanner from './components/AnimatedBanner';

const GlobalHeader: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  const location = useLocation();
  const isWhyChoose = location.pathname === '/why-choose';
  
  return (
    <div className="pt-[72px] lg:pt-[88px] relative z-[80]">
       <div className="mt-4 lg:mt-6">
         <AnimatedBanner />
       </div>
       {!isWhyChoose && (
         <div className={`w-full ${isDarkMode ? 'bg-[#05070A]/60' : 'bg-white/60'} backdrop-blur-md py-2 border-b ${isDarkMode ? 'border-white/5' : 'border-black/5'} flex justify-center shadow-sm`}>
           <p className="text-[9px] lg:text-[11px] font-black tracking-[0.4em] text-[#FF007F] uppercase text-center px-4 animate-pulse">
             Unlock Smarter Earnings
           </p>
         </div>
       )}
    </div>
  );
};

const AppContent: React.FC = () => {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCreateProfileOpen, setIsCreateProfileOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  
  const navigate = useNavigate();

  const togglePaymentModal = () => setIsPaymentModalOpen(!isPaymentModalOpen);
  const toggleAuthModal = () => setIsAuthModalOpen(!isAuthModalOpen);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);
  
  const handleCreateProfileTrigger = () => {
    setIsAuthModalOpen(false);
    setIsCreateProfileOpen(true);
  };

  const handleLoginSuccess = () => {
    setIsAuthModalOpen(false);
    setIsPaymentModalOpen(true);
    navigate('/user-homepage');
  };

  const handleSignUpSuccess = () => {
    setIsCreateProfileOpen(false);
    setIsPaymentModalOpen(true);
    navigate('/user-homepage');
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#05070A] text-white' : 'bg-transparent text-black'} selection:bg-[#FF007F]/30 selection:text-black`}>
      
      <Navbar 
        onSignUpClick={toggleAuthModal} 
        onThemeToggle={toggleTheme} 
        isDarkMode={isDarkMode}
        isAuthenticated={!!user}
      />
      
      <GlobalHeader isDarkMode={isDarkMode} />

      <main>
        <Routes>
          <Route path="/" element={<Home onSignUpClick={toggleAuthModal} isDarkMode={isDarkMode} />} />
          <Route path="/how-to-earn" element={<HowToEarn isDarkMode={isDarkMode} />} />
          <Route path="/how-to-pay" element={<HowToPay isDarkMode={isDarkMode} />} />
          <Route path="/faq" element={<FAQ isDarkMode={isDarkMode} />} />
          <Route path="/about" element={<About isDarkMode={isDarkMode} />} />
          <Route path="/why-choose" element={<WhyChoose isDarkMode={isDarkMode} />} />
          <Route path="/pricing" element={<Pricing isDarkMode={isDarkMode} onSubscribe={toggleAuthModal} />} />
          <Route path="/coming-soon" element={<ComingSoon isDarkMode={isDarkMode} />} />
          <Route path="/user-homepage" element={<UserHomepage isDarkMode={isDarkMode} user={user} />} />
        </Routes>
      </main>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={toggleAuthModal} 
        onCreateProfile={handleCreateProfileTrigger}
        onLoginSuccess={handleLoginSuccess}
      />

      <CreateProfileModal
        isOpen={isCreateProfileOpen}
        onClose={() => setIsCreateProfileOpen(false)}
        onSignUp={handleSignUpSuccess}
      />

      <PaymentModal 
        isOpen={isPaymentModalOpen} 
        onClose={togglePaymentModal} 
      />
      
      <footer className={`py-12 border-t ${isDarkMode ? 'border-white/5 bg-[#05070A]' : 'border-black/5 bg-white/40 backdrop-blur-md'} relative z-10`}>
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className={`text-xl font-black ${isDarkMode ? 'text-white' : 'text-black'} uppercase tracking-tighter`}>
              Earn <span className="one-dollar-gradient logo-dollar">$</span><span className="one-dollar-gradient"> Passively.</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
               <a href="#" className="text-[9px] font-bold uppercase tracking-[0.3em] text-gray-500 hover:text-[#FF007F] transition-colors">Ecosystem</a>
               <a href="#" className="text-[9px] font-bold uppercase tracking-[0.3em] text-gray-500 hover:text-[#FF007F] transition-colors">Verified Nodes</a>
               <a href="#" className="text-[9px] font-bold uppercase tracking-[0.3em] text-gray-500 hover:text-[#FF007F] transition-colors">Governance</a>
               <a href="#" className="text-[9px] font-bold uppercase tracking-[0.3em] text-gray-500 hover:text-[#FF007F] transition-colors">Trust Report</a>
            </div>
          </div>
          
          <div className={`flex flex-col md:flex-row items-center justify-between pt-8 border-t ${isDarkMode ? 'border-white/5' : 'border-black/5'} gap-4`}>
            <p className="text-gray-400 text-[9px] tracking-[0.2em] uppercase font-bold">
              © 2024 Earn $ Passively. Blockchain Protocol • Secure | Ethical | Transparent
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;