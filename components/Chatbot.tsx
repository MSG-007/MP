
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Cpu, Sparkles, Minus, TrendingUp, PieChart, ShieldCheck, Loader2 } from 'lucide-react';
import { chatWithAssistantStream } from '../services/geminiService';
import { Transaction } from '../types';
import { COLORS } from '../constants';

interface ChatbotProps {
  transactions: Transaction[];
  theme: 'light' | 'dark';
  totals?: { balance: number, income: number, expense: number };
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

const Chatbot: React.FC<ChatbotProps> = ({ transactions, theme, totals = { balance: 0, income: 0, expense: 0 } }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Welcome to Vaultify Elite. I am your personal financial strategist. How shall we optimize your wealth today?" }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (userText: string) => {
    if (!userText.trim() || loading) return;

    const userMessage = userText.trim();
    if (userText === input) setInput('');
    
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const stream = await chatWithAssistantStream(userMessage, messages, transactions, totals);
      
      let fullResponse = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of stream) {
        const chunkText = chunk.text;
        fullResponse += chunkText;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: fullResponse };
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Chat terminal error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I apologize, but my strategic uplink is currently restricted. Please ensure your environment is configured for AI access and try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    { label: "Analyze Spending", icon: <PieChart size={14} />, prompt: "Analyze my capital allocation patterns and identify fiscal leakage." },
    { label: "Budget Velocity", icon: <ShieldCheck size={14} />, prompt: "Evaluate my current budget velocity. Are any categories reaching critical limits?" },
    { label: "Growth Strategy", icon: <TrendingUp size={14} />, prompt: "Suggest three high-impact strategies to increase my monthly savings rate." }
  ];

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-28 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 z-40 bg-[#0B1C2D] border border-[#D4AF37]/30 group"
      >
        <div className="absolute inset-0 rounded-full animate-ping bg-[#D4AF37]/10 group-hover:bg-[#D4AF37]/20 transition-all"></div>
        <Cpu size={24} className="text-[#D4AF37]" />
      </button>
    );
  }

  return (
    <div 
      className={`fixed bottom-8 right-8 w-[22rem] md:w-[26rem] rounded-[2.5rem] shadow-2xl z-50 flex flex-col transition-all duration-500 overflow-hidden border ${
        theme === 'dark' ? 'bg-[#0B1C2D] border-slate-800' : 'bg-white border-slate-200'
      } ${isMinimized ? 'h-20' : 'h-[600px]'}`}
    >
      <div className="p-6 bg-gradient-to-r from-[#0B1C2D] to-[#152A3E] text-white flex justify-between items-center relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 blur-3xl rounded-full"></div>
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center shadow-xl border border-white/10">
            <Cpu size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-base tracking-tight">Vaultify Elite AI</h3>
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${loading ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'} shadow-[0_0_8px_currentColor]`}></span>
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">
                {loading ? 'Processing...' : 'Strategist Online'}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 relative z-10">
          <button 
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors text-slate-400"
          >
            <Minus size={18} />
          </button>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors text-slate-400"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide bg-slate-50/30 dark:bg-transparent">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                <div className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-teal-600 text-white rounded-tr-none' 
                    : theme === 'dark' 
                      ? 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700' 
                      : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                }`}>
                  {msg.text || (loading && i === messages.length - 1 && <Loader2 className="animate-spin" size={16} />) }
                </div>
              </div>
            ))}
            
            {!loading && messages.length < 5 && (
              <div className="grid grid-cols-1 gap-2 pt-2">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest ml-1 mb-1">Recommended Fiscal Queries</p>
                {quickActions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(action.prompt)}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 hover:border-gold-500/50 hover:bg-gold-500/5 transition-all text-left group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-700 flex items-center justify-center text-slate-500 group-hover:text-gold-500 transition-colors">
                      {action.icon}
                    </div>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{action.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-[#0B1C2D]">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(input); }} 
              className="relative group"
            >
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Submit a fiscal query..."
                disabled={loading}
                className={`w-full pl-5 pr-14 py-4 rounded-2xl outline-none focus:ring-2 focus:ring-gold-500/30 transition-all text-sm font-medium ${
                  theme === 'dark' ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-200 text-slate-900'
                } border disabled:opacity-50`}
              />
              <button 
                type="submit"
                disabled={!input.trim() || loading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-teal-600 text-white disabled:opacity-30 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-teal-500/20"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
              </button>
            </form>
            <div className="mt-4 flex items-center justify-center gap-2 opacity-50">
              <Sparkles size={10} className="text-gold-500" />
              <p className="text-[9px] text-center text-slate-400 font-black uppercase tracking-[0.2em]">
                Secure Analytical Core v2.5
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Chatbot;
