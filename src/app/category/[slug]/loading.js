import { ProductCardSkeleton } from "@/components/Skeletons";

// Skeleton that matches the real category layout.
export default function CategoryLoading() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4">
      <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
        <div className="h-9 w-9 animate-pulse rounded-xl bg-base-300" />
        <div className="flex flex-col gap-2">
          <div className="h-6 w-32 animate-pulse rounded bg-base-300" />
          <div className="h-4 w-56 animate-pulse rounded bg-base-300" />
        </div>
      </div>

      <div className="flex justify-end rounded-2xl border border-line bg-surface p-4">
        <div className="h-10 w-44 animate-pulse rounded-lg bg-base-300" />
      </div>

      <div className="h-4 w-56 animate-pulse rounded bg-base-300" />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(4)].map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
