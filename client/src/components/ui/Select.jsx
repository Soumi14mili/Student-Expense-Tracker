import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

const Select = forwardRef(({ label, error, className = '', containerClass = '', children, ...props }, ref) => {
  return (
    <div className={`space-y-1.5 ${containerClass}`}>
      {label && <label className="input-label">{label}</label>}
      <div className="relative">
        <select
          ref={ref}
          className={`input-field appearance-none pr-10 ${
            error ? 'border-danger-500/70 focus:ring-danger-500/50' : ''
          } ${className}`}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
      {error && <p className="text-danger-400 text-xs font-medium">{error}</p>}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;
