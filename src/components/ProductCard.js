import Link from "next/link";
import { formatChange, toBnNumber, unitLabel } from "@/lib/format";
import { PRICE_COLORS } from "@/lib/constants";

// One shared product card. The whole card is a link to /product/<slug>.
export default function ProductCard({ product }) {
  const color = PRICE_COLORS[product.change.dir];

  return (
    <Link
      href={`/product/${product.slug}`}
      className="flex min-h-[138px] flex-col justify-between gap-4 rounded-2xl border border-line bg-surface p-4 outline-none transition hover:border-brand hover:shadow-md focus-visible:border-brand focus-visible:shadow-md"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-soft text-2xl"
        >
          {product.image}
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-base font-semibold leading-snug">
            {product.nameBn}
          </span>
          <span className="text-xs text-ink/60">
            প্রতি {unitLabel(product.unit)}
          </span>
        </span>
      </div>

      <div className="flex items-end justify-between gap-2">
        <span className="flex flex-col">
          <span className="text-xs text-ink/70">আজকের দাম</span>
          <span className="text-xl font-bold">
            {toBnNumber(product.today)} টাকা
          </span>
        </span>
        <span
          className="rounded-full px-2 py-1 text-xs font-semibold"
          style={{ color, backgroundColor: `${color}1a` }}
        >
          {formatChange(product.change)}
        </span>
      </div>
    </Link>
  );
}
