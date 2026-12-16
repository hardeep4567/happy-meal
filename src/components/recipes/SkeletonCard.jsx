export default function SkeletonCard({ index = 0 }) {
  return (
    <div
      className="overflow-hidden rounded-[1.45rem] border border-rule bg-white/60"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="shimmer aspect-[4/3] w-full" />
      <div className="space-y-3 px-5 pb-6 pt-5">
        <div className="shimmer h-2.5 w-24 rounded-full" />
        <div className="shimmer h-5 w-4/5 rounded-full" />
        <div className="shimmer h-5 w-2/5 rounded-full" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 6, columns = 3 }) {
  const gridClass =
    columns === 4
      ? "grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : "grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={gridClass} aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} index={index} />
      ))}
    </div>
  );
}
