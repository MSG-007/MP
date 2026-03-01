
export type TransactionType = 'income' | 'expense';

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string;
  date: string;
  type: TransactionType;
  accountId: string;
}

export interface Account {
  id: string;
  name: string;
  type: 'cash' | 'bank' | 'wallet' | 'credit';
  balance: number;
  currency: string;
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  color: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'warning' | 'success';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  theme: 'light' | 'dark';
}

export interface SmartInsight {
  title: string;
  description: string;
  type: 'tip' | 'warning' | 'achievement';
  actionable?: string;
}
