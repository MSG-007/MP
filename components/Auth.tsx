
import React, { useState } from 'react';
import { User } from '../types';
import { COLORS } from '../constants';
import { Shield, Eye, EyeOff, Github, Moon, Sun } from 'lucide-react';

const VaultifyAuthLogo = () => (
  <div className="w-24 h-24 relative mx-auto mb-8 group">
    <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-[0_0_20px_rgba(212,175,55,0.4)] group-hover:scale-110 transition-transform duration-700">
      <defs>
        <linearGradient id="goldGradAuth" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="50%" stopColor="#F1D279" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
        <linearGradient id="tealGradAuth" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0FB9B1" />
          <stop offset="100%" stopColor="#26de81" />
        </linearGradient>
      </defs>
      <path 
        d="M50 5 L85 20 L85 55 C85 75 50 95 50 95 C50 95 15 75 15 55 L15 20 L50 5Z" 
        fill="rgba(11, 28, 45, 0.9)" 
        stroke="url(#goldGradAuth)" 
        strokeWidth="3"
      />
      <path 
        d="M30 35 L50 75 L70 35" 
        stroke="url(#goldGradAuth)" 
        strokeWidth="10" 
        fill="none" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M50 75 L80 20" 
        stroke="url(#tealGradAuth)" 
        strokeWidth="10" 
        fill="none" 
        strokeLinecap="round" 
        className="opacity-70"
      />
    </svg>
    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-gold-500/30 blur-sm rounded-full"></div>
  </div>
);

interface AuthProps {
  onLogin: (user: User) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin, theme, onToggleTheme }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      id: 'u1',
      name: email.split('@')[0],
      email: email,
      role: 'user',
      theme: theme
    });
  };

  return (
    <div className={`min-h-screen w-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#0B1C2D] text-white' : 'bg-[#F8FAFC] text-slate-800'}`}>
      <div className="hidden lg:flex flex-1 relative bg-[#0B1C2D] items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-20 animate-gradient bg-gradient-to-br from-teal-500 via-gold-500 to-navy-500"></div>
        <div className="relative z-10 max-w-lg text-center">
          <VaultifyAuthLogo />
          <h1 className="text-6xl font-display font-bold text-white mb-6 leading-tight">
            Wealth Management <br/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F1D279] to-[#0FB9B1]">Perfected.</span>
          </h1>
          <p className="text-xl text-slate-400 mb-8 font-light italic">
            "Track Smart. Save Smarter." - Join 50,000+ users who have optimized their financial futures with Vaultify.
          </p>
          <div className="flex justify-center gap-12 mt-12">
            <div>
              <p className="text-4xl font-bold text-white">99.9%</p>
              <p className="text-slate-500 text-sm uppercase tracking-widest mt-2">Security</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">100%</p>
              <p className="text-slate-500 text-sm uppercase tracking-widest mt-2">Privacy</p>
            </div>
          </div>
        </div>
        
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-teal-500/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gold-500/10 blur-3xl rounded-full"></div>
      </div>

      <div className="w-full lg:w-[500px] flex flex-col p-8 md:p-16 justify-center bg-white dark:bg-[#0B1C2D] shadow-2xl relative">
        <div className="absolute top-8 right-8">
          <button onClick={onToggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <div className="mb-10 text-center lg:text-left">
          <h2 className="text-3xl font-bold font-display mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-slate-500 dark:text-slate-400">Secure access to your financial dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full px-5 py-4 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">Password</label>
              {isLogin && <a href="#" className="text-sm font-medium text-teal-600 hover:underline">Forgot?</a>}
            </div>
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'} 
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-5 py-4 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-600 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {isLogin && (
            <div className="flex items-center gap-3">
              <input type="checkbox" id="remember" className="w-5 h-5 rounded accent-teal-600" />
              <label htmlFor="remember" className="text-sm text-slate-600 dark:text-slate-400">Keep me logged in for 30 days</label>
            </div>
          )}

          <button 
            type="submit"
            className="w-full py-4 rounded-2xl font-bold text-white transition-all transform hover:scale-[1.01] active:scale-95 shadow-xl hover:shadow-2xl flex items-center justify-center gap-2"
            style={{ backgroundColor: COLORS.teal }}
          >
            {isLogin ? 'Sign In to Dashboard' : 'Create Secure Account'}
          </button>

          <div className="relative flex items-center py-4">
            <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
            <span className="flex-shrink mx-4 text-slate-400 text-sm uppercase tracking-widest font-bold">OR</span>
            <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button type="button" className="flex items-center justify-center gap-2 py-4 rounded-2xl border-2 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors font-medium">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            <button type="button" className="flex items-center justify-center gap-2 py-4 rounded-2xl border-2 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors font-medium">
              <Github size={20} />
              GitHub
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-slate-500">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 text-teal-600 font-bold hover:underline"
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </p>

        <div className="mt-12 pt-6 border-t border-slate-100 dark:border-slate-800 text-center text-[10px] text-slate-400 uppercase tracking-widest font-bold">
          © 2024 Vaultify Inc. • Privacy First Finance
        </div>
      </div>
    </div>
  );
};

export default Auth;
