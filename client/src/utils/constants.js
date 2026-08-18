// Category configuration with colors and icons names
export const EXPENSE_CATEGORIES = [
  { name: 'Food', icon: 'UtensilsCrossed', color: '#f59e0b', bg: 'bg-warning-500/15', text: 'text-warning-400' },
  { name: 'Transportation', icon: 'Car', color: '#6366f1', bg: 'bg-primary-500/15', text: 'text-primary-400' },
  { name: 'Education', icon: 'BookOpen', color: '#3b82f6', bg: 'bg-blue-500/15', text: 'text-blue-400' },
  { name: 'Shopping', icon: 'ShoppingBag', color: '#ec4899', bg: 'bg-pink-500/15', text: 'text-pink-400' },
  { name: 'Entertainment', icon: 'Gamepad2', color: '#a855f7', bg: 'bg-purple-500/15', text: 'text-purple-400' },
  { name: 'Bills', icon: 'FileText', color: '#ef4444', bg: 'bg-danger-500/15', text: 'text-danger-400' },
  { name: 'Health', icon: 'Heart', color: '#10b981', bg: 'bg-accent-500/15', text: 'text-accent-400' },
  { name: 'Other', icon: 'MoreHorizontal', color: '#6b7280', bg: 'bg-gray-500/15', text: 'text-gray-400' },
];

export const INCOME_CATEGORIES = [
  { name: 'Pocket Money', icon: 'Wallet', color: '#10b981', bg: 'bg-accent-500/15', text: 'text-accent-400' },
  { name: 'Scholarship', icon: 'GraduationCap', color: '#3b82f6', bg: 'bg-blue-500/15', text: 'text-blue-400' },
  { name: 'Part-time Job', icon: 'Briefcase', color: '#6366f1', bg: 'bg-primary-500/15', text: 'text-primary-400' },
  { name: 'Freelancing', icon: 'Laptop', color: '#a855f7', bg: 'bg-purple-500/15', text: 'text-purple-400' },
  { name: 'Gift', icon: 'Gift', color: '#ec4899', bg: 'bg-pink-500/15', text: 'text-pink-400' },
  { name: 'Income Other', icon: 'Plus', color: '#6b7280', bg: 'bg-gray-500/15', text: 'text-gray-400' },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export const PAYMENT_METHODS = ['Cash', 'UPI', 'Debit Card', 'Credit Card', 'Bank Transfer', 'Other'];

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
];

export const CATEGORY_CHART_COLORS = [
  '#6366f1', '#10b981', '#f59e0b', '#ef4444',
  '#a855f7', '#ec4899', '#3b82f6', '#6b7280',
];

// Format currency
export const formatCurrency = (amount, symbol = '₹') => {
  if (amount === undefined || amount === null) return `${symbol}0`;
  return `${symbol}${Math.abs(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
};

// Format date
export const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

// Format relative date
export const formatRelativeDate = (date) => {
  const d = new Date(date);
  const now = new Date();
  const diffTime = Math.abs(now - d);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return formatDate(date);
};

// Get category config
export const getCategoryConfig = (categoryName) => {
  return (
    ALL_CATEGORIES.find((c) => c.name === categoryName) || {
      name: categoryName,
      icon: 'MoreHorizontal',
      color: '#6b7280',
      bg: 'bg-gray-500/15',
      text: 'text-gray-400',
    }
  );
};

// Month names
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];
