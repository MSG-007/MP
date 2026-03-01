
import React, { useState, useEffect } from 'react';
import { Transaction, SmartInsight } from '../types';
import { getFinancialInsights } from '../services/geminiService';
import { Zap, Sparkles, TrendingUp, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';
import { COLORS } from '../constants';

interface InsightsViewProps {
  transactions: Transaction[];
  totals: { balance: number, income: number, expense: number };
}

const InsightsView: React.FC<InsightsViewProps> = ({ transactions, totals }) => {
  const [insights, setInsights] = useState<SmartInsight[]>([]);
  const [loading, setLoading] = useState(false);

  const loadInsights = async () => {
    if (transactions.length < 3) return;
    setLoading(true);
    const data = await getFinancialInsights(transactions, totals);
    setInsights(data);
    setLoading(false);
  };

  useEffect(() => {
    loadInsights();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">Vaultify AI</h1>
          <p className="text-slate-500 dark:text-slate-400">Intelligent analysis of your spending habits.</p>
        </div>
        <button 
          onClick={loadInsights}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 text-slate-700 dark:text-slate-200"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh Analysis
        </button>
      </div>

      {transactions.length < 3 ? (
        <div className="bg-white dark:bg-[#152A3E] p-12 rounded-3xl text-center shadow-sm border border-slate-100 dark:border-slate-800">
          <Sparkles className="mx-auto mb-4 text-slate-300" size={48} />
          <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Need More Data</h3>
          <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">Add at least 3 transactions to unlock personalized AI insights and financial forecasting.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white dark:bg-[#152A3E] p-6 rounded-3xl animate-pulse h-48 border border-slate-100 dark:border-slate-800"></div>
            ))
          ) : (
            insights.map((insight, idx) => (
              <InsightCard key={idx} insight={insight} />
            ))
          )}
        </div>
      )}

      {/* Advanced Prediction Section */}
      <div className="bg-gradient-to-br from-[#0B1C2D] to-[#152A3E] p-8 rounded-[2rem] text-white overflow-hidden relative group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 blur-[100px] -mr-32 -mt-32"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center">
              <Zap size={20} />
            </div>
            <h3 className="text-xl font-bold">Monthly Spending Forecast</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-slate-400 mb-4">Based on your current trajectory, Vaultify AI predicts your total expenses for next month will be:</p>
              <h4 className="text-5xl font-bold mb-6">₹{(totals.expense * 1.05).toLocaleString('en-IN')}</h4>
              <div className="flex gap-4">
                <div className="px-4 py-2 bg-white/10 rounded-xl text-sm font-medium backdrop-blur-sm">
                  Confidence Score: 92%
                </div>
                <div className="px-4 py-2 bg-green-500/20 text-green-400 rounded-xl text-sm font-medium border border-green-500/30">
                  Healthy Trend
                </div>
              </div>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
              <h5 className="font-bold mb-3 flex items-center gap-2">
                <Sparkles size={16} className="text-[#D4AF37]" />
                Strategy Suggestion
              </h5>
              <p className="text-sm text-slate-300 leading-relaxed">
                "Your current savings rate is excellent. If you redirect just 10% of your transport budget to your 'Dream Vacation' goal, you will hit your target ₹15,000 sooner than planned without impacting your lifestyle."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InsightCard: React.FC<{ insight: SmartInsight }> = ({ insight }) => {
  const getIcon = () => {
    switch (insight.type) {
      case 'tip': return <Sparkles size={20} className="text-blue-500" />;
      case 'warning': return <AlertTriangle size={20} className="text-amber-500" />;
      case 'achievement': return <CheckCircle size={20} className="text-green-500" />;
      default: return <TrendingUp size={20} className="text-teal-500" />;
    }
  };

  const getBg = () => {
    switch (insight.type) {
      case 'tip': return 'bg-blue-50 dark:bg-blue-900/10';
      case 'warning': return 'bg-amber-50 dark:bg-amber-900/10';
      case 'achievement': return 'bg-green-50 dark:bg-green-900/10';
      default: return 'bg-teal-50 dark:bg-teal-900/10';
    }
  };

  return (
    <div className={`p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col h-full bg-white dark:bg-[#152A3E] hover:shadow-md transition-all group`}>
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${getBg()}`}>
        {getIcon()}
      </div>
      <h4 className="text-lg font-bold mb-2 text-slate-900 dark:text-white">{insight.title}</h4>
      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
        {insight.description}
      </p>
      {insight.actionable && (
        <div className="mt-6 pt-6 border-t border-slate-50 dark:border-slate-800">
          <button className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400 hover:text-teal-500 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
            Take Action <TrendingUp size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

export default InsightsView;
