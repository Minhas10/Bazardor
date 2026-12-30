// Skeleton that matches the real product details layout.
export default function ProductLoading() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4">
      <div className="h-4 w-64 animate-pulse rounded bg-base-300" />

      <div className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 animate-pulse rounded-xl bg-base-300" />
          <div className="flex flex-col gap-2">
            <div className="h-8 w-64 animate-pulse rounded bg-base-300" />
            <div className="h-4 w-40 animate-pulse rounded bg-base-300" />
            <div className="h-4 w-72 animate-pulse rounded bg-base-300" />
          </div>
        </div>
        <div className="h-28 w-40 animate-pulse rounded-xl bg-base-300" />
      </div>

      <div className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-5">
        <div className="flex flex-col gap-3">
          <div className="h-5 w-44 animate-pulse rounded bg-base-300" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-xl border border-line bg-surface"
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="h-5 w-56 animate-pulse rounded bg-base-300" />
          <div className="flex flex-col gap-3 rounded-xl border border-line p-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-4 w-full animate-pulse rounded bg-base-300" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
