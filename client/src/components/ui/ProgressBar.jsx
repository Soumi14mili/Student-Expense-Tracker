const ProgressBar = ({ value = 0, max = 100, className = '' }) => {
  const percentage = Math.min(Math.round((value / max) * 100), 100);

  const getColor = () => {
    if (percentage >= 100) return 'bg-danger-500';
    if (percentage >= 90) return 'bg-danger-400';
    if (percentage >= 70) return 'bg-warning-500';
    return 'bg-gradient-to-r from-primary-500 to-accent-500';
  };

  return (
    <div className={`progress-bar-container ${className}`}>
      <div
        className={`progress-bar-fill ${getColor()}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

export default ProgressBar;
