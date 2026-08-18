import { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { Edit2, Trash2, AlertTriangle } from 'lucide-react';
import ProgressBar from '../ui/ProgressBar';
import { getCategoryConfig, formatCurrency } from '../../utils/constants';

const BudgetCard = ({ budget, symbol = '₹', onEdit, onDelete }) => {
  const { category, amount, spent = 0, remaining = 0, percentage = 0 } = budget;
  const config = getCategoryConfig(category);
  const Icon = LucideIcons[config.icon] || LucideIcons.MoreHorizontal;

  const getStatusColor = () => {
    if (percentage >= 100) return 'text-danger-400';
    if (percentage >= 90) return 'text-danger-300';
    if (percentage >= 70) return 'text-warning-400';
    return 'text-accent-400';
  };

  const getStatusBadge = () => {
    if (percentage >= 100) return { text: 'Exceeded', class: 'bg-danger-500/15 text-danger-400 border-danger-500/30' };
    if (percentage >= 90) return { text: 'Critical', class: 'bg-danger-500/10 text-danger-300 border-danger-400/20' };
    if (percentage >= 70) return { text: 'Warning', class: 'bg-warning-500/10 text-warning-400 border-warning-500/20' };
    return { text: 'On Track', class: 'bg-accent-500/10 text-accent-400 border-accent-500/20' };
  };

  const status = getStatusBadge();

  return (
    <div className="glass-card p-5 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center`}>
            <Icon className={`w-5 h-5 ${config.text}`} />
          </div>
          <div>
            <h4 className="font-semibold text-white text-sm">{category}</h4>
            <span className={`badge border ${status.class} text-xs`}>{status.text}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(budget)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-primary-400 hover:bg-primary-500/10 transition-all"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(budget)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-danger-400 hover:bg-danger-500/10 transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-2 mb-3">
        <div className="flex justify-between text-xs">
          <span className="text-gray-400">Spent</span>
          <span className={`font-semibold ${getStatusColor()}`}>{percentage}%</span>
        </div>
        <ProgressBar value={spent} max={amount} />
      </div>

      {/* Amounts */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-xs text-gray-500 mb-1">Budget</p>
          <p className="text-sm font-semibold text-white">{formatCurrency(amount, symbol)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Spent</p>
          <p className="text-sm font-semibold text-danger-400">{formatCurrency(spent, symbol)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Left</p>
          <p className={`text-sm font-semibold ${remaining >= 0 ? 'text-accent-400' : 'text-danger-400'}`}>
            {formatCurrency(Math.abs(remaining), symbol)}
          </p>
        </div>
      </div>

      {percentage >= 70 && (
        <div className={`mt-3 flex items-center gap-2 text-xs p-2 rounded-lg ${
          percentage >= 100 ? 'bg-danger-500/10 text-danger-400' : 'bg-warning-500/10 text-warning-400'
        }`}>
          <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>
            {percentage >= 100
              ? `Exceeded by ${formatCurrency(Math.abs(remaining), symbol)}`
              : `Only ${formatCurrency(remaining, symbol)} remaining`}
          </span>
        </div>
      )}
    </div>
  );
};

export default BudgetCard;
