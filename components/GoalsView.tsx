
import React, { useState } from 'react';
import { Goal } from '../types';
import { COLORS, CURRENCY, formatCurrency } from '../constants';
import { Target, Plus, TrendingUp, Calendar, ChevronRight, X, IndianRupee } from 'lucide-react';

interface GoalsViewProps {
  goals: Goal[];
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
  theme: 'light' | 'dark';
}

const GoalsView: React.FC<GoalsViewProps> = ({ goals, setGoals, theme }) => {
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [contributionAmount, setContributionAmount] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    deadline: '',
    color: COLORS.teal
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const target = parseFloat(formData.targetAmount);
    if (isNaN(target)) return;

    const newGoal: Goal = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      targetAmount: target,
      currentAmount: 0,
      deadline: formData.deadline,
      color: formData.color
    };

    setGoals(prev => [...prev, newGoal]);
    setIsCreateModalOpen(false);
  };

  const handleContribute = () => {
    const amount = parseFloat(contributionAmount);
    if (isNaN(amount) || !selectedGoal) return;

    setGoals(prev => prev.map(g => g.id === selectedGoal.id ? { ...g, currentAmount: g.currentAmount + amount } : g));
    setSelectedGoal(prev => prev ? { ...prev, currentAmount: prev.currentAmount + amount } : null);
    setContributionAmount('');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">Savings Goals</h1>
          <p className="text-slate-500 dark:text-slate-400">Big dreams require small, consistent steps.</p>
        </div>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37] text-white rounded-xl shadow-lg hover:bg-[#C5A028] transition-colors text-sm font-bold"
        >
          <Plus size={16} />
          New Goal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {goals.map((goal) => {
          const percent = (goal.currentAmount / goal.targetAmount) * 100;
          return (
            <div key={goal.id} className="bg-white dark:bg-[#152A3E] p-8 rounded-[2rem] shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5 group-hover:scale-110 transition-transform" style={{ color: goal.color }}>
                <Target size={128} />
              </div>

              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-xl font-bold mb-1 text-slate-900 dark:text-white">{goal.name}</h3>
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                    <Calendar size={14} />
                    Target: {new Date(goal.deadline).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                  </div>
                </div>
                <div className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-300">
                  {percent.toFixed(0)}% Done
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-3xl font-bold text-slate-900 dark:text-white">{formatCurrency(goal.currentAmount)}</span>
                    <span className="text-slate-400 dark:text-slate-500 font-medium">Goal: {formatCurrency(goal.targetAmount)}</span>
                  </div>
                  <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full transition-all duration-1000"
                      style={{ width: `${Math.min(percent, 100)}%`, backgroundColor: goal.color }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-green-500 text-sm font-bold">
                    <TrendingUp size={16} />
                    On track
                  </div>
                  <button 
                    onClick={() => setSelectedGoal(goal)}
                    className="flex items-center gap-1 text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                  >
                    Details <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Goal Details Modal */}
      {selectedGoal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm animate-in fade-in">
          <div className={`w-full max-w-lg rounded-[2.5rem] p-8 relative overflow-hidden ${
            theme === 'dark' ? 'bg-[#152A3E] text-white' : 'bg-white text-slate-800'
          }`}>
            <button onClick={() => setSelectedGoal(null)} className="absolute top-6 right-6 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400">
              <X size={20} />
            </button>
            <div className="mb-8">
              <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white">{selectedGoal.name}</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Target Date: {new Date(selectedGoal.deadline).toLocaleDateString('en-IN')}</p>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl mb-8 text-slate-900 dark:text-white">
              <div className="flex justify-between items-end mb-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Progress</p>
                <p className="text-sm font-bold text-teal-500">{((selectedGoal.currentAmount / selectedGoal.targetAmount) * 100).toFixed(1)}%</p>
              </div>
              <p className="text-3xl font-bold">{formatCurrency(selectedGoal.currentAmount)}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Remaining: {formatCurrency(selectedGoal.targetAmount - selectedGoal.currentAmount)}</p>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Contribute to this goal</label>
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{CURRENCY}</span>
                  <input 
                    type="number"
                    value={contributionAmount}
                    onChange={(e) => setContributionAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full pl-8 pr-4 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-none outline-none font-bold"
                  />
                </div>
                <button 
                  onClick={handleContribute}
                  className="px-6 py-4 rounded-2xl bg-teal-600 text-white font-bold shadow-xl active:scale-95 transition-all"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Goal Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm animate-in fade-in">
          <div className={`w-full max-w-md rounded-[2.5rem] p-8 overflow-hidden relative ${
            theme === 'dark' ? 'bg-[#152A3E] text-white' : 'bg-white text-slate-800'
          }`}>
             <button onClick={() => setIsCreateModalOpen(false)} className="absolute top-6 right-6 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400">
              <X size={20} />
            </button>
            <h2 className="text-2xl font-bold font-display mb-6 text-slate-900 dark:text-white">Create New Goal</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Goal Name</label>
                <input 
                  type="text" required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Target Amount</label>
                <input 
                  type="number" required
                  value={formData.targetAmount}
                  onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Deadline</label>
                <input 
                  type="date" required
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 mt-4 rounded-2xl font-bold text-white bg-gold-500 shadow-xl hover:scale-[1.02] transition-transform"
              >
                Launch Goal
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Badges */}
      <div className="bg-white dark:bg-[#152A3E] p-8 rounded-[2rem] shadow-sm border border-slate-100 dark:border-slate-800 text-center">
        <h3 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Badges & Achievements</h3>
        <div className="flex flex-wrap justify-center gap-8">
          <Badge icon="🏆" label="First ₹1L" active />
          <Badge icon="🔥" label="30 Day Streak" active />
          <Badge icon="🛡️" label="Secure Savior" active />
          <Badge icon="💎" label="Wealth Master" />
          <Badge icon="🚀" label="Early Bird" />
        </div>
      </div>
    </div>
  );
};

const Badge = ({ icon, label, active = false }: { icon: string, label: string, active?: boolean }) => (
  <div className={`flex flex-col items-center gap-2 transition-all duration-300 ${active ? 'scale-100 opacity-100' : 'scale-90 opacity-40 grayscale'}`}>
    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg bg-white dark:bg-slate-800 border-2 ${active ? 'border-gold-500/50' : 'border-transparent'}`}>
      {icon}
    </div>
    <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{label}</span>
  </div>
);

export default GoalsView;
