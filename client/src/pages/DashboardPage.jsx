import { useState, useEffect } from 'react';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import SummaryCard from '../components/dashboard/SummaryCard';
import SpendingChart from '../components/dashboard/SpendingChart';
import CategoryPieChart from '../components/dashboard/CategoryPieChart';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import InsightCard from '../components/dashboard/InsightCard';
import { analyticsService } from '../services/analyticsService';
import { transactionService } from '../services/transactionService';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { user } = useAuth();
  const symbol = user?.currencySymbol || '₹';

  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [summaryRes, categoriesRes, monthlyRes, txnRes, insightsRes] = await Promise.all([
          analyticsService.getSummary(),
          analyticsService.getCategories(),
          analyticsService.getMonthlyTrend({ months: 6 }),
          transactionService.getAll({ limit: 7, sort: '-date' }),
          analyticsService.getInsights(),
        ]);
        setSummary(summaryRes.data.data);
        setCategories(categoriesRes.data.data);
        setMonthlyData(monthlyRes.data.data);
        setTransactions(txnRes.data.data);
        setInsights(insightsRes.data.data);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const summaryCards = [
    {
      title: 'Total Balance',
      amount: summary?.balance ?? 0,
      icon: Wallet,
      gradient: 'gradient-primary',
      change: null,
      symbol,
    },
    {
      title: 'Monthly Income',
      amount: summary?.monthlyIncome ?? 0,
      icon: TrendingUp,
      gradient: 'gradient-success',
      change: summary?.incomeChange,
      symbol,
    },
    {
      title: 'Monthly Expenses',
      amount: summary?.monthlyExpenses ?? 0,
      icon: TrendingDown,
      gradient: 'gradient-danger',
      change: summary?.expenseChange,
      symbol,
    },
    {
      title: 'Remaining Budget',
      amount: summary?.remaining ?? 0,
      icon: PiggyBank,
      gradient: 'gradient-warning',
      change: null,
      changeLabel: `of ${symbol}${(summary?.monthlyBudget ?? 0).toLocaleString()} budget`,
      symbol,
    },
  ];

  return (
    <DashboardLayout>
      <div className="page-container">
        {/* Welcome banner */}
        <div className="glass-card p-5 bg-gradient-to-r from-primary-600/20 to-purple-600/20 border-primary-500/20">
          <h2 className="text-xl font-bold text-white">
            Welcome back, {user?.name?.split(' ')[0] || 'Student'}! 👋
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Here's your financial overview for {new Date().toLocaleString('en-IN', { month: 'long', year: 'numeric' })}.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryCards.map((card, i) => (
            <SummaryCard key={card.title} {...card} index={i} />
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <SpendingChart data={monthlyData} loading={loading} />
          </div>
          <CategoryPieChart data={categories} loading={loading} />
        </div>

        {/* Insights + Recent Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <InsightCard insights={insights} loading={loading} />
          <div className="lg:col-span-2">
            <RecentTransactions transactions={transactions} loading={loading} symbol={symbol} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
