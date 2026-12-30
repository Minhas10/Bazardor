"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import SortControl from "./SortControl";
import { bnToNumber, toBnNumber } from "@/lib/format";

// Sorts a COPY of the array; the original never changes.
// Prices are sorted as numbers (৩০ before ১,৮৫০).
function sortProducts(products, sort) {
  const copy = [...products];

  if (sort === "low-high") {
    copy.sort((a, b) => bnToNumber(a.today) - bnToNumber(b.today));
  } else if (sort === "high-low") {
    copy.sort((a, b) => bnToNumber(b.today) - bnToNumber(a.today));
  }
  // "default" keeps the original API order

  return copy;
}

// Title + sort control + real count + card grid.
// Used by Home (সব পণ্য) and by the category page.
export default function ProductGrid({ products, title, sortInCard = false }) {
  const [sort, setSort] = useState("default");
  const sorted = useMemo(() => sortProducts(products, sort), [products, sort]);

  const sortControl = <SortControl value={sort} onChange={setSort} />;

  return (
    <div className="flex flex-col gap-4">
      {sortInCard ? (
        <div className="flex items-center justify-end rounded-2xl border border-line bg-surface p-4">
          {sortControl}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {title ? (
            <h2 className="text-xl font-bold">{title}</h2>
          ) : (
            <span />
          )}
          {sortControl}
        </div>
      )}

      <p className="text-sm text-ink/70">
        মোট {toBnNumber(products.length)}টি পণ্য দেখানো হচ্ছে
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sorted.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
