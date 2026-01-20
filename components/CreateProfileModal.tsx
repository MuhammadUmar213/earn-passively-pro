import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { createUserWithEmailAndPassword, sendEmailVerification } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { doc, setDoc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { auth, db } from '../firebase';

interface CreateProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignUp: () => void;
}

type Step = 'form' | 'verification';

const CreateProfileModal: React.FC<CreateProfileModalProps> = ({ isOpen, onClose, onSignUp }) => {
  const [step, setStep] = useState<Step>('form');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const location = useLocation();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    country: '',
    region: '',
    password: '',
    confirmPassword: ''
  });

  // MLM Logic: Capture referral ID from URL
  const [referredBy, setReferredBy] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.split('?')[1]);
    const ref = params.get('ref');
    if (ref) setReferredBy(ref);
  }, [location]);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleInitialSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    
    setLoading(true);
    setError(null);

    try {
      // 1. Create Auth User
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      // 2. Send Email Verification
      await sendEmailVerification(user);

      // 3. Save Profile to Firestore with MLM Referral tracking
      await setDoc(doc(db, "users", user.uid), {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        country: formData.country,
        region: formData.region,
        referredBy: referredBy || 'direct', // MLM Backend: Store who referred this user
        createdAt: new Date().toISOString(),
        subscriptionStatus: 'pending_payment'
      });

      setStep('verification');
    } catch (err: any) {
      setError(err.message || 'Failed to create profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 bg-white/95 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="glass w-full max-w-[500px] p-8 lg:p-12 rounded-[50px] shadow-2xl relative border border-black/10 flex flex-col animate-in zoom-in duration-300 bg-white max-h-[90vh] overflow-y-auto">
        <button 
          onClick={() => {
            setStep('form');
            onClose();
          }}
          className="absolute top-8 right-8 text-gray-400 hover:text-black transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {step === 'form' ? (
          <>
            <div className="mb-10 text-center">
              <div className="one-dollar-gradient text-4xl font-black mb-2 tracking-tighter">
                Earn <span className="logo-dollar">$</span> Passively.
              </div>
              <h3 className="text-[11px] font-black text-black uppercase tracking-[0.4em] opacity-40">Create your profile</h3>
              {referredBy && (
                <p className="mt-2 text-[10px] text-[#FFA500] font-black uppercase tracking-widest">
                  ✨ Referral Code Active
                </p>
              )}
            </div>

            <form onSubmit={handleInitialSignUp} className="space-y-5">
              {error && <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-[10px] font-black uppercase rounded-xl text-center">{error}</div>}
              
              <div className="grid grid-cols-2 gap-4">
                <div className="input-field-container">
                  <span className="input-label-tag text-gray-500 uppercase tracking-widest text-[9px] font-black">First Name</span>
                  <input required name="firstName" value={formData.firstName} onChange={handleInputChange} type="text" placeholder="John" className="w-full h-11 bg-gray-50 border border-black/5 rounded-xl px-4 font-medium focus:border-[#FFA500]/50 outline-none transition-all" />
                </div>
                <div className="input-field-container">
                  <span className="input-label-tag text-gray-500 uppercase tracking-widest text-[9px] font-black">Last Name</span>
                  <input required name="lastName" value={formData.lastName} onChange={handleInputChange} type="text" placeholder="Doe" className="w-full h-11 bg-gray-50 border border-black/5 rounded-xl px-4 font-medium focus:border-[#FFA500]/50 outline-none transition-all" />
                </div>
              </div>

              <div className="input-field-container">
                <span className="input-label-tag text-gray-500 uppercase tracking-widest text-[9px] font-black">Email</span>
                <input required name="email" value={formData.email} onChange={handleInputChange} type="email" placeholder="name@example.com" className="w-full h-11 bg-gray-50 border border-black/5 rounded-xl px-4 font-medium focus:border-[#FFA500]/50 outline-none transition-all" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="input-field-container">
                  <span className="input-label-tag text-gray-500 uppercase tracking-widest text-[9px] font-black">Country</span>
                  <input required name="country" value={formData.country} onChange={handleInputChange} type="text" placeholder="United States" className="w-full h-11 bg-gray-50 border border-black/5 rounded-xl px-4 font-medium focus:border-[#FFA500]/50 outline-none transition-all" />
                </div>
                <div className="input-field-container">
                  <span className="input-label-tag text-gray-500 uppercase tracking-widest text-[9px] font-black">Region</span>
                  <input required name="region" value={formData.region} onChange={handleInputChange} type="text" placeholder="California" className="w-full h-11 bg-gray-50 border border-black/5 rounded-xl px-4 font-medium focus:border-[#FFA500]/50 outline-none transition-all" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="input-field-container">
                  <span className="input-label-tag text-gray-500 uppercase tracking-widest text-[9px] font-black">Password</span>
                  <input required name="password" value={formData.password} onChange={handleInputChange} type="password" placeholder="••••••••" className="w-full h-11 bg-gray-50 border border-black/5 rounded-xl px-4 font-medium focus:border-[#FFA500]/50 outline-none transition-all" />
                </div>
                <div className="input-field-container">
                  <span className="input-label-tag text-gray-500 uppercase tracking-widest text-[9px] font-black">Confirm Password</span>
                  <input required name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} type="password" placeholder="••••••••" className="w-full h-11 bg-gray-50 border border-black/5 rounded-xl px-4 font-medium focus:border-[#FFA500]/50 outline-none transition-all" />
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full h-16 btn-primary rounded-[20px] text-xl transition-all active:scale-95 shimmer-btn shadow-[0_25px_50px_rgba(255,183,0,0.3)] uppercase font-black tracking-widest disabled:opacity-50"
                >
                  {loading ? 'PROCESSING...' : 'SIGN UP'}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-6 space-y-8 animate-in slide-in-from-right-10 duration-500">
            <div className="mb-6">
              <div className="w-20 h-20 bg-[#FFA500]/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
                ✉️
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight mb-2">Verify your Email</h2>
              <p className="text-sm text-gray-400 font-bold px-4">
                We've sent a verification link to <br/>
                <span className="text-black">{formData.email}</span>. <br/>
                Please click the link in your inbox to enable your dashboard.
              </p>
            </div>

            <div className="pt-4 space-y-4">
              <button 
                onClick={onSignUp}
                className="w-full h-16 btn-primary rounded-[20px] text-xl transition-all active:scale-95 shimmer-btn shadow-[0_20px_40px_rgba(255,183,0,0.3)] uppercase font-black tracking-widest"
              >
                I'VE VERIFIED
              </button>
              <button 
                onClick={() => setStep('form')}
                className="text-[11px] text-gray-400 font-black uppercase tracking-widest hover:text-black transition-colors"
              >
                Back to Signup
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateProfileModal;