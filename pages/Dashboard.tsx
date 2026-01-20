import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

interface DashboardProps {
  isDarkMode?: boolean;
}

const data = [
  { name: 'Day 1', value: 1.00 },
  { name: 'Day 2', value: 1.20 },
  { name: 'Day 3', value: 1.15 },
  { name: 'Day 4', value: 1.80 },
  { name: 'Day 5', value: 2.10 },
  { name: 'Day 6', value: 2.50 },
  { name: 'Day 7', value: 3.10 },
];

const Dashboard: React.FC<DashboardProps> = ({ isDarkMode }) => {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 ${isDarkMode ? 'text-white' : 'text-black'}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-black">Dashboard</h1>
          <p className="text-gray-400 text-lg lg:text-base font-medium">Welcome back, verified earner.</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className={`px-4 py-2 glass rounded-xl border-[#FFD700]/20 flex items-center space-x-2 ${isDarkMode ? 'bg-white/5' : 'bg-black/5'}`}>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[10px] lg:text-xs font-black uppercase tracking-[0.2em]">Blockchain Active</span>
          </div>
          <button className="px-6 py-3 btn-primary font-black rounded-xl text-lg lg:text-sm">Withdraw</button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Wallet Balance', value: '$1,240.50', trend: '+12.5%', color: 'text-brand-yellow' },
          { label: 'Mudaraba Stake', value: '$500.00', trend: '+4.2%', color: isDarkMode ? 'text-white' : 'text-black' },
          { label: 'Total Tasks', value: '142', trend: 'Completed', color: isDarkMode ? 'text-white' : 'text-black' },
          { label: 'Network Points', value: '12,500', trend: '+800 today', color: isDarkMode ? 'text-white' : 'text-black' },
        ].map((metric, i) => (
          <div key={i} className={`glass p-8 lg:p-6 rounded-3xl ${isDarkMode ? 'border-white/5' : 'border-black/5'} relative overflow-hidden group shadow-sm`}>
            <div className="flex justify-between items-start mb-4">
               <p className="text-gray-500 text-xs font-black uppercase tracking-widest">{metric.label}</p>
            </div>
            <div className="flex items-end justify-between">
              <h3 className={`text-3xl lg:text-2xl font-black ${metric.color}`}>{metric.value}</h3>
              <span className="text-xs font-black text-green-500 bg-green-500/10 px-2 py-1 rounded-lg">{metric.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Chart and Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className={`lg:col-span-2 glass p-8 rounded-[40px] ${isDarkMode ? 'border-white/5' : 'border-black/5'} shadow-xl`}>
          <h3 className="text-xl lg:text-2xl font-black mb-8">Earnings Overview</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFD700" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#FFD700" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#ffffff05" : "#00000005"} vertical={false} />
                <XAxis dataKey="name" stroke={isDarkMode ? "#ffffff20" : "#00000020"} fontSize={10} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke={isDarkMode ? "#ffffff20" : "#00000020"} fontSize={10} tickLine={false} axisLine={false} dx={-10} tickFormatter={(val) => `$${val}`} />
                <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#0D1117' : '#ffffff', border: `1px solid ${isDarkMode ? '#ffffff10' : '#00000010'}`, borderRadius: '16px' }} itemStyle={{ color: '#FFD700' }} />
                <Area type="monotone" dataKey="value" stroke="#FFD700" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`glass p-8 rounded-[40px] ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
          <h3 className="text-xl lg:text-2xl font-black mb-8">Quick Tasks</h3>
          <div className="space-y-4">
            {[
              { icon: '🎮', name: 'Skill Quiz', reward: '$0.50' },
              { icon: '📺', name: 'Premium Ad', reward: '$0.05' },
              { icon: '📋', name: 'Data Labeling', reward: '$1.20' },
              { icon: '🏦', name: 'Pool Topup', reward: 'Bonus' },
            ].map((item, i) => (
              <div key={i} className={`flex items-center justify-between p-5 lg:p-4 ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} rounded-2xl hover:bg-white/10 transition-colors cursor-pointer group border border-transparent hover:border-[#FFEA00]/20`}>
                <div className="flex items-center space-x-3">
                  <span className="text-3xl lg:text-2xl group-hover:scale-110 transition-transform">{item.icon}</span>
                  <span className={`text-lg lg:text-base font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>{item.name}</span>
                </div>
                <span className="text-brand-yellow text-lg lg:text-base font-black">{item.reward}</span>
              </div>
            ))}
          </div>
          <button className={`w-full mt-8 py-5 border ${isDarkMode ? 'border-white/10' : 'border-black/10'} rounded-[20px] text-gray-500 hover:text-[#FFA500] transition-all text-sm font-black uppercase tracking-widest`}>
            View All Tasks
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;