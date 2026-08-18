import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingDown, DollarSign, Tag, Calendar, CreditCard, FileText, StickyNote } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import { transactionService } from '../services/transactionService';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { EXPENSE_CATEGORIES, PAYMENT_METHODS } from '../utils/constants';

const AddExpensePage = () => {
  const navigate = useNavigate();
  const { success, error } = useToast();
  const { user } = useAuth();
  const symbol = user?.currencySymbol || '₹';

  const [form, setForm] = useState({
    amount: '',
    description: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'Cash',
    note: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.amount || parseFloat(form.amount) <= 0) newErrors.amount = 'Enter a valid amount';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    if (!form.category) newErrors.category = 'Select a category';
    if (!form.date) newErrors.date = 'Date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await transactionService.create({ ...form, type: 'expense', amount: parseFloat(form.amount) });
      success(`Expense of ${symbol}${parseFloat(form.amount).toLocaleString()} added successfully!`);
      navigate('/dashboard');
    } catch (err) {
      error(err.response?.data?.message || 'Failed to add expense');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  return (
    <DashboardLayout>
      <div className="page-container max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 glass-card p-5 bg-gradient-to-r from-danger-600/20 to-rose-600/20 border-danger-500/20">
          <div className="w-12 h-12 rounded-xl gradient-danger flex items-center justify-center shadow-glow-danger">
            <TrendingDown className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Add Expense</h1>
            <p className="text-gray-400 text-sm">Track where your money is going</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Expense Details</CardTitle>
          </CardHeader>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Amount */}
            <Input
              label={`Amount (${symbol})`}
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={form.amount}
              onChange={handleChange}
              error={errors.amount}
              icon={<DollarSign className="w-4 h-4" />}
            />

            {/* Description */}
            <Input
              label="Description"
              name="description"
              type="text"
              placeholder="What did you spend on?"
              value={form.description}
              onChange={handleChange}
              error={errors.description}
              icon={<FileText className="w-4 h-4" />}
            />

            {/* Category Grid */}
            <div className="space-y-1.5">
              <label className="input-label">Category</label>
              <div className="grid grid-cols-4 gap-2">
                {EXPENSE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => { setForm((p) => ({ ...p, category: cat.name })); setErrors((p) => ({ ...p, category: '' })); }}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all text-center ${
                      form.category === cat.name
                        ? `${cat.bg} border-current ${cat.text} shadow-sm`
                        : 'border-white/10 bg-dark-900/30 text-gray-400 hover:border-white/20 hover:text-gray-300'
                    }`}
                  >
                    <span className="text-base">{cat.name === 'Food' ? '🍕' : cat.name === 'Transportation' ? '🚗' : cat.name === 'Education' ? '📚' : cat.name === 'Shopping' ? '🛍️' : cat.name === 'Entertainment' ? '🎮' : cat.name === 'Bills' ? '📄' : cat.name === 'Health' ? '❤️' : '📦'}</span>
                    <span className="text-xs font-medium leading-tight">{cat.name}</span>
                  </button>
                ))}
              </div>
              {errors.category && <p className="text-danger-400 text-xs font-medium">{errors.category}</p>}
            </div>

            {/* Date & Payment Method */}
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                error={errors.date}
                icon={<Calendar className="w-4 h-4" />}
              />
              <Select
                label="Payment Method"
                name="paymentMethod"
                value={form.paymentMethod}
                onChange={handleChange}
              >
                {PAYMENT_METHODS.map((m) => (
                  <option key={m} value={m} className="bg-dark-800">{m}</option>
                ))}
              </Select>
            </div>

            {/* Note */}
            <div className="space-y-1.5">
              <label className="input-label">Note (Optional)</label>
              <textarea
                name="note"
                value={form.note}
                onChange={handleChange}
                placeholder="Any additional details..."
                rows={3}
                className="input-field resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="secondary"
                className="flex-1"
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="danger"
                className="flex-1"
                loading={loading}
              >
                Add Expense
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AddExpensePage;
