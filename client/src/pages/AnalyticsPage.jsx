import { useState, useEffect } from 'react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import { analyticsService } from '../services/analyticsService';
import { useAuth } from '../context/AuthContext';
import { CATEGORY_CHART_COLORS, formatCurrency } from '../utils/constants';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-dark-800 border border-white/10 rounded-xl p-3 shadow-xl">
        <p className="text-gray-400 text-xs mb-2">{label}</p>
        {payload.map((entry, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-gray-300">{entry.name}:</span>
            <span className="font-semibold text-white">₹{entry.value?.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const StatCard = ({ label, value, color = 'text-white' }) => (
  <div className="glass-card p-4 text-center">
    <p className="text-xs text-gray-400 mb-2">{label}</p>
    <p className={`text-lg font-bold ${color}`}>{value}</p>
  </div>
);

const AnalyticsPage = () => {
  const { user } = useAuth();
  const symbol = user?.currencySymbol || '₹';

  const [monthlyData, setMonthlyData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [months, setMonths] = useState(6);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [monthlyRes, catRes, summaryRes] = await Promise.all([
          analyticsService.getMonthlyTrend({ months }),
          analyticsService.getCategories(),
          analyticsService.getSummary(),
        ]);
        setMonthlyData(monthlyRes.data.data);
        setCategories(catRes.data.data);
        setSummary(summaryRes.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [months]);

  const totalIncome = monthlyData.reduce((s, d) => s + (d.income || 0), 0);
  const totalExpenses = monthlyData.reduce((s, d) => s + (d.expenses || 0), 0);
  const avgMonthlyExpense = monthlyData.length ? Math.round(totalExpenses / monthlyData.length) : 0;
  const topCategory = categories[0];

  return (
    <DashboardLayout>
      <div className="page-container">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Analytics</h1>
            <p className="text-gray-400 text-sm mt-1">Deep dive into your spending patterns</p>
          </div>
          <div className="flex bg-dark-800 rounded-xl p-1">
            {[3, 6, 12].map((m) => (
              <button
                key={m}
                onClick={() => setMonths(m)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  months === m ? 'bg-primary-500 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {m}M
              </button>
            ))}
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatCard label="Total Income" value={formatCurrency(totalIncome, symbol)} color="text-accent-400" />
          <StatCard label="Total Expenses" value={formatCurrency(totalExpenses, symbol)} color="text-danger-400" />
          <StatCard label="Avg Monthly Spend" value={formatCurrency(avgMonthlyExpense, symbol)} color="text-primary-400" />
          <StatCard label="Top Category" value={topCategory?.category || 'N/A'} color="text-warning-400" />
        </div>

        {/* Income vs Expenses Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Income vs Expenses Trend</CardTitle>
            <span className="text-xs text-gray-400">Last {months} months</span>
          </CardHeader>
          {loading ? (
            <div className="h-64 shimmer rounded-xl" />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="incomeGrad2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="expenseGrad2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '12px', color: '#9ca3af' }} />
                  <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2.5} fill="url(#incomeGrad2)" name="Income" />
                  <Area type="monotone" dataKey="expenses" stroke="#6366f1" strokeWidth={2.5} fill="url(#expenseGrad2)" name="Expenses" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        {/* Category + Bar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Category Pie */}
          <Card>
            <CardHeader>
              <CardTitle>Expense Categories</CardTitle>
              <span className="text-xs text-gray-400">This month</span>
            </CardHeader>
            {loading ? (
              <div className="h-64 shimmer rounded-xl" />
            ) : categories.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-gray-500 text-sm">No expense data</div>
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categories} cx="50%" cy="50%" innerRadius={55} outerRadius={90} dataKey="amount" nameKey="category" paddingAngle={3}>
                      {categories.map((_, i) => <Cell key={i} fill={CATEGORY_CHART_COLORS[i % CATEGORY_CHART_COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(val) => [`₹${val.toLocaleString()}`, '']} contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                    <Legend formatter={(val) => <span className="text-gray-300 text-xs">{val}</span>} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </Card>

          {/* Monthly Bar Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Comparison</CardTitle>
              <span className="text-xs text-gray-400">Income vs Expense</span>
            </CardHeader>
            {loading ? (
              <div className="h-64 shimmer rounded-xl" />
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: '12px', color: '#9ca3af' }} />
                    <Bar dataKey="income" fill="#10b981" name="Income" radius={[4,4,0,0]} />
                    <Bar dataKey="expenses" fill="#6366f1" name="Expenses" radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </Card>
        </div>

        {/* Category breakdown table */}
        {categories.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Category Breakdown</CardTitle>
            </CardHeader>
            <div className="space-y-3">
              {categories.map((cat, i) => (
                <div key={cat.category} className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: CATEGORY_CHART_COLORS[i % CATEGORY_CHART_COLORS.length] }} />
                  <span className="text-sm text-gray-300 flex-1">{cat.category}</span>
                  <div className="flex-1 hidden sm:block">
                    <div className="h-1.5 bg-dark-900 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${cat.percentage}%`, backgroundColor: CATEGORY_CHART_COLORS[i % CATEGORY_CHART_COLORS.length] }} />
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-white w-24 text-right">{symbol}{cat.amount.toLocaleString()}</span>
                  <span className="text-xs text-gray-500 w-10 text-right">{cat.percentage}%</span>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsPage;
