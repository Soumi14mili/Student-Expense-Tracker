import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import BudgetCard from '../components/budget/BudgetCard';
import EmptyState from '../components/ui/EmptyState';
import { SkeletonCard } from '../components/ui/SkeletonLoader';
import { budgetService } from '../services/budgetService';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { EXPENSE_CATEGORIES, MONTHS } from '../utils/constants';

const BudgetsPage = () => {
  const { user } = useAuth();
  const { success, error } = useToast();
  const symbol = user?.currencySymbol || '₹';

  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  const [form, setForm] = useState({ category: '', amount: '' });
  const [formErrors, setFormErrors] = useState({});

  const fetchBudgets = async () => {
    setLoading(true);
    try {
      const res = await budgetService.getAll({ month: selectedMonth, year: selectedYear });
      setBudgets(res.data.data);
    } catch {
      error('Failed to load budgets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBudgets(); }, [selectedMonth, selectedYear]);

  const openAdd = () => {
    setEditTarget(null);
    setForm({ category: '', amount: '' });
    setFormErrors({});
    setIsFormOpen(true);
  };

  const openEdit = (budget) => {
    setEditTarget(budget);
    setForm({ category: budget.category, amount: budget.amount });
    setFormErrors({});
    setIsFormOpen(true);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.category) newErrors.category = 'Select a category';
    if (!form.amount || parseFloat(form.amount) <= 0) newErrors.amount = 'Enter a valid amount';
    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setFormLoading(true);
    try {
      if (editTarget) {
        await budgetService.update(editTarget._id, { amount: parseFloat(form.amount) });
        success('Budget updated!');
      } else {
        await budgetService.create({ ...form, amount: parseFloat(form.amount), month: selectedMonth, year: selectedYear });
        success('Budget set!');
      }
      setIsFormOpen(false);
      fetchBudgets();
    } catch (err) {
      error(err.response?.data?.message || 'Failed to save budget');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await budgetService.delete(deleteTarget._id);
      success('Budget deleted');
      setDeleteTarget(null);
      fetchBudgets();
    } catch {
      error('Failed to delete');
    } finally {
      setDeleteLoading(false);
    }
  };

  const totalBudgeted = budgets.reduce((s, b) => s + b.amount, 0);
  const totalSpent = budgets.reduce((s, b) => s + (b.spent || 0), 0);

  const years = [now.getFullYear() - 1, now.getFullYear(), now.getFullYear() + 1];

  return (
    <DashboardLayout>
      <div className="page-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Budget Manager</h1>
            <p className="text-gray-400 text-sm mt-1">Set and track your monthly spending limits</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={selectedMonth} onChange={(e) => setSelectedMonth(parseInt(e.target.value))} className="w-36">
              {MONTHS.map((m, i) => <option key={i} value={i + 1} className="bg-dark-800">{m}</option>)}
            </Select>
            <Select value={selectedYear} onChange={(e) => setSelectedYear(parseInt(e.target.value))} className="w-24">
              {years.map((y) => <option key={y} value={y} className="bg-dark-800">{y}</option>)}
            </Select>
            <Button variant="primary" icon={<Plus className="w-4 h-4" />} onClick={openAdd}>Add Budget</Button>
          </div>
        </div>

        {/* Summary */}
        {budgets.length > 0 && (
          <div className="grid grid-cols-3 gap-4">
            <Card className="text-center py-4">
              <p className="text-xs text-gray-400 mb-1">Total Budgeted</p>
              <p className="text-xl font-bold text-white">{symbol}{totalBudgeted.toLocaleString()}</p>
            </Card>
            <Card className="text-center py-4">
              <p className="text-xs text-gray-400 mb-1">Total Spent</p>
              <p className="text-xl font-bold text-danger-400">{symbol}{totalSpent.toLocaleString()}</p>
            </Card>
            <Card className="text-center py-4">
              <p className="text-xs text-gray-400 mb-1">Remaining</p>
              <p className={`text-xl font-bold ${totalBudgeted - totalSpent >= 0 ? 'text-accent-400' : 'text-danger-400'}`}>
                {symbol}{Math.abs(totalBudgeted - totalSpent).toLocaleString()}
              </p>
            </Card>
          </div>
        )}

        {/* Budget Cards */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : budgets.length === 0 ? (
          <EmptyState
            title="No budgets set"
            description={`Set budgets for ${MONTHS[selectedMonth - 1]} ${selectedYear} to track your spending.`}
            action={<Button variant="primary" icon={<Plus className="w-4 h-4" />} onClick={openAdd}>Create Budget</Button>}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {budgets.map((budget) => (
              <BudgetCard key={budget._id} budget={budget} symbol={symbol} onEdit={openEdit} onDelete={setDeleteTarget} />
            ))}
          </div>
        )}

        {/* Add/Edit Modal */}
        <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title={editTarget ? 'Edit Budget' : 'Set Budget'}>
          <form onSubmit={handleSubmit} className="space-y-4">
            {!editTarget && (
              <Select label="Category" value={form.category} onChange={(e) => { setForm((p) => ({ ...p, category: e.target.value })); setFormErrors((p) => ({ ...p, category: '' })); }} error={formErrors.category}>
                <option value="" className="bg-dark-800">Select category...</option>
                {EXPENSE_CATEGORIES.map((c) => <option key={c.name} value={c.name} className="bg-dark-800">{c.name}</option>)}
              </Select>
            )}
            <Input
              label={`Monthly Budget (${symbol})`}
              type="number"
              min="1"
              step="1"
              placeholder="e.g. 4000"
              value={form.amount}
              onChange={(e) => { setForm((p) => ({ ...p, amount: e.target.value })); setFormErrors((p) => ({ ...p, amount: '' })); }}
              error={formErrors.amount}
            />
            <div className="flex gap-3">
              <Button type="button" variant="secondary" className="flex-1" onClick={() => setIsFormOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary" className="flex-1" loading={formLoading}>
                {editTarget ? 'Update Budget' : 'Set Budget'}
              </Button>
            </div>
          </form>
        </Modal>

        <ConfirmDialog
          isOpen={!!deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          title="Delete Budget"
          message={`Delete the budget for ${deleteTarget?.category}?`}
          loading={deleteLoading}
        />
      </div>
    </DashboardLayout>
  );
};

export default BudgetsPage;
