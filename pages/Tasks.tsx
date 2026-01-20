import React from 'react';

interface TasksProps {
  isDarkMode?: boolean;
}

const Tasks: React.FC<TasksProps> = ({ isDarkMode }) => {
  return (
    <div className={`min-h-[70vh] flex flex-col items-center justify-center py-20 px-6 ${isDarkMode ? 'text-white' : 'text-black'}`}>
      <div className="max-w-5xl w-full mx-auto space-y-16">
        
        {/* Coming Soon Hero */}
        <div className="text-center space-y-8 reveal active">
          <div className="inline-flex items-center space-x-3 px-6 py-2.5 rounded-full border border-[#FFA500]/20 bg-[#FFA500]/5 backdrop-blur-2xl">
            <span className="w-2 h-2 rounded-full bg-[#FFA500] animate-ping"></span>
            <span className="text-[10px] font-black tracking-[0.4em] text-[#FFA500] uppercase">System Audit in Progress</span>
          </div>

          <h1 className="text-5xl lg:text-8xl font-black tracking-tighter leading-none uppercase">
            Micro-Tasking <br/>
            <span className="one-dollar-gradient">Coming Soon.</span>
          </h1>

          <p className="text-gray-400 text-xl lg:text-2xl font-bold max-w-3xl mx-auto leading-relaxed">
            Our institutional-grade earning engine is being integrated into the protocol. 
            Prepare to access global verified tasks with immutable payment security.
          </p>
        </div>

        {/* Structured Grid - Placeholders to show the page isn't empty */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
          {[
            { 
              title: "AI Training", 
              desc: "Contribute to next-gen neural models through verified sentiment analysis.",
              status: "Protocol Syncing",
              icon: "🧠"
            },
            { 
              title: "Fraud Guard", 
              desc: "Verify ad impressions and engagement for institutional global campaigns.",
              status: "Nodes Validating",
              icon: "🛡️"
            },
            { 
              title: "Smart Labeling", 
              desc: "Precision data annotation for blockchain-based computer vision datasets.",
              status: "Contract Ready",
              icon: "🏷️"
            }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className={`p-10 rounded-[40px] border ${isDarkMode ? 'bg-white/[0.02] border-white/5' : 'bg-black/[0.02] border-black/5'} flex flex-col justify-between h-full group reveal active`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div>
                <div className="w-16 h-16 mb-8 rounded-2xl bg-[#FFA500]/5 flex items-center justify-center text-3xl">
                  {item.icon}
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight mb-4">{item.title}</h3>
                <p className="text-gray-500 font-bold text-sm leading-relaxed mb-8">{item.desc}</p>
              </div>
              
              <div className="pt-6 border-t border-black/5">
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center pt-10 reveal active">
          <p className="text-gray-500 text-sm font-black uppercase tracking-[0.2em] mb-8">Want Early Access to the Beta Pool?</p>
          <button className="px-12 py-5 btn-primary text-black rounded-3xl text-lg font-black active:scale-95 shadow-[0_20px_60px_-15px_rgba(255,183,0,0.3)]">
            Join the Waitlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tasks;