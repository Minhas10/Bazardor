// Skeletons that match the real layout (SPEC section 11).

export function ProductCardSkeleton() {
  return (
    <div className="min-h-[138px] animate-pulse rounded-2xl border border-line bg-surface p-4">
      <div className="flex items-start gap-3">
        <div className="h-12 w-12 rounded-xl bg-base-300" />
        <div className="flex flex-col gap-2 pt-1">
          <div className="h-4 w-28 rounded bg-base-300" />
          <div className="h-3 w-16 rounded bg-base-300" />
        </div>
      </div>
      <div className="mt-6 flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <div className="h-3 w-16 rounded bg-base-300" />
          <div className="h-5 w-20 rounded bg-base-300" />
        </div>
        <div className="h-5 w-16 rounded-full bg-base-300" />
      </div>
    </div>
  );
}

export function ProductsSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {[...Array(count)].map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function SectionTitleSkeleton() {
  return (
    <div className="h-6 w-52 animate-pulse rounded bg-base-300" />
  );
}
