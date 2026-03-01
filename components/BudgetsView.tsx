
import React, { useState } from 'react';
import { Budget } from '../types';
import { COLORS, DEFAULT_CATEGORIES, formatCurrency } from '../constants';
import { Plus, Info, AlertCircle, Edit2, X } from 'lucide-react';

interface BudgetsViewProps {
  budgets: Budget[];
  setBudgets: React.Dispatch<React.SetStateAction<Budget[]>>;
  theme: 'light' | 'dark';
}

const BudgetsView: React.FC<BudgetsViewProps> = ({ budgets, setBudgets, theme }) => {
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    category: DEFAULT_CATEGORIES[0].name,
    limit: ''
  });

  const handleOpenCreate = () => {
    setEditingBudget(null);
    setFormData({ category: DEFAULT_CATEGORIES[0].name, limit: '' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (budget: Budget) => {
    setEditingBudget(budget);
    setFormData({ category: budget.category, limit: budget.limit.toString() });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const limit = parseFloat(formData.limit);
    if (isNaN(limit)) return;

    if (editingBudget) {
      setBudgets(prev => prev.map(b => b.id === editingBudget.id ? { ...b, limit, category: formData.category } : b));
    } else {
      setBudgets(prev => [
        ...prev,
        { id: Math.random().toString(36).substr(2, 9), category: formData.category, limit, spent: 0 }
      ]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">Budgets</h1>
          <p className="text-slate-500 dark:text-slate-400">Set limits and stay on track with your financial goals.</p>
        </div>
        <button 
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-xl shadow-lg hover:bg-teal-700 transition-colors text-sm font-bold"
        >
          <Plus size={16} />
          Create Budget
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map((budget) => {
          const percent = (budget.spent / budget.limit) * 100;
          const isOver = budget.spent > budget.limit;
          const isWarning = percent > 80 && !isOver;

          return (
            <div key={budget.id} className="bg-white dark:bg-[#152A3E] p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 relative group">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">{budget.category}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest font-bold">Monthly Limit</p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleOpenEdit(budget)}
                    className="p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all text-slate-400 hover:text-teal-500"
                  >
                    <Edit2 size={14} />
                  </button>
                  {isOver && <AlertCircle className="text-red-500" size={20} />}
                  {isWarning && <Info className="text-amber-500" size={20} />}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">
                    {formatCurrency(budget.spent)} <span className="text-slate-400 dark:text-slate-500 text-sm font-normal">of {formatCurrency(budget.limit)}</span>
                  </span>
                  <span className={`text-sm font-bold ${isOver ? 'text-red-500' : isWarning ? 'text-amber-500' : 'text-teal-500'}`}>
                    {percent.toFixed(0)}%
                  </span>
                </div>

                <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${
                      isOver ? 'bg-red-500' : isWarning ? 'bg-amber-500' : 'bg-teal-500'
                    }`}
                    style={{ width: `${Math.min(percent, 100)}%` }}
                  ></div>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isOver 
                      ? `Over by ${formatCurrency(budget.spent - budget.limit)}` 
                      : `${formatCurrency(budget.limit - budget.spent)} remaining`}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm animate-in fade-in">
          <div className={`w-full max-w-md rounded-3xl shadow-2xl overflow-hidden ${
            theme === 'dark' ? 'bg-[#152A3E] text-white' : 'bg-white text-slate-800'
          }`}>
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">{editingBudget ? 'Edit Budget' : 'New Budget'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Category</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                >
                  {DEFAULT_CATEGORIES.map(c => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Monthly Limit</label>
                <input 
                  type="number" 
                  required
                  value={formData.limit}
                  onChange={(e) => setFormData({ ...formData, limit: e.target.value })}
                  placeholder="₹ 0.00"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none text-xl font-bold"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 mt-4 rounded-2xl font-bold text-white bg-teal-600 shadow-lg hover:scale-[1.02] transition-transform"
              >
                {editingBudget ? 'Save Changes' : 'Create Budget'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetsView;
