import React, { useEffect, useState } from 'react';
import { User } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { doc, getDoc, collection, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { db } from '../firebase';

interface UserHomepageProps {
  isDarkMode?: boolean;
  user: User | null;
}

const UserHomepage: React.FC<UserHomepageProps> = ({ isDarkMode, user }) => {
  const [profile, setProfile] = useState<any>(null);
  const [downlineCount, setDownlineCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      if (user) {
        // Fetch Profile
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data());
        }

        // Fetch Downline Count
        const q = query(collection(db, "users"), where("referredBy", "==", user.uid));
        const querySnapshot = await getDocs(q);
        setDownlineCount(querySnapshot.size);
      }
      setLoading(false);
    };

    fetchUserData();
  }, [user]);

  const copyReferralLink = () => {
    const link = `${window.location.origin}/#/signup?ref=${user?.uid}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#FF007F] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const displayName = profile ? `${profile.firstName} ${profile.lastName}` : (user?.displayName || "Protocol Citizen");
  const userRegion = profile ? `${profile.region}, ${profile.country}` : "Global Network";

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-20 space-y-12 ${isDarkMode ? 'text-white' : 'text-black'}`}>
      {/* Welcome Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 reveal active">
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-[#FF007F]/10 border border-[#FF007F]/20 text-[#FF007F] text-[10px] font-black uppercase tracking-widest">
              Level: {profile?.subscriptionStatus === 'active' ? 'Institutional' : 'Pending Activation'}
            </span>
            <span className="flex items-center space-x-1 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-[10px] font-black uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              <span>{userRegion}</span>
            </span>
          </div>
          <h1 className="text-4xl lg:text-7xl font-black tracking-tighter leading-none">
            Welcome back, <br/>
            <span className="one-dollar-gradient uppercase">{displayName}</span>
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Account UID</p>
            <p className="text-[10px] font-mono opacity-60 uppercase">{user?.uid.slice(0, 12)}...</p>
          </div>
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-[#FF007F] to-[#8B004B] flex items-center justify-center text-3xl shadow-xl text-white font-black">
            {displayName.charAt(0)}
          </div>
        </div>
      </div>

      {/* Primary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal active" style={{ transitionDelay: '100ms' }}>
        <div className={`glass-card p-10 rounded-[40px] border relative overflow-hidden group shadow-lg`}>
          <p className="text-gray-500 text-[11px] font-black uppercase tracking-[0.3em] mb-4">Total Earning Potential</p>
          <h3 className="text-5xl font-black one-dollar-gradient mb-2">$0.00</h3>
          <p className="text-xs font-bold text-gray-400">Subscription: {profile?.subscriptionStatus || 'Unknown'}</p>
        </div>
        
        <div className={`glass-card p-10 rounded-[40px] border relative overflow-hidden group shadow-lg`}>
          <p className="text-gray-500 text-[11px] font-black uppercase tracking-[0.3em] mb-4">Active Nodes</p>
          <h3 className="text-5xl font-black mb-2">01</h3>
          <p className="text-xs font-bold text-gray-400">Primary dashboard node is currently online.</p>
        </div>

        <div className={`glass-card p-10 rounded-[40px] border relative overflow-hidden group shadow-lg`}>
          <p className="text-gray-500 text-[11px] font-black uppercase tracking-[0.3em] mb-4">Ecosystem Growth</p>
          <h3 className="text-5xl font-black text-[#FF007F] mb-2">{downlineCount.toString().padStart(2, '0')}</h3>
          <p className="text-xs font-bold text-gray-400">Verified members in your downline.</p>
        </div>
      </div>

      {/* Referral Section (Backend Powered) */}
      <div className={`glass-card p-10 lg:p-14 rounded-[50px] border shadow-2xl reveal active`} style={{ transitionDelay: '150ms' }}>
        <div className="max-w-3xl">
          <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Protocol Invitation Link</h3>
          <p className="text-gray-400 font-bold text-lg mb-8">
            Share your unique protocol link. Every verified subscription ($1) in your network contributes to your institutional score and yields.
          </p>
          <div className={`flex items-center gap-4 p-4 rounded-3xl ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} border ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
            <input 
              readOnly 
              value={`${window.location.origin}/#/signup?ref=${user?.uid}`}
              className="bg-transparent border-none outline-none flex-1 font-mono text-sm opacity-60"
            />
            <button 
              onClick={copyReferralLink}
              className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${copied ? 'bg-green-500 text-white' : 'btn-primary'}`}
            >
              {copied ? 'COPIED!' : 'COPY LINK'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 reveal active" style={{ transitionDelay: '200ms' }}>
        <div className="lg:col-span-2 space-y-8">
          <div className={`glass-card p-10 lg:p-14 rounded-[50px] border shadow-2xl`}>
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-2xl font-black uppercase tracking-tight">Recent Activity</h3>
              <button className="text-[10px] font-black text-[#FF007F] uppercase tracking-widest hover:underline">Full Logs</button>
            </div>
            
            <div className="space-y-6">
              {[
                { type: 'Auth Verification', date: 'Session Active', status: 'Success', icon: '✨' },
                { type: 'Identity Sync', date: profile?.createdAt || 'Just now', status: 'Immutable', icon: '⛓️' },
                { type: 'Referral Check', date: 'Network update', status: 'Sync', icon: '👥' }
              ].map((activity, i) => (
                <div key={i} className={`flex items-center justify-between p-6 rounded-3xl ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} border border-transparent hover:border-[#FF007F]/20 transition-all`}>
                  <div className="flex items-center space-x-5">
                    <span className="text-2xl">{activity.icon}</span>
                    <div>
                      <h4 className="font-bold text-lg">{activity.type}</h4>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tight">{activity.date}</p>
                    </div>
                  </div>
                  <span className="px-4 py-2 rounded-xl bg-green-500/10 text-green-500 text-[10px] font-black uppercase tracking-widest">{activity.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className={`glass-card p-10 rounded-[50px] border shadow-xl`}>
            <h3 className="text-xl font-black uppercase tracking-tight mb-8">Protocol Actions</h3>
            <div className="space-y-4">
              <button className="w-full py-5 btn-primary rounded-3xl font-black uppercase tracking-widest text-sm shadow-lg hover:scale-[1.02] active:scale-95 transition-all">
                Add $1 Subscription
              </button>
              <button className={`w-full py-5 rounded-3xl border ${isDarkMode ? 'border-white/10 text-white' : 'border-black/10 text-black'} font-black uppercase tracking-widest text-sm hover:bg-black/5 transition-all`}>
                Withdraw Rewards
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserHomepage;