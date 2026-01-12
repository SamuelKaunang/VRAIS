import React from 'react';
import Sidebar from './Sidebar';
import GlassCard from './ui/GlassCard';
import { motion } from 'framer-motion';
import { Bell, Search, Filter, MoreVertical, Wifi, Activity, Zap, CheckCircle, Clock, ShieldCheck } from 'lucide-react';

// --- Mock Data ---
const recentVerifications = [
  { id: 'V-8392', title: 'Neon Genesis Cat', hash: '0x7f...3a92', method: 'WIP Hashing', date: '2 mins ago', status: 'verified', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=100&h=100&auto=format&fit=crop' },
  { id: 'V-8393', title: 'Abstract Soul #04', hash: '0x2b...9c11', method: 'Layer Forensics', date: '4 hours ago', status: 'verified', img: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=100&h=100&auto=format&fit=crop' },
  { id: 'V-8394', title: 'Cyberpunk Tokyo', hash: 'Processing...', method: 'C2PA Standard', date: '12 hours ago', status: 'processing', img: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?q=80&w=100&h=100&auto=format&fit=crop' },
  { id: 'V-8395', title: 'Ethereal Dreams', hash: '0x9a...4f22', method: 'WIP Hashing', date: '1 day ago', status: 'verified', img: 'https://images.unsplash.com/photo-1614812513172-567d2fe96a75?q=80&w=100&h=100&auto=format&fit=crop' },
  { id: 'V-8396', title: 'Void Glitch 09', hash: '0x1c...8b77', method: 'Layer Forensics', date: '2 days ago', status: 'verified', img: 'https://images.unsplash.com/photo-1618172193763-c511deb635ca?q=80&w=100&h=100&auto=format&fit=crop' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-[#02010a] flex text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[600px] bg-lilac/5 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[500px] bg-mint/5 blur-[100px] rounded-full mix-blend-screen" />
      </div>

      <Sidebar activeTab="Overview" />
      
      {/* Main Content Stage */}
      <div className="flex-1 ml-32 p-8 md:p-12 relative z-10 max-w-[1600px] mx-auto">
        
        {/* --- Header --- */}
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-1">
              Command <span className="text-gray-500">Center</span>
            </h1>
            <p className="text-gray-400 text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              System Operational
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group">
              <Search className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors absolute left-0 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search hash or ID..." 
                className="bg-transparent border-b border-white/10 pl-8 pr-4 py-2 text-sm focus:outline-none focus:border-lilac/50 transition-colors w-48 focus:w-64 placeholder-gray-600"
              />
            </div>
            
            <button className="relative p-2 rounded-full hover:bg-white/5 transition-colors">
              <Bell className="w-5 h-5 text-gray-400" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-lilac rounded-full shadow-[0_0_8px_#D8B4FE]"></span>
            </button>

            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-white">Alex Rivera</p>
                <p className="text-[10px] text-mint uppercase tracking-wider">Tier 1 • Pro</p>
              </div>
              <div className="w-10 h-10 rounded-full p-[1px] bg-gradient-to-br from-lilac to-mint">
                 <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" alt="Profile" className="w-full h-full object-cover rounded-full border-2 border-black" />
              </div>
            </div>
          </div>
        </header>

        {/* --- Top Row: HUD & Stats --- */}
        <div className="grid grid-cols-12 gap-6 mb-8">
          
          {/* 1. Resonance Core (Authenticity Score) */}
          <GlassCard className="col-span-12 lg:col-span-4 h-[350px] relative overflow-hidden group !bg-black/20 !border-white/5">
            <div className="absolute top-6 left-6 z-20">
              <h3 className="text-sm uppercase tracking-widest text-gray-500 font-medium mb-1">Authenticity Resonance</h3>
              <p className="text-3xl font-display font-bold text-white">98.4<span className="text-lg text-gray-600">/100</span></p>
            </div>
            
            <div className="absolute right-6 top-6 z-20">
               <div className="px-3 py-1 rounded-full bg-mint/10 border border-mint/20 text-mint text-xs font-medium flex items-center gap-2">
                 <Wifi className="w-3 h-3" /> Live
               </div>
            </div>

            {/* HUD Visual */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {/* Outer Ring */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="w-64 h-64 rounded-full border border-dashed border-white/10"
              />
              {/* Middle Ring */}
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute w-48 h-48 rounded-full border-t border-r border-lilac/30 shadow-[0_0_30px_rgba(216,180,254,0.1)]"
              />
              {/* Inner Pulsing Core */}
              <motion.div 
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-32 h-32 rounded-full bg-gradient-to-tr from-lilac/10 to-mint/10 blur-xl"
              />
              <div className="absolute w-24 h-24 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-sm">
                 <ShieldCheck className="w-8 h-8 text-white/80" />
              </div>
            </div>
            
            {/* Bottom HUD Details */}
            <div className="absolute bottom-0 left-0 w-full p-6 border-t border-white/5 bg-white/[0.02] flex justify-between items-center text-xs text-gray-400">
               <span>Last Audit: 10:42 AM</span>
               <span>Level: Secure</span>
            </div>
          </GlassCard>

          {/* 2. Verification Waveform (Area Chart) */}
          <GlassCard className="col-span-12 lg:col-span-8 h-[350px] flex flex-col !bg-black/20 !border-white/5 relative overflow-hidden">
             <div className="flex justify-between items-start mb-6 z-10">
               <div>
                  <h3 className="text-sm uppercase tracking-widest text-gray-500 font-medium mb-1">Verification Volume</h3>
                  <div className="flex items-baseline gap-3">
                    <p className="text-3xl font-display font-bold text-white">1,204</p>
                    <span className="text-mint text-sm font-medium flex items-center gap-1">
                      <Zap className="w-3 h-3" /> +12%
                    </span>
                  </div>
               </div>
               <div className="flex gap-2">
                 {['1H', '24H', '7D', '30D'].map((t, i) => (
                   <button key={t} className={`px-3 py-1 text-xs rounded-md border transition-colors ${i === 2 ? 'bg-white/10 border-white/20 text-white' : 'border-transparent text-gray-500 hover:text-white'}`}>
                     {t}
                   </button>
                 ))}
               </div>
             </div>

             {/* Stylized Wave Chart */}
             <div className="flex-1 w-full relative">
                <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                   <defs>
                      <linearGradient id="waveGradient" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="0%" stopColor="#9AF6E4" stopOpacity="0.2" />
                         <stop offset="100%" stopColor="#9AF6E4" stopOpacity="0" />
                      </linearGradient>
                   </defs>
                   {/* Grid Lines */}
                   <line x1="0" y1="20%" x2="100%" y2="20%" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                   <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                   <line x1="0" y1="80%" x2="100%" y2="80%" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />

                   {/* The Wave Path */}
                   <path 
                     d="M0,200 C100,180 200,250 300,150 C400,50 500,180 600,120 C700,60 800,100 900,140 C1000,180 1100,50 1200,100 L1200,300 L0,300 Z"
                     fill="url(#waveGradient)"
                     className="w-full h-full"
                   />
                   <path 
                     d="M0,200 C100,180 200,250 300,150 C400,50 500,180 600,120 C700,60 800,100 900,140 C1000,180 1100,50 1200,100" 
                     fill="none" 
                     stroke="#9AF6E4" 
                     strokeWidth="2"
                     className="drop-shadow-[0_0_10px_rgba(154,246,228,0.5)]"
                   />
                   
                   {/* Interactive Points */}
                   <circle cx="600" cy="120" r="4" fill="white" className="animate-pulse" />
                </svg>
             </div>
          </GlassCard>
        </div>

        {/* --- Bottom Section: Data Strips --- */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-display font-medium text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-lilac" />
              Fabrication History
            </h3>
            <button className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors">
              <Filter className="w-3 h-3" /> Filter View
            </button>
          </div>

          <div className="flex flex-col gap-3">
             {/* Header Row */}
             <div className="grid grid-cols-12 px-6 py-2 text-xs uppercase tracking-wider text-gray-500 font-medium">
                <div className="col-span-4">Asset</div>
                <div className="col-span-2">Hash</div>
                <div className="col-span-2">Method</div>
                <div className="col-span-2">Date</div>
                <div className="col-span-2 text-right">Status</div>
             </div>

             {/* Rows */}
             {recentVerifications.map((item, index) => (
               <motion.div
                 key={item.id}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: index * 0.05 }}
                 className="group grid grid-cols-12 items-center px-6 py-4 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300 relative overflow-hidden cursor-pointer"
               >
                  {/* Hover Glow Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-lilac/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                  <div className="col-span-4 flex items-center gap-4 relative z-10">
                     <div className="w-10 h-10 rounded-md bg-gray-800 overflow-hidden border border-white/10 group-hover:border-lilac/50 transition-colors">
                        <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                     </div>
                     <div>
                        <p className="font-medium text-white text-sm group-hover:text-lilac transition-colors">{item.title}</p>
                        <p className="font-mono text-[10px] text-gray-500">{item.id}</p>
                     </div>
                  </div>

                  <div className="col-span-2 relative z-10">
                     <p className="font-mono text-xs text-gray-400 group-hover:text-white transition-colors">{item.hash}</p>
                  </div>

                  <div className="col-span-2 relative z-10">
                     <div className="inline-flex items-center px-2 py-1 rounded text-[10px] font-medium bg-white/5 border border-white/10 text-gray-300">
                        {item.method}
                     </div>
                  </div>

                  <div className="col-span-2 text-xs text-gray-500 relative z-10">
                     {item.date}
                  </div>

                  <div className="col-span-2 flex justify-end relative z-10">
                     {item.status === 'verified' ? (
                       <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-mint/10 border border-mint/20 text-mint text-[10px] font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(154,246,228,0.15)]">
                         <CheckCircle className="w-3 h-3" /> Verified
                       </div>
                     ) : (
                       <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                         <Clock className="w-3 h-3 animate-spin-slow" /> Processing
                       </div>
                     )}
                  </div>
               </motion.div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;