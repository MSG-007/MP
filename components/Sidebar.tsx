
import React from 'react';
import { NAV_ITEMS, COLORS } from '../constants';
import { LogOut, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const VaultifyLogo = ({ size = "lg" }: { size?: "sm" | "lg" }) => (
  <div className={`relative flex items-center justify-center ${size === 'lg' ? 'w-12 h-12' : 'w-8 h-8'} group`}>
    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl filter group-hover:rotate-12 transition-transform duration-500">
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="50%" stopColor="#F1D279" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
        <linearGradient id="tealGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0FB9B1" />
          <stop offset="100%" stopColor="#26de81" />
        </linearGradient>
      </defs>
      {/* Shield Background */}
      <path 
        d="M50 5 L85 20 L85 55 C85 75 50 95 50 95 C50 95 15 75 15 55 L15 20 L50 5Z" 
        fill="rgba(11, 28, 45, 0.9)" 
        stroke="url(#goldGradient)" 
        strokeWidth="2"
      />
      {/* Stylized V */}
      <path 
        d="M30 35 L50 75 L70 35" 
        stroke="url(#goldGradient)" 
        strokeWidth="8" 
        fill="none" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M50 75 L75 25" 
        stroke="url(#tealGradient)" 
        strokeWidth="8" 
        fill="none" 
        strokeLinecap="round" 
        className="opacity-80"
      />
      {/* Shimmer Effect */}
      <rect x="0" y="0" width="100" height="100" fill="url(#shimmerGrad)" className="animate-shimmer" />
      <defs>
        <linearGradient id="shimmerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="45%" stopColor="transparent" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.4)" />
          <stop offset="55%" stopColor="transparent" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
    </svg>
    <div className="absolute inset-0 rounded-full group-hover:bg-gold-500/10 transition-colors duration-500"></div>
  </div>
);

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  theme: 'light' | 'dark';
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout, theme }) => {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <aside 
      className={`relative h-screen flex flex-col transition-all duration-300 z-50 border-r ${
        theme === 'dark' ? 'bg-[#0B1C2D] border-slate-800' : 'bg-white border-slate-200'
      } ${collapsed ? 'w-20' : 'w-64'}`}
    >
      <div className="p-6 flex items-center gap-4 group cursor-pointer overflow-hidden">
        <VaultifyLogo size={collapsed ? "sm" : "lg"} />
        {!collapsed && (
          <div className="flex flex-col animate-in fade-in slide-in-from-left-4 duration-500">
            <span className="font-display text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] via-[#F1D279] to-[#D4AF37] bg-[length:200%_auto] animate-gradient dark:text-slate-100">
              Vaultify
            </span>
            <div className="flex items-center gap-1.5">
              <Sparkles size={10} className="text-[#D4AF37] animate-pulse" />
              <span className="text-[9px] uppercase tracking-[0.3em] font-black text-slate-400 dark:text-slate-500">
                Platinum Secure
              </span>
            </div>
          </div>
        )}
      </div>

      <nav className="flex-1 px-4 mt-6 space-y-2">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-200 group ${
              activeTab === item.id 
                ? theme === 'dark' ? 'bg-slate-800/50 text-[#0FB9B1]' : 'bg-teal-50 text-teal-600'
                : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className={`${activeTab === item.id ? 'scale-110 text-[#D4AF37]' : ''} transition-all`}>
              {item.icon}
            </div>
            {!collapsed && <span className="font-medium">{item.label}</span>}
            {activeTab === item.id && !collapsed && (
              <div className="ml-auto w-1.5 h-1.5 rounded-full shadow-[0_0_8px_#0FB9B1]" style={{ backgroundColor: COLORS.teal }}></div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-4 p-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
        >
          <LogOut size={20} />
          {!collapsed && <span className="font-medium">Sign Out</span>}
        </button>
      </div>

      <button 
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1C2D] flex items-center justify-center hover:scale-110 transition-transform shadow-md hover:shadow-gold-500/20"
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </aside>
  );
};

export default Sidebar;
