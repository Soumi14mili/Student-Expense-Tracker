import { TrendingUp, TrendingDown, AlertTriangle, Info, Sparkles } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '../ui/Card';
import { SkeletonCard } from '../ui/SkeletonLoader';

const INSIGHT_CONFIG = {
  positive: {
    icon: TrendingUp,
    color: 'text-accent-400',
    bg: 'bg-accent-500/10',
    border: 'border-accent-500/20',
  },
  warning: {
    icon: AlertTriangle,
    color: 'text-warning-500',
    bg: 'bg-warning-500/10',
    border: 'border-warning-500/20',
  },
  caution: {
    icon: TrendingDown,
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/20',
  },
  info: {
    icon: Info,
    color: 'text-primary-400',
    bg: 'bg-primary-500/10',
    border: 'border-primary-500/20',
  },
};

const InsightItem = ({ insight }) => {
  const config = INSIGHT_CONFIG[insight.type] || INSIGHT_CONFIG.info;
  const Icon = config.icon;

  return (
    <div className={`flex gap-3 p-4 rounded-xl border ${config.bg} ${config.border}`}>
      <div className={`flex-shrink-0 mt-0.5 ${config.color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className={`text-sm font-semibold ${config.color} mb-1`}>{insight.title}</p>
        <p className="text-xs text-gray-400 leading-relaxed">{insight.message}</p>
      </div>
    </div>
  );
};

const InsightCard = ({ insights = [], loading = false }) => {
  return (
    <Card className="col-span-full lg:col-span-1">
      <CardHeader>
        <CardTitle>Smart Insights</CardTitle>
        <Sparkles className="w-5 h-5 text-primary-400" />
      </CardHeader>

      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => <div key={i} className="h-20 shimmer rounded-xl" />)}
        </div>
      ) : insights.length === 0 ? (
        <p className="text-gray-500 text-sm">Add transactions to see insights.</p>
      ) : (
        <div className="space-y-3">
          {insights.map((insight, i) => (
            <InsightItem key={i} insight={insight} />
          ))}
        </div>
      )}
    </Card>
  );
};

export default InsightCard;
