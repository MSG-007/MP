
import React, { useMemo } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, BarChart, Bar, Legend 
} from 'recharts';
import { Transaction, Account } from '../types';
import { COLORS, CURRENCY, formatCurrency } from '../constants';
import { ArrowUpRight, ArrowDownRight, Wallet, DollarSign, TrendingUp, ShieldCheck } from 'lucide-react';

interface DashboardProps {
  transactions: Transaction[];
  totals: { income: number, expense: number, balance: number };
  accounts: Account[];
}

const Dashboard: React.FC<DashboardProps> = ({ transactions, totals, accounts }) => {
  const chartData = useMemo(() => {
    // Group transactions by day for the last 7 days
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(date => {
      const dayTxs = transactions.filter(t => t.date === date);
      return {
        name: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        income: dayTxs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0),
        expense: dayTxs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0),
      };
    });
  }, [transactions]);

  const categoryData = useMemo(() => {
    const cats: Record<string, number> = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      cats[t.category] = (cats[t.category] || 0) + t.amount;
    });
    return Object.entries(cats).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  const PIE_COLORS = [COLORS.teal, COLORS.gold, '#3B82F6', '#6366F1', '#EC4899', '#8B5CF6'];

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-slate-500 dark:text-slate-400">Welcome back to your financial sanctuary.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium">
          <ShieldCheck size={16} />
          Account Health: Strong
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Balance" amount={totals.balance} icon={<Wallet />} color={COLORS.teal} />
        <Card title="Monthly Income" amount={totals.income} icon={<TrendingUp />} color={COLORS.success} isTrend />
        <Card title="Monthly Expenses" amount={totals.expense} icon={<ArrowDownRight />} color={COLORS.error} />
        <Card title="Savings Rate" amount={totals.income > 0 ? (totals.income - totals.expense) / totals.income * 100 : 0} isPercent icon={<DollarSign />} color={COLORS.gold} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Trend Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-[#152A3E] p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
          <h3 className="text-lg font-semibold mb-6 text-slate-900 dark:text-white">Cash Flow Analysis</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.teal} stopOpacity={0.1}/>
                    <stop offset="95%" stopColor={COLORS.teal} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5}/>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                <Tooltip 
                  formatter={(value: number) => [formatCurrency(value), '']}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="income" stroke={COLORS.teal} fillOpacity={1} fill="url(#colorIncome)" strokeWidth={3} />
                <Area type="monotone" dataKey="expense" stroke={COLORS.error} fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white dark:bg-[#152A3E] p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
          <h3 className="text-lg font-semibold mb-6 text-slate-900 dark:text-white">Expense Distribution</h3>
          <div className="h-[300px] flex flex-col items-center justify-center">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-slate-400 text-center">No expenses recorded yet.</div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Transactions Mini List */}
      <div className="bg-white dark:bg-[#152A3E] p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Transactions</h3>
          <button className="text-sm font-medium text-teal-600 hover:underline">View all</button>
        </div>
        <div className="space-y-4">
          {transactions.slice(0, 5).map(tx => (
            <div key={tx.id} className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  {tx.type === 'income' ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{tx.description}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{tx.category} • {tx.date}</p>
                </div>
              </div>
              <p className={`font-semibold ${tx.type === 'income' ? 'text-green-600' : 'text-slate-900 dark:text-white'}`}>
                {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
              </p>
            </div>
          ))}
          {transactions.length === 0 && (
            <p className="text-center text-slate-400 py-8 italic">Your financial timeline starts here. Add your first transaction!</p>
          )}
        </div>
      </div>
    </div>
  );
};

const Card = ({ title, amount, icon, color, isPercent = false, isTrend = false }) => (
  <div className="bg-white dark:bg-[#152A3E] p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white" style={{ backgroundColor: color }}>
        {icon}
      </div>
      {isTrend && (
        <span className="text-xs font-bold text-green-500 bg-green-50 dark:bg-green-950/30 px-2 py-1 rounded-lg">+12.5%</span>
      )}
    </div>
    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
    <h4 className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">
      {isPercent ? `${amount.toFixed(1)}%` : formatCurrency(amount)}
    </h4>
  </div>
);

export default Dashboard;
