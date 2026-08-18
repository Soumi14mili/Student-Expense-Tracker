import { forwardRef } from 'react';

const Input = forwardRef(({
  label,
  error,
  hint,
  icon,
  iconRight,
  className = '',
  containerClass = '',
  ...props
}, ref) => {
  return (
    <div className={`space-y-1.5 ${containerClass}`}>
      {label && (
        <label className="input-label">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          className={`input-field ${icon ? 'pl-10' : ''} ${iconRight ? 'pr-10' : ''} ${
            error ? 'border-danger-500/70 focus:ring-danger-500/50 focus:border-danger-500' : ''
          } ${className}`}
          {...props}
        />
        {iconRight && (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
            {iconRight}
          </div>
        )}
      </div>
      {error && <p className="text-danger-400 text-xs font-medium">{error}</p>}
      {hint && !error && <p className="text-gray-500 text-xs">{hint}</p>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
