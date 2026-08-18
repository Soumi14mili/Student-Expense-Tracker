const Card = ({ children, className = '', hover = false, gradient = false, ...props }) => {
  return (
    <div
      className={`glass-card p-5 shadow-card ${hover ? 'card-hover cursor-pointer' : ''} ${
        gradient ? 'bg-gradient-to-br from-primary-600/20 to-purple-600/20 border-primary-500/20' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`flex items-center justify-between mb-4 ${className}`}>{children}</div>
);

export const CardTitle = ({ children, className = '' }) => (
  <h3 className={`section-title ${className}`}>{children}</h3>
);

export default Card;
