export default function Loader() {
  return (
    <div className="glass-card rounded-2xl shadow-xl p-8 max-w-md mx-auto mt-10 animate-pulse">
      {/* Avatar skeleton */}
      <div className="flex flex-col items-center gap-4 mb-6">
        <div className="skeleton-shimmer w-28 h-28 rounded-full" />
        <div className="skeleton-shimmer h-5 w-40 rounded-lg" />
        <div className="skeleton-shimmer h-4 w-28 rounded-lg" />
      </div>

      {/* Bio skeleton */}
      <div className="space-y-2 mb-6">
        <div className="skeleton-shimmer h-3 w-full rounded" />
        <div className="skeleton-shimmer h-3 w-4/5 rounded mx-auto" />
      </div>

      {/* Stats skeleton */}
      <div className="flex justify-around">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className="skeleton-shimmer h-5 w-12 rounded" />
            <div className="skeleton-shimmer h-3 w-16 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
