
import React, { useState } from 'react';
import { User, Notification } from '../types';
import { COLORS, CURRENCY } from '../constants';
import { Bell, Search, Moon, Sun, ChevronDown, CheckCircle, AlertTriangle, Info, X } from 'lucide-react';

interface HeaderProps {
  user: User;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  totals: { balance: number };
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
}

const Header: React.FC<HeaderProps> = ({ user, theme, setTheme, totals, notifications, setNotifications }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <header className={`px-6 py-4 flex items-center justify-between border-b transition-colors relative z-[60] ${
      theme === 'dark' ? 'bg-[#0B1C2D] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'
    }`}>
      <div className="flex items-center gap-8">
        <div className="relative hidden md:block group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-500 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search records..."
            className="pl-10 pr-4 py-2 w-64 rounded-xl bg-slate-100 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-teal-500/20 transition-all text-sm"
          />
        </div>
        
        <div className="hidden lg:flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Global Balance:</span>
          <span className="font-bold text-teal-500">{CURRENCY}{totals.balance.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mr-2">
          <button 
            onClick={() => setTheme('light')}
            className={`p-1.5 rounded-lg transition-all ${theme === 'light' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500'}`}
          >
            <Sun size={16} />
          </button>
          <button 
            onClick={() => setTheme('dark')}
            className={`p-1.5 rounded-lg transition-all ${theme === 'dark' ? 'bg-slate-700 text-teal-400 shadow-sm' : 'text-slate-500'}`}
          >
            <Moon size={16} />
          </button>
        </div>

        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-[#0B1C2D]"></span>
            )}
          </button>

          {showNotifications && (
            <div className={`absolute right-0 mt-4 w-80 rounded-2xl shadow-2xl border overflow-hidden animate-in fade-in slide-in-from-top-2 ${
              theme === 'dark' ? 'bg-[#152A3E] border-slate-700' : 'bg-white border-slate-200'
            }`}>
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <h3 className="font-bold">Notifications</h3>
                <button onClick={markAllRead} className="text-xs text-teal-500 font-bold hover:underline">Mark all read</button>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.length > 0 ? notifications.map(n => (
                  <div key={n.id} className={`p-4 border-b border-slate-50 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${!n.read ? 'bg-teal-500/5' : ''}`}>
                    <div className="flex gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        n.type === 'success' ? 'bg-green-100 text-green-600' : n.type === 'warning' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
                      }`}>
                        {n.type === 'success' ? <CheckCircle size={14} /> : n.type === 'warning' ? <AlertTriangle size={14} /> : <Info size={14} />}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{n.title}</p>
                        <p className="text-xs text-slate-500 mt-1">{n.message}</p>
                        <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase">{n.time}</p>
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className="p-8 text-center text-slate-400 text-sm italic">No notifications yet</div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>

        <div className="flex items-center gap-3 pl-2 group cursor-pointer" onClick={() => setShowUpgradeModal(true)}>
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold leading-none">{user.name}</p>
            <p className="text-[10px] text-teal-500 font-bold uppercase tracking-widest mt-1 hover:underline">Premium Plan</p>
          </div>
          <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-teal-500/20 bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <img src={`https://picsum.photos/seed/${user.id}/100`} alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <ChevronDown size={14} className="text-slate-400" />
        </div>
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in">
          <div className={`w-full max-w-md rounded-[2.5rem] p-8 relative overflow-hidden ${
            theme === 'dark' ? 'bg-[#0B1C2D] text-white' : 'bg-white text-slate-800'
          }`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 blur-[60px]"></div>
            <button onClick={() => setShowUpgradeModal(false)} className="absolute top-6 right-6 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
              <X size={20} />
            </button>
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] mx-auto mb-4 flex items-center justify-center text-white shadow-xl">
                <CheckCircle size={32} />
              </div>
              <h2 className="text-2xl font-bold font-display">Premium Account</h2>
              <p className="text-slate-500 mt-2 italic">You are currently on our most exclusive plan.</p>
            </div>
            <div className="space-y-4 mb-8">
              <Benefit icon={<CheckCircle size={16} />} text="Unlimited transaction tracking" />
              <Benefit icon={<CheckCircle size={16} />} text="AI-powered financial insights" />
              <Benefit icon={<CheckCircle size={16} />} text="Advanced multi-currency support" />
              <Benefit icon={<CheckCircle size={16} />} text="Premium customer support 24/7" />
            </div>
            <button 
              onClick={() => setShowUpgradeModal(false)}
              className="w-full py-4 rounded-2xl font-bold text-white shadow-xl bg-teal-600 hover:scale-[1.02] transition-transform"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

const Benefit = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
  <div className="flex items-center gap-3 text-sm font-medium">
    <div className="text-teal-500">{icon}</div>
    <span>{text}</span>
  </div>
);

export default Header;
