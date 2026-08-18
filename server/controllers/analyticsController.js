const Transaction = require('../models/Transaction');

// @desc    Get dashboard summary
// @route   GET /api/analytics/summary
// @access  Private
const getSummary = async (req, res) => {
  try {
    const now = new Date();
    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const thisMonthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);

    // This month aggregation
    const thisMonthData = await Transaction.aggregate([
      {
        $match: {
          userId: req.user._id,
          date: { $gte: thisMonthStart, $lte: thisMonthEnd },
        },
      },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
        },
      },
    ]);

    // Last month aggregation
    const lastMonthData = await Transaction.aggregate([
      {
        $match: {
          userId: req.user._id,
          date: { $gte: lastMonthStart, $lte: lastMonthEnd },
        },
      },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
        },
      },
    ]);

    // All-time balance
    const allTimeData = await Transaction.aggregate([
      { $match: { userId: req.user._id } },
      { $group: { _id: '$type', total: { $sum: '$amount' } } },
    ]);

    const toMap = (arr) => {
      const map = { income: 0, expense: 0 };
      arr.forEach((item) => (map[item._id] = item.total));
      return map;
    };

    const thisMonth = toMap(thisMonthData);
    const lastMonth = toMap(lastMonthData);
    const allTime = toMap(allTimeData);

    const balance = allTime.income - allTime.expense;
    const monthlyIncome = thisMonth.income;
    const monthlyExpenses = thisMonth.expense;
    const remaining = req.user.monthlyBudget - monthlyExpenses;

    // Calculate percentage changes
    const incomeChange = lastMonth.income
      ? (((monthlyIncome - lastMonth.income) / lastMonth.income) * 100).toFixed(1)
      : 0;
    const expenseChange = lastMonth.expense
      ? (((monthlyExpenses - lastMonth.expense) / lastMonth.expense) * 100).toFixed(1)
      : 0;

    res.json({
      success: true,
      data: {
        balance,
        monthlyIncome,
        monthlyExpenses,
        remaining,
        monthlyBudget: req.user.monthlyBudget,
        incomeChange: parseFloat(incomeChange),
        expenseChange: parseFloat(expenseChange),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get category breakdown
// @route   GET /api/analytics/categories
// @access  Private
const getCategoryBreakdown = async (req, res) => {
  try {
    const { startDate, endDate, month, year } = req.query;
    const now = new Date();

    let start, end;
    if (startDate && endDate) {
      start = new Date(startDate);
      end = new Date(new Date(endDate).setHours(23, 59, 59));
    } else {
      const m = parseInt(month) || now.getMonth() + 1;
      const y = parseInt(year) || now.getFullYear();
      start = new Date(y, m - 1, 1);
      end = new Date(y, m, 0, 23, 59, 59);
    }

    const categories = await Transaction.aggregate([
      {
        $match: {
          userId: req.user._id,
          type: 'expense',
          date: { $gte: start, $lte: end },
        },
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { total: -1 } },
    ]);

    const totalExpense = categories.reduce((sum, c) => sum + c.total, 0);
    const categoriesWithPercent = categories.map((c) => ({
      category: c._id,
      amount: c.total,
      count: c.count,
      percentage: totalExpense ? Math.round((c.total / totalExpense) * 100) : 0,
    }));

    res.json({ success: true, data: categoriesWithPercent, total: totalExpense });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get monthly trend data
// @route   GET /api/analytics/monthly
// @access  Private
const getMonthlyTrend = async (req, res) => {
  try {
    const { months = 6 } = req.query;
    const now = new Date();
    const monthsNum = parseInt(months);
    const startDate = new Date(now.getFullYear(), now.getMonth() - (monthsNum - 1), 1);

    const data = await Transaction.aggregate([
      {
        $match: {
          userId: req.user._id,
          date: { $gte: startDate },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
            type: '$type',
          },
          total: { $sum: '$amount' },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    // Build month labels
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const result = [];

    for (let i = monthsNum - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const month = d.getMonth() + 1;
      const year = d.getFullYear();

      const monthData = { month: monthNames[d.getMonth()], year, income: 0, expenses: 0 };

      data.forEach((item) => {
        if (item._id.month === month && item._id.year === year) {
          if (item._id.type === 'income') monthData.income = item.total;
          if (item._id.type === 'expense') monthData.expenses = item.total;
        }
      });

      result.push(monthData);
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get daily spending for a month
// @route   GET /api/analytics/daily
// @access  Private
const getDailySpending = async (req, res) => {
  try {
    const { month, year } = req.query;
    const now = new Date();
    const m = parseInt(month) || now.getMonth() + 1;
    const y = parseInt(year) || now.getFullYear();
    const start = new Date(y, m - 1, 1);
    const end = new Date(y, m, 0, 23, 59, 59);

    const data = await Transaction.aggregate([
      {
        $match: {
          userId: req.user._id,
          date: { $gte: start, $lte: end },
        },
      },
      {
        $group: {
          _id: {
            day: { $dayOfMonth: '$date' },
            type: '$type',
          },
          total: { $sum: '$amount' },
        },
      },
      { $sort: { '_id.day': 1 } },
    ]);

    const daysInMonth = new Date(y, m, 0).getDate();
    const result = [];

    for (let day = 1; day <= daysInMonth; day++) {
      const dayData = { day, income: 0, expenses: 0 };
      data.forEach((item) => {
        if (item._id.day === day) {
          if (item._id.type === 'income') dayData.income = item.total;
          if (item._id.type === 'expense') dayData.expenses = item.total;
        }
      });
      result.push(dayData);
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get smart insights
// @route   GET /api/analytics/insights
// @access  Private
const getInsights = async (req, res) => {
  try {
    const now = new Date();
    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const thisMonthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);

    const [thisMonthExpenses, lastMonthExpenses, categoryData, allTime] = await Promise.all([
      Transaction.aggregate([
        { $match: { userId: req.user._id, type: 'expense', date: { $gte: thisMonthStart, $lte: thisMonthEnd } } },
        { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } },
      ]),
      Transaction.aggregate([
        { $match: { userId: req.user._id, type: 'expense', date: { $gte: lastMonthStart, $lte: lastMonthEnd } } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),
      Transaction.aggregate([
        { $match: { userId: req.user._id, type: 'expense', date: { $gte: thisMonthStart, $lte: thisMonthEnd } } },
        { $group: { _id: '$category', total: { $sum: '$amount' } } },
        { $sort: { total: -1 } },
        { $limit: 3 },
      ]),
      Transaction.findOne({ userId: req.user._id, type: 'expense' }).sort({ amount: -1 }),
    ]);

    const insights = [];
    const totalThisMonth = thisMonthExpenses[0]?.total || 0;
    const totalLastMonth = lastMonthExpenses[0]?.total || 0;
    const budget = req.user.monthlyBudget;

    // Budget insight
    if (budget > 0) {
      const budgetPercent = Math.round((totalThisMonth / budget) * 100);
      const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      const daysPassed = now.getDate();
      const projectedSpend = (totalThisMonth / daysPassed) * daysInMonth;

      if (projectedSpend > budget) {
        insights.push({
          type: 'warning',
          title: 'Budget Alert',
          message: `At your current spending rate, you'll exceed your ₹${budget.toLocaleString()} budget by ₹${Math.round(projectedSpend - budget).toLocaleString()} this month.`,
        });
      } else if (budgetPercent >= 70) {
        insights.push({
          type: 'caution',
          title: 'Budget Watch',
          message: `You've used ${budgetPercent}% of your monthly budget. ₹${Math.round(budget - totalThisMonth).toLocaleString()} remaining.`,
        });
      } else {
        insights.push({
          type: 'positive',
          title: 'On Track',
          message: `You have ₹${Math.round(budget - totalThisMonth).toLocaleString()} remaining from your monthly budget. Keep it up!`,
        });
      }
    }

    // Month-over-month comparison
    if (totalLastMonth > 0) {
      const change = (((totalThisMonth - totalLastMonth) / totalLastMonth) * 100).toFixed(0);
      if (change > 20) {
        insights.push({
          type: 'warning',
          title: 'Spending Increased',
          message: `You've spent ${change}% more this month compared to last month.`,
        });
      } else if (change < -10) {
        insights.push({
          type: 'positive',
          title: 'Great Savings!',
          message: `You've reduced spending by ${Math.abs(change)}% compared to last month. Excellent financial discipline!`,
        });
      }
    }

    // Highest category
    if (categoryData.length > 0) {
      insights.push({
        type: 'info',
        title: 'Top Spending Category',
        message: `${categoryData[0]._id} is your highest expense this month at ₹${categoryData[0].total.toLocaleString()}.`,
      });
    }

    // Daily average
    const daysPassed = now.getDate();
    const dailyAvg = Math.round(totalThisMonth / daysPassed);
    insights.push({
      type: 'info',
      title: 'Daily Average',
      message: `Your average daily spending this month is ₹${dailyAvg.toLocaleString()}.`,
    });

    res.json({ success: true, data: insights });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getSummary, getCategoryBreakdown, getMonthlyTrend, getDailySpending, getInsights };
