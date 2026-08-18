import { Loader2 } from 'lucide-react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  className = '',
  ...props
}) => {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    danger: 'btn-danger',
    ghost: 'btn-ghost',
    outline: 'border border-primary-500/50 text-primary-400 hover:bg-primary-500/10 font-semibold py-2.5 px-6 rounded-xl transition-all duration-200',
    success: 'bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-400 hover:to-accent-500 text-white font-semibold py-2.5 px-6 rounded-xl transition-all duration-200',
  };

  const sizes = {
    sm: 'text-sm py-2 px-4',
    md: 'text-sm',
    lg: 'text-base py-3 px-8',
    xl: 'text-lg py-4 px-10',
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 ${variants[variant]} ${sizes[size]} ${className} ${
        disabled || loading ? 'opacity-60 cursor-not-allowed pointer-events-none' : ''
      }`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>
      )}
      {children}
      {!loading && icon && iconPosition === 'right' && <span className="flex-shrink-0">{icon}</span>}
    </button>
  );
};

export default Button;
