import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import Card, { CardHeader, CardTitle } from '../ui/Card';
import { getCategoryConfig, formatCurrency, formatRelativeDate } from '../../utils/constants';
import { SkeletonRow } from '../ui/SkeletonLoader';
import EmptyState from '../ui/EmptyState';

const TransactionItem = ({ transaction, symbol }) => {
  const config = getCategoryConfig(transaction.category);
  const Icon = LucideIcons[config.icon] || LucideIcons.MoreHorizontal;
  const isIncome = transaction.type === 'income';

  return (
    <div className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0 hover:bg-white/2 rounded-lg px-2 -mx-2 transition-colors">
      <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-5 h-5 ${config.text}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-white text-sm truncate">{transaction.description}</p>
        <p className="text-xs text-gray-400">{transaction.category} • {formatRelativeDate(transaction.date)}</p>
      </div>
      <div className={`font-semibold text-sm flex-shrink-0 ${isIncome ? 'amount-income' : 'amount-expense'}`}>
        {isIncome ? '+' : '-'}{formatCurrency(transaction.amount, symbol)}
      </div>
    </div>
  );
};

const RecentTransactions = ({ transactions = [], loading = false, symbol = '₹' }) => {
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <Link to="/transactions" className="flex items-center gap-1 text-primary-400 hover:text-primary-300 text-sm font-medium transition-colors">
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </CardHeader>

      {loading ? (
        <div className="space-y-1">
          {[...Array(5)].map((_, i) => <SkeletonRow key={i} />)}
        </div>
      ) : transactions.length === 0 ? (
        <EmptyState
          title="No transactions yet"
          description="Start tracking your expenses by adding your first transaction."
        />
      ) : (
        <div>
          {transactions.map((txn) => (
            <TransactionItem key={txn._id} transaction={txn} symbol={symbol} />
          ))}
        </div>
      )}
    </Card>
  );
};

export default RecentTransactions;
