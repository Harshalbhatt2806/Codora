export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-12 sm:px-6 lg:px-8" aria-busy="true">
      <div className="skeleton h-4 w-28" />
      <div className="skeleton h-10 w-2/3 max-w-md" />
      <div className="skeleton h-5 w-full max-w-xl" />
      <div className="grid gap-5 pt-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="surface-card space-y-3 p-5">
            <div className="flex items-center gap-3">
              <div className="skeleton h-11 w-11 rounded-xl" />
              <div className="flex-1 space-y-2">
                <div className="skeleton h-3 w-16" />
                <div className="skeleton h-4 w-32" />
              </div>
            </div>
            <div className="skeleton h-3.5 w-full" />
            <div className="skeleton h-3.5 w-4/5" />
          </div>
        ))}
      </div>
    </div>
  );
}
