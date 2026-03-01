
import React from 'react';
import { 
  Home, 
  Wallet, 
  TrendingUp, 
  Target, 
  PieChart, 
  Settings, 
  Plus, 
  ArrowUpRight, 
  ArrowDownRight,
  ShieldCheck,
  Cpu,
  Zap
} from 'lucide-react';
import { Category, Account } from './types';

export const COLORS = {
  gold: '#D4AF37',
  teal: '#0FB9B1',
  navy: '#0B1C2D',
  slate: '#475569',
  white: '#F8FAFC',
  success: '#22C55E',
  error: '#EF4444',
};

export const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Housing', type: 'expense', icon: 'home', color: '#3B82F6' },
  { id: '2', name: 'Food', type: 'expense', icon: 'utensils', color: '#F59E0B' },
  { id: '3', name: 'Salary', type: 'income', icon: 'briefcase', color: '#10B981' },
  { id: '4', name: 'Transport', type: 'expense', icon: 'car', color: '#6366F1' },
  { id: '5', name: 'Entertainment', type: 'expense', icon: 'play', color: '#EC4899' },
  { id: '6', name: 'Investment', type: 'income', icon: 'trending-up', color: '#8B5CF6' },
];

export const DEFAULT_ACCOUNTS: Account[] = [
  { id: 'a1', name: 'SBI Savings', type: 'bank', balance: 145000.00, currency: 'INR' },
  { id: 'a2', name: 'Cash', type: 'cash', balance: 4500.00, currency: 'INR' },
  { id: 'a3', name: 'HDFC Credit', type: 'credit', balance: -12500.20, currency: 'INR' },
];

export const NAV_ITEMS = [
  { label: 'Dashboard', icon: <Home size={20} />, id: 'dashboard' },
  { label: 'Transactions', icon: <Wallet size={20} />, id: 'transactions' },
  { label: 'Budgets', icon: <PieChart size={20} />, id: 'budgets' },
  { label: 'Goals', icon: <Target size={20} />, id: 'goals' },
  { label: 'AI Insights', icon: <Cpu size={20} />, id: 'insights' },
];

export const ICONS = {
  Plus: <Plus size={20} />,
  ArrowUp: <ArrowUpRight size={16} />,
  ArrowDown: <ArrowDownRight size={16} />,
  Shield: <ShieldCheck size={24} />,
  Zap: <Zap size={20} />,
  Trend: <TrendingUp size={20} />,
};

export const CURRENCY = '₹';
export const formatCurrency = (amount: number) => {
  return CURRENCY + amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};
