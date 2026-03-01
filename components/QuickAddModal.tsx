
import React, { useState, useEffect } from 'react';
import { COLORS, DEFAULT_CATEGORIES, CURRENCY } from '../constants';
import { Transaction, Account, TransactionType } from '../types';
import { X } from 'lucide-react';

interface QuickAddModalProps {
  onClose: () => void;
  onAdd: (tx: Omit<Transaction, 'id'>) => void;
  onUpdate?: (tx: Transaction) => void;
  initialData?: Transaction;
  accounts: Account[];
  theme: 'light' | 'dark';
}

const QuickAddModal: React.FC<QuickAddModalProps> = ({ onClose, onAdd, onUpdate, initialData, accounts, theme }) => {
  const [type, setType] = useState<TransactionType>(initialData?.type || 'expense');
  const [amount, setAmount] = useState(initialData?.amount.toString() || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [category, setCategory] = useState(initialData?.category || DEFAULT_CATEGORIES[0].name);
  const [accountId, setAccountId] = useState(initialData?.accountId || accounts[0]?.id || '');
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0]);

  // Sync state if initialData changes while modal is open (rare but good for robustness)
  useEffect(() => {
    if (initialData) {
      setType(initialData.type);
      setAmount(initialData.amount.toString());
      setDescription(initialData.description);
      setCategory(initialData.category);
      setAccountId(initialData.accountId);
      setDate(initialData.date);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;
    
    const txData = {
      amount: parseFloat(amount),
      description,
      category,
      type,
      accountId,
      date,
    };

    if (initialData && onUpdate) {
      onUpdate({ ...txData, id: initialData.id });
    } else {
      onAdd(txData);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className={`w-full max-w-md rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 ${
        theme === 'dark' ? 'bg-[#152A3E] text-white' : 'bg-white text-slate-800'
      }`}>
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">
            {initialData ? 'Edit Transaction' : 'New Transaction'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
            {(['expense', 'income'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${
                  type === t 
                    ? 'bg-white dark:bg-slate-700 shadow-sm text-teal-600' 
                    : 'text-slate-500'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">{CURRENCY}</span>
              <input 
                autoFocus
                type="number" 
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-8 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-teal-500 outline-none text-xl font-bold text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Description</label>
            <input 
              type="text" 
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What was this for?"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-teal-500 outline-none text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Category</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-transparent dark:bg-slate-800 focus:ring-2 focus:ring-teal-500 outline-none appearance-none text-slate-900 dark:text-white"
              >
                {DEFAULT_CATEGORIES.filter(c => c.type === type || c.name === 'Salary' || c.name === 'Investment').map(c => (
                  <option key={c.id} value={c.name} className="bg-white dark:bg-slate-800">{c.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Date</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-teal-500 outline-none text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Account</label>
            <select 
              value={accountId}
              onChange={(e) => setAccountId(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-transparent dark:bg-slate-800 focus:ring-2 focus:ring-teal-500 outline-none text-slate-900 dark:text-white"
            >
              {accounts.map(acc => (
                <option key={acc.id} value={acc.id} className="bg-white dark:bg-slate-800">
                  {acc.name} ({CURRENCY}{acc.balance.toLocaleString('en-IN')})
                </option>
              ))}
            </select>
          </div>

          <button 
            type="submit"
            className="w-full py-4 mt-4 rounded-2xl font-bold text-white transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg"
            style={{ backgroundColor: COLORS.teal }}
          >
            {initialData ? 'Update Record' : 'Add Transaction'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default QuickAddModal;
