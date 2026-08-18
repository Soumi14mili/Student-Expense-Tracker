import { useState, useEffect, useCallback } from 'react';
import * as LucideIcons from 'lucide-react';
import { Search, Filter, Trash2, Edit2, Download, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import EmptyState from '../components/ui/EmptyState';
import { SkeletonRow } from '../components/ui/SkeletonLoader';
import { transactionService } from '../services/transactionService';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { getCategoryConfig, formatCurrency, formatDate, EXPENSE_CATEGORIES, INCOME_CATEGORIES, PAYMENT_METHODS } from '../utils/constants';

const ALL_CATS = ['all', ...EXPENSE_CATEGORIES.map(c => c.name), ...INCOME_CATEGORIES.map(c => c.name)];

const TransactionRow = ({ txn, symbol, onEdit, onDelete }) => {
  const config = getCategoryConfig(txn.category);
  const Icon = LucideIcons[config.icon] || LucideIcons.MoreHorizontal;
  const isIncome = txn.type === 'income';

  return (
    <div className="flex items-center gap-4 py-3.5 border-b border-white/5 last:border-0 hover:bg-white/2 rounded-lg px-2 -mx-2 transition-colors group">
      <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-5 h-5 ${config.text}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-white text-sm truncate">{txn.description}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-gray-500">{txn.category}</span>
          <span className="text-gray-700">•</span>
          <span className="text-xs text-gray-500">{txn.paymentMethod}</span>
          <span className="text-gray-700">•</span>
          <span className="text-xs text-gray-500">{formatDate(txn.date)}</span>
        </div>
      </div>
      <div className={`font-semibold text-sm flex-shrink-0 ${isIncome ? 'amount-income' : 'amount-expense'}`}>
        {isIncome ? '+' : '-'}{formatCurrency(txn.amount, symbol)}
      </div>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={() => onEdit(txn)} className="p-1.5 rounded-lg text-gray-400 hover:text-primary-400 hover:bg-primary-500/10 transition-all">
          <Edit2 className="w-3.5 h-3.5" />
        </button>
        <button onClick={() => onDelete(txn)} className="p-1.5 rounded-lg text-gray-400 hover:text-danger-400 hover:bg-danger-500/10 transition-all">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

const TransactionsPage = () => {
  const { user } = useAuth();
  const { success, error } = useToast();
  const symbol = user?.currencySymbol || '₹';

  const [transactions, setTransactions] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, pages: 1, page: 1 });
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    category: 'all',
    startDate: '',
    endDate: '',
    sort: '-date',
    page: 1,
  });

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [editLoading, setEditLoading] = useState(false);
  const [editForm, setEditForm] = useState({});

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const params = { ...filters, limit: 15 };
      if (filters.search) params.search = filters.search;
      if (filters.type !== 'all') params.type = filters.type;
      if (filters.category !== 'all') params.category = filters.category;
      const res = await transactionService.getAll(params);
      setTransactions(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      error('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(fetchTransactions, 300);
    return () => clearTimeout(timer);
  }, [fetchTransactions]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: key !== 'page' ? 1 : value }));
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await transactionService.delete(deleteTarget._id);
      success('Transaction deleted');
      setDeleteTarget(null);
      fetchTransactions();
    } catch {
      error('Failed to delete');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    try {
      await transactionService.update(editTarget._id, {
        ...editForm,
        amount: parseFloat(editForm.amount),
      });
      success('Transaction updated');
      setEditTarget(null);
      fetchTransactions();
    } catch {
      error('Failed to update');
    } finally {
      setEditLoading(false);
    }
  };

  const openEdit = (txn) => {
    setEditTarget(txn);
    setEditForm({
      amount: txn.amount,
      description: txn.description,
      category: txn.category,
      date: txn.date.split('T')[0],
      paymentMethod: txn.paymentMethod,
      note: txn.note || '',
    });
  };

  const exportCSV = () => {
    const headers = ['Date', 'Type', 'Category', 'Description', 'Amount', 'Payment Method'];
    const rows = transactions.map((t) => [
      formatDate(t.date), t.type, t.category, t.description, t.amount, t.paymentMethod,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    success('CSV exported successfully!');
  };

  return (
    <DashboardLayout>
      <div className="page-container">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Transaction History</h1>
            <p className="text-gray-400 text-sm mt-1">{pagination.total} total transactions</p>
          </div>
          <Button variant="outline" icon={<Download className="w-4 h-4" />} onClick={exportCSV} size="sm">
            Export CSV
          </Button>
        </div>

        {/* Filters */}
        <Card className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Input
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              icon={<Search className="w-4 h-4" />}
            />
            <Select value={filters.type} onChange={(e) => handleFilterChange('type', e.target.value)}>
              <option value="all" className="bg-dark-800">All Types</option>
              <option value="expense" className="bg-dark-800">Expenses</option>
              <option value="income" className="bg-dark-800">Income</option>
            </Select>
            <Select value={filters.category} onChange={(e) => handleFilterChange('category', e.target.value)}>
              <option value="all" className="bg-dark-800">All Categories</option>
              {EXPENSE_CATEGORIES.map((c) => <option key={c.name} value={c.name} className="bg-dark-800">{c.name}</option>)}
              {INCOME_CATEGORIES.map((c) => <option key={c.name} value={c.name} className="bg-dark-800">{c.name}</option>)}
            </Select>
            <Select value={filters.sort} onChange={(e) => handleFilterChange('sort', e.target.value)}>
              <option value="-date" className="bg-dark-800">Newest First</option>
              <option value="date" className="bg-dark-800">Oldest First</option>
              <option value="-amount" className="bg-dark-800">Highest Amount</option>
              <option value="amount" className="bg-dark-800">Lowest Amount</option>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input type="date" label="From" value={filters.startDate} onChange={(e) => handleFilterChange('startDate', e.target.value)} />
            <Input type="date" label="To" value={filters.endDate} onChange={(e) => handleFilterChange('endDate', e.target.value)} />
          </div>
        </Card>

        {/* Transactions List */}
        <Card>
          {loading ? (
            <div className="space-y-1">{[...Array(8)].map((_, i) => <SkeletonRow key={i} />)}</div>
          ) : transactions.length === 0 ? (
            <EmptyState title="No transactions found" description="Try adjusting your filters or add a new transaction." />
          ) : (
            <>
              {transactions.map((txn) => (
                <TransactionRow key={txn._id} txn={txn} symbol={symbol} onEdit={openEdit} onDelete={setDeleteTarget} />
              ))}

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-2">
                  <p className="text-sm text-gray-400">
                    Page {pagination.page} of {pagination.pages}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={pagination.page === 1}
                      onClick={() => handleFilterChange('page', pagination.page - 1)}
                      icon={<ChevronLeft className="w-4 h-4" />}
                    >
                      Prev
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={pagination.page === pagination.pages}
                      onClick={() => handleFilterChange('page', pagination.page + 1)}
                      icon={<ChevronRight className="w-4 h-4" />}
                      iconPosition="right"
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </Card>

        {/* Delete Confirm */}
        <ConfirmDialog
          isOpen={!!deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          title="Delete Transaction"
          message={`Are you sure you want to delete "${deleteTarget?.description}"? This cannot be undone.`}
          loading={deleteLoading}
        />

        {/* Edit Modal */}
        <Modal isOpen={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Transaction" size="md">
          {editTarget && (
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <Input label="Amount" type="number" value={editForm.amount} onChange={(e) => setEditForm((p) => ({ ...p, amount: e.target.value }))} min="0.01" step="0.01" />
              <Input label="Description" type="text" value={editForm.description} onChange={(e) => setEditForm((p) => ({ ...p, description: e.target.value }))} />
              <Select label="Category" value={editForm.category} onChange={(e) => setEditForm((p) => ({ ...p, category: e.target.value }))}>
                {(editTarget.type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES).map((c) => (
                  <option key={c.name} value={c.name} className="bg-dark-800">{c.name}</option>
                ))}
              </Select>
              <Input label="Date" type="date" value={editForm.date} onChange={(e) => setEditForm((p) => ({ ...p, date: e.target.value }))} />
              <Select label="Payment Method" value={editForm.paymentMethod} onChange={(e) => setEditForm((p) => ({ ...p, paymentMethod: e.target.value }))}>
                {PAYMENT_METHODS.map((m) => <option key={m} value={m} className="bg-dark-800">{m}</option>)}
              </Select>
              <div className="flex gap-3">
                <Button type="button" variant="secondary" className="flex-1" onClick={() => setEditTarget(null)}>Cancel</Button>
                <Button type="submit" variant="primary" className="flex-1" loading={editLoading}>Save Changes</Button>
              </div>
            </form>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default TransactionsPage;
