import { getProducts } from "@/lib/api";
import { PRICE_COLORS } from "@/lib/constants";
import ProductCard from "./ProductCard";
import ProductGrid from "./ProductGrid";

function SectionTitle({ dir, children }) {
  const arrow = dir === "up" ? "▲" : "▼";
  return (
    <h2 className="text-xl font-bold">
      <span
        aria-hidden="true"
        style={{ color: PRICE_COLORS[dir] }}
        className="mr-1"
      >
        {arrow}
      </span>
      {children}
    </h2>
  );
}

// The three product sections of the Home page.
// Loaded inside <Suspense>, so the hero shows at once.
export default async function HomeSections() {
  const products = await getProducts();

  // Section A: risers, highest pct first, take 6
  const risers = products
    .filter((product) => product.change.dir === "up")
    .sort((a, b) => b.change.pct - a.change.pct)
    .slice(0, 6);

  // Section B: fallers, biggest drop first, take 6
  const fallers = products
    .filter((product) => product.change.dir === "down")
    .sort((a, b) => a.change.pct - b.change.pct)
    .slice(0, 6);

  const grid =
    "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <section className="flex flex-col gap-4">
        <SectionTitle dir="up">আজ দাম বেড়েছে</SectionTitle>
        <div className={grid}>
          {risers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionTitle dir="down">আজ দাম কমেছে</SectionTitle>
        <div className={grid}>
          {fallers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* scroll-margin-top so the sticky header does not cover the title */}
      <section id="সব-পণ্য" className="scroll-mt-33">
        <ProductGrid products={products} title="সব পণ্য" />
      </section>
    </>
  );
}
