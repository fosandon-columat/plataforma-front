export function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-4 gap-3">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="h-24 rounded-xl bg-slate-200 animate-pulse" />
      ))}
    </div>
  );
}
