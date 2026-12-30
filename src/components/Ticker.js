import { getProducts, isDynamicServerError } from "@/lib/api";
import { formatChange, toBnNumber, unitLabel } from "@/lib/format";
import { PRICE_COLORS } from "@/lib/constants";

function TickerItem({ product }) {
  return (
    <div className="flex h-[37px] shrink-0 items-center gap-2 border-r border-line px-4 text-sm whitespace-nowrap">
      <span aria-hidden="true">{product.image}</span>
      <span>{product.nameBn}</span>
      <span className="text-ink/80">
        {toBnNumber(product.today)} টাকা/{unitLabel(product.unit)}
      </span>
      <span
        className="font-semibold"
        style={{ color: PRICE_COLORS[product.change.dir] }}
      >
        {formatChange(product.change)}
      </span>
    </div>
  );
}

// Price ticker: products whose price changed (flat ones are left out).
// If the API fails, hide the ticker without breaking the page.
export default async function Ticker() {
  let products;

  try {
    products = await getProducts();
  } catch (err) {
    if (isDynamicServerError(err)) throw err;
    return null; // API failure → hide the ticker, keep the page working
  }

  const items = products.filter((product) => product.change.dir !== "flat");
  if (items.length === 0) return null;

  const row = (hidden) => (
    <div className="flex shrink-0" aria-hidden={hidden ? "true" : undefined}>
      {items.map((product, index) => (
        <TickerItem key={`${product.slug}-${index}`} product={product} />
      ))}
    </div>
  );

  return (
    <div
      className="ticker overflow-hidden border-b border-line bg-surface"
      role="region"
      aria-label="আজকের দামের পরিবর্তন"
      tabIndex={0} // keyboard users can focus it to pause the animation
    >
      <div className="ticker-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

// Shown while the ticker data loads.
export function TickerSkeleton() {
  return (
    <div className="h-[37px] overflow-hidden border-b border-line bg-surface">
      <div className="flex h-full animate-pulse items-center gap-6 px-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-3 w-32 shrink-0 rounded bg-base-300" />
        ))}
      </div>
    </div>
  );
}
