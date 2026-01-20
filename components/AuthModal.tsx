import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { auth } from '../firebase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProfile: () => void;
  onLoginSuccess: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onCreateProfile, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onLoginSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-white/95 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="glass w-full max-w-[420px] p-12 rounded-[50px] shadow-2xl relative border border-black/10 flex flex-col animate-in zoom-in duration-300 bg-white">
        <button 
          onClick={onClose}
          className="absolute top-10 right-10 text-gray-400 hover:text-black transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-12 mt-4 text-center">
          <h2 className="text-3xl font-black text-black mb-4 tracking-tight">Login to <span className="one-dollar-gradient">Earn <span className="logo-dollar">$</span> Passively.</span></h2>
          <p className="text-sm text-gray-400 font-medium">
            Don't have a profile yet? <button onClick={onCreateProfile} className="text-[#FFA500] font-black hover:underline ml-1">Create a profile</button>
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          {error && <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-[10px] font-black uppercase rounded-xl text-center">{error}</div>}
          
          <div className="input-field-container">
            <span className="input-label-tag text-gray-500 uppercase tracking-widest text-[10px] font-black">Email</span>
            <input 
              required
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com" 
              className="w-full h-14 bg-gray-50 border border-black/5 rounded-2xl px-6 font-medium focus:border-[#FFA500]/50 outline-none transition-all" 
            />
          </div>

          <div className="input-field-container">
            <span className="input-label-tag text-gray-500 uppercase tracking-widest text-[10px] font-black">Password</span>
            <input 
              required
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full h-14 bg-gray-50 border border-black/5 rounded-2xl px-6 font-medium focus:border-[#FFA500]/50 outline-none transition-all" 
            />
          </div>

          <div className="flex items-center justify-between text-[11px] px-1">
            <label className="flex items-center space-x-2 cursor-pointer group text-gray-400 hover:text-black transition-colors uppercase font-black tracking-widest">
              <input type="checkbox" className="w-4 h-4 rounded-md bg-gray-100 border-black/10 accent-[#FFA500] cursor-pointer" />
              <span>Remember me</span>
            </label>
            <button type="button" className="text-gray-400 hover:text-[#FFA500] transition-colors font-black uppercase tracking-widest">
              forget password?
            </button>
          </div>

          <div className="pt-2">
            <button 
              type="submit"
              disabled={loading}
              className="w-full h-16 btn-primary rounded-[20px] text-xl transition-all active:scale-95 shimmer-btn disabled:opacity-50"
            >
              {loading ? 'AUTHENTICATING...' : 'LOGIN'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;