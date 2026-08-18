const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');

// @desc    Get all budgets for current month
// @route   GET /api/budgets
// @access  Private
const getBudgets = async (req, res) => {
  try {
    const { month, year } = req.query;
    const currentDate = new Date();
    const targetMonth = parseInt(month) || currentDate.getMonth() + 1;
    const targetYear = parseInt(year) || currentDate.getFullYear();

    const budgets = await Budget.find({
      userId: req.user._id,
      month: targetMonth,
      year: targetYear,
    });

    // Get spending per category for the month
    const startDate = new Date(targetYear, targetMonth - 1, 1);
    const endDate = new Date(targetYear, targetMonth, 0, 23, 59, 59);

    const spending = await Transaction.aggregate([
      {
        $match: {
          userId: req.user._id,
          type: 'expense',
          date: { $gte: startDate, $lte: endDate },
        },
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
        },
      },
    ]);

    const spendingMap = {};
    spending.forEach((s) => (spendingMap[s._id] = s.total));

    const budgetsWithSpending = budgets.map((budget) => ({
      ...budget.toObject(),
      spent: spendingMap[budget.category] || 0,
      remaining: budget.amount - (spendingMap[budget.category] || 0),
      percentage: Math.round(((spendingMap[budget.category] || 0) / budget.amount) * 100),
    }));

    res.json({ success: true, data: budgetsWithSpending });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create or update budget
// @route   POST /api/budgets
// @access  Private
const createBudget = async (req, res) => {
  try {
    const { category, amount, month, year } = req.body;
    const currentDate = new Date();

    const budgetData = {
      userId: req.user._id,
      category,
      amount: parseFloat(amount),
      month: parseInt(month) || currentDate.getMonth() + 1,
      year: parseInt(year) || currentDate.getFullYear(),
    };

    // Upsert: create or update existing
    const budget = await Budget.findOneAndUpdate(
      { userId: req.user._id, category, month: budgetData.month, year: budgetData.year },
      budgetData,
      { new: true, upsert: true, runValidators: true }
    );

    res.status(201).json({ success: true, message: 'Budget saved successfully', data: budget });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update budget
// @route   PUT /api/budgets/:id
// @access  Private
const updateBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({ _id: req.params.id, userId: req.user._id });
    if (!budget) {
      return res.status(404).json({ success: false, message: 'Budget not found' });
    }

    const updated = await Budget.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, message: 'Budget updated successfully', data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete budget
// @route   DELETE /api/budgets/:id
// @access  Private
const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({ _id: req.params.id, userId: req.user._id });
    if (!budget) {
      return res.status(404).json({ success: false, message: 'Budget not found' });
    }
    await budget.deleteOne();
    res.json({ success: true, message: 'Budget deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getBudgets, createBudget, updateBudget, deleteBudget };
