
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  User, 
  Transaction, 
  Account, 
  Budget, 
  Goal, 
  Notification 
} from './types';
import { 
  DEFAULT_ACCOUNTS, 
  DEFAULT_CATEGORIES, 
  NAV_ITEMS, 
  COLORS 
} from './constants';
import Dashboard from './components/Dashboard';
import TransactionsView from './components/TransactionsView';
import BudgetsView from './components/BudgetsView';
import GoalsView from './components/GoalsView';
import InsightsView from './components/InsightsView';
import Sidebar from './components/Sidebar';
import Auth from './components/Auth';
import Header from './components/Header';
import QuickAddModal from './components/QuickAddModal';
import Chatbot from './components/Chatbot';
import { Plus } from 'lucide-react';

const generateSampleTransactions = (): Transaction[] => {
  const categories = DEFAULT_CATEGORIES;
  const txs: Transaction[] = [];
  const now = new Date();
  
  txs.push({ id: 't0', amount: 85000, description: 'Monthly Salary', category: 'Salary', date: now.toISOString().split('T')[0], type: 'income', accountId: 'a1' });
  
  for (let i = 0; i < 15; i++) {
    const d = new Date();
    d.setDate(d.getDate() - Math.floor(Math.random() * 7));
    const cat = categories[Math.floor(Math.random() * categories.length)];
    txs.push({
      id: `t${i+1}`,
      amount: Math.floor(Math.random() * 2000) + 100,
      description: `${cat.name} Payment`,
      category: cat.name,
      date: d.toISOString().split('T')[0],
      type: cat.type,
      accountId: 'a1'
    });
  }
  return txs;
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('v_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [activeTab, setActiveTab] = useState('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('v_transactions');
    return saved && JSON.parse(saved).length > 0 ? JSON.parse(saved) : generateSampleTransactions();
  });
  
  const [accounts, setAccounts] = useState<Account[]>(DEFAULT_ACCOUNTS);
  const [budgets, setBudgets] = useState<Budget[]>(() => {
    const saved = localStorage.getItem('v_budgets');
    return saved ? JSON.parse(saved) : [
      { id: 'b1', category: 'Food', limit: 15000, spent: 12500 },
      { id: 'b2', category: 'Transport', limit: 8000, spent: 7200 },
      { id: 'b3', category: 'Housing', limit: 35000, spent: 35000 },
      { id: 'b4', category: 'Entertainment', limit: 5000, spent: 6200 },
    ];
  });

  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('v_goals');
    return saved ? JSON.parse(saved) : [
      { id: 'g1', name: 'Dream Vacation', targetAmount: 250000, currentAmount: 185000, deadline: '2024-12-15', color: COLORS.teal },
      { id: 'g2', name: 'Emergency Fund', targetAmount: 500000, currentAmount: 425000, deadline: '2025-03-01', color: COLORS.gold },
    ];
  });

  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 'n1', title: 'Salary Credited', message: 'Your monthly salary of ₹85,000 has been credited.', time: '2 hours ago', read: false, type: 'success' },
    { id: 'n2', title: 'Budget Alert', message: 'You have exceeded your Entertainment budget.', time: '5 hours ago', read: false, type: 'warning' },
  ]);

  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('v_theme') as 'light' | 'dark') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('v_transactions', JSON.stringify(transactions));
    localStorage.setItem('v_budgets', JSON.stringify(budgets));
    localStorage.setItem('v_goals', JSON.stringify(goals));
    localStorage.setItem('v_theme', theme);
    if (user) localStorage.setItem('v_user', JSON.stringify(user));
    
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = COLORS.navy;
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = COLORS.white;
    }
  }, [transactions, budgets, goals, theme, user]);

  const handleAddTransaction = useCallback((newTx: Omit<Transaction, 'id'>) => {
    const tx = { ...newTx, id: Math.random().toString(36).substr(2, 9) };
    setTransactions(prev => [tx, ...prev]);
    setIsQuickAddOpen(false);
    
    // Update account balances and budgets is handled by useMemo for totals, 
    // but actual account balance fields in 'accounts' state need manual update
    setAccounts(prev => prev.map(acc => {
      if (acc.id === tx.accountId) {
        const amount = tx.type === 'income' ? tx.amount : -tx.amount;
        return { ...acc, balance: acc.balance + amount };
      }
      return acc;
    }));
  }, []);

  const handleUpdateTransaction = useCallback((updatedTx: Transaction) => {
    const oldTx = transactions.find(t => t.id === updatedTx.id);
    if (!oldTx) return;

    setTransactions(prev => prev.map(t => t.id === updatedTx.id ? updatedTx : t));
    
    // Adjust account balance (revert old, add new)
    setAccounts(prev => prev.map(acc => {
      let balance = acc.balance;
      if (acc.id === oldTx.accountId) {
        balance -= (oldTx.type === 'income' ? oldTx.amount : -oldTx.amount);
      }
      if (acc.id === updatedTx.accountId) {
        balance += (updatedTx.type === 'income' ? updatedTx.amount : -updatedTx.amount);
      }
      return { ...acc, balance };
    }));

    setIsQuickAddOpen(false);
    setEditingTransaction(null);
  }, [transactions]);

  const handleDeleteTransaction = useCallback((id: string) => {
    const txToDelete = transactions.find(t => t.id === id);
    if (!txToDelete) return;

    if (window.confirm('Are you sure you want to remove this record? This will adjust your balances.')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
      
      setAccounts(prev => prev.map(acc => {
        if (acc.id === txToDelete.accountId) {
          const revertAmount = txToDelete.type === 'income' ? -txToDelete.amount : txToDelete.amount;
          return { ...acc, balance: acc.balance + revertAmount };
        }
        return acc;
      }));
    }
  }, [transactions]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('v_user');
  };

  const totals = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const balance = accounts.reduce((acc, a) => acc + a.balance, 0);
    
    // Sync budgets with current transactions
    const budgetSpentMap: Record<string, number> = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      budgetSpentMap[t.category] = (budgetSpentMap[t.category] || 0) + t.amount;
    });
    
    setBudgets(prev => prev.map(b => ({
      ...b,
      spent: budgetSpentMap[b.category] || 0
    })));

    return { income, expense, balance };
  }, [transactions, accounts]);

  if (!user) {
    return <Auth onLogin={setUser} theme={theme} onToggleTheme={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard transactions={transactions} totals={totals} accounts={accounts} />;
      case 'transactions': return (
        <TransactionsView 
          transactions={transactions} 
          onAdd={() => { setEditingTransaction(null); setIsQuickAddOpen(true); }} 
          onDelete={handleDeleteTransaction}
          onEdit={(tx) => { setEditingTransaction(tx); setIsQuickAddOpen(true); }}
        />
      );
      case 'budgets': return <BudgetsView budgets={budgets} setBudgets={setBudgets} theme={theme} />;
      case 'goals': return <GoalsView goals={goals} setGoals={setGoals} theme={theme} />;
      case 'insights': return <InsightsView transactions={transactions} totals={totals} />;
      default: return <Dashboard transactions={transactions} totals={totals} accounts={accounts} />;
    }
  };

  return (
    <div className={`min-h-screen flex ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout}
        theme={theme}
      />
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header 
          user={user} 
          theme={theme} 
          setTheme={setTheme} 
          totals={totals}
          notifications={notifications}
          setNotifications={setNotifications}
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-transparent scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-6">
            {renderContent()}
          </div>
        </main>
        
        <button 
          onClick={() => { setEditingTransaction(null); setIsQuickAddOpen(true); }}
          className="fixed bottom-8 right-8 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 z-40"
          style={{ backgroundColor: COLORS.teal, color: 'white' }}
        >
          <Plus size={32} />
        </button>

        <Chatbot transactions={transactions} theme={theme} totals={totals} />

        {isQuickAddOpen && (
          <QuickAddModal 
            onClose={() => { setIsQuickAddOpen(false); setEditingTransaction(null); }} 
            onAdd={handleAddTransaction}
            onUpdate={handleUpdateTransaction}
            initialData={editingTransaction || undefined}
            accounts={accounts}
            theme={theme}
          />
        )}
      </div>
    </div>
  );
};

export default App;
