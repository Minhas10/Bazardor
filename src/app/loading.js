import { ProductCardSkeleton, SectionTitleSkeleton } from "@/components/Skeletons";

// Home: the hero shows at once; this only appears while the
// route itself is still loading (e.g. during navigation).
export default function HomeLoading() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4">
      <div className="min-h-[283px] animate-pulse rounded-3xl border border-line bg-surface" />

      <div className="flex flex-col gap-10">
        <SectionTitleSkeleton />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
        <SectionTitleSkeleton />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
