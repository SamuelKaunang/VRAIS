import React from 'react';
import { LayoutGrid, Plus, Image as ImageIcon, Key, Settings, LogOut, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
  activeTab?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab = 'Overview' }) => {
  const menuItems = [
    { icon: LayoutGrid, label: 'Overview' },
    { icon: Plus, label: 'Verify' },
    { icon: ImageIcon, label: 'Gallery' },
    { icon: Key, label: 'API Keys' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <motion.div 
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-6 top-6 bottom-6 w-20 flex flex-col items-center justify-between py-6 z-50 pointer-events-none"
    >
      {/* Floating Glass Dock Container */}
      <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-full shadow-[0_0_50px_-10px_rgba(0,0,0,0.5)] pointer-events-auto overflow-hidden">
         {/* Internal Noise Texture */}
         <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
      </div>

      {/* Logo Area */}
      <div className="relative z-10 w-10 h-10 rounded-xl bg-gradient-to-tr from-lilac/20 to-mint/20 border border-white/20 flex items-center justify-center shadow-[0_0_20px_rgba(216,180,254,0.2)] mb-8 pointer-events-auto cursor-pointer hover:border-mint/50 transition-colors">
        <ShieldCheck className="w-5 h-5 text-white" />
      </div>

      {/* Navigation Items */}
      <div className="relative z-10 flex flex-col gap-6 pointer-events-auto">
        {menuItems.map((item) => {
          const isActive = item.label === activeTab;
          return (
            <div key={item.label} className="group relative flex items-center justify-center">
              {/* Tooltip Label */}
              <div className="absolute left-14 px-3 py-1.5 rounded-md bg-deep/90 border border-white/10 backdrop-blur-md text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {item.label}
              </div>

              {/* Active Indicator Line */}
              {isActive && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute -left-3 w-1 h-5 rounded-r-full bg-mint shadow-[0_0_10px_#9AF6E4]"
                />
              )}

              <button
                className={`
                  relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300
                  ${isActive ? 'bg-white/10 text-white shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]' : 'text-gray-500 hover:text-white hover:bg-white/5'}
                `}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-[1.5px]'}`} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="relative z-10 pointer-events-auto mt-auto">
        <button className="w-10 h-10 rounded-xl flex items-center justify-center text-red-400/50 hover:text-red-300 hover:bg-red-500/10 transition-all duration-300">
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;