import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../../utils/constants';

const SummaryCard = ({
  title,
  amount,
  icon: Icon,
  gradient,
  change,
  changeLabel = 'vs last month',
  symbol = '₹',
  index = 0,
}) => {
  const isPositive = change > 0;
  const isNeutral = change === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="glass-card p-5 card-hover relative overflow-hidden"
    >
      {/* Background gradient orb */}
      <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-20 blur-xl ${gradient}`} />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className={`w-11 h-11 rounded-xl ${gradient} flex items-center justify-center shadow-lg`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          {change !== undefined && (
            <div className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
              isNeutral
                ? 'text-gray-400 bg-gray-500/10'
                : isPositive
                ? 'text-accent-400 bg-accent-500/10'
                : 'text-danger-400 bg-danger-500/10'
            }`}>
              {isNeutral ? (
                <Minus className="w-3 h-3" />
              ) : isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {Math.abs(change)}%
            </div>
          )}
        </div>

        {/* Amount */}
        <div className="mb-1">
          <p className="text-2xl font-bold text-white tracking-tight">
            {formatCurrency(amount, symbol)}
          </p>
        </div>

        {/* Title and change label */}
        <p className="text-sm text-gray-400">{title}</p>
        {change !== undefined && (
          <p className="text-xs text-gray-500 mt-1">{changeLabel}</p>
        )}
      </div>
    </motion.div>
  );
};

export default SummaryCard;
