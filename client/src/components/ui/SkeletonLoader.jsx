export const SkeletonCard = ({ className = '' }) => (
  <div className={`glass-card p-5 ${className}`}>
    <div className="space-y-3">
      <div className="h-4 shimmer rounded-lg w-1/3" />
      <div className="h-8 shimmer rounded-lg w-2/3" />
      <div className="h-3 shimmer rounded-lg w-1/2" />
    </div>
  </div>
);

export const SkeletonRow = ({ className = '' }) => (
  <div className={`flex items-center gap-4 p-4 ${className}`}>
    <div className="w-10 h-10 shimmer rounded-xl flex-shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="h-4 shimmer rounded w-1/3" />
      <div className="h-3 shimmer rounded w-1/4" />
    </div>
    <div className="h-5 shimmer rounded w-20" />
  </div>
);

export const SkeletonChart = ({ className = '' }) => (
  <div className={`glass-card p-5 ${className}`}>
    <div className="h-4 shimmer rounded w-1/4 mb-6" />
    <div className="h-48 shimmer rounded-xl" />
  </div>
);

const SkeletonLoader = ({ type = 'card', count = 1, className = '' }) => {
  const Component = type === 'card' ? SkeletonCard : type === 'row' ? SkeletonRow : SkeletonChart;
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Component key={i} className={className} />
      ))}
    </>
  );
};

export default SkeletonLoader;
