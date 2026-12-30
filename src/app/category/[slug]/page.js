import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategory, getProductsByCategory } from "@/lib/api";
import { toBnNumber } from "@/lib/format";
import ProductGrid from "@/components/ProductGrid";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = await getCategory(slug);
  return { title: category ? category.nameBn : "ক্যাটাগরি" };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;

  // Invalid slug → 404
  const category = await getCategory(slug);
  if (!category) notFound();

  // An invalid category returns [] from the API
  const products = await getProductsByCategory(slug);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4">
      {/* Header card */}
      <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
        <span
          aria-hidden="true"
          className="text-[36px] leading-none"
        >
          {category.icon}
        </span>
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold">{category.nameBn}</h1>
          <p className="text-sm text-ink/70">
            {toBnNumber(products.length)}টি পণ্যের আজকের দাম ও পরিবর্তন
          </p>
        </div>
      </div>

      {products.length === 0 ? (
        // Valid category with no products: friendly style + button
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-surface px-6 py-12 text-center">
          <span aria-hidden="true" className="text-4xl">
            {category.icon}
          </span>
          <p className="text-ink/70">
            এই ক্যাটাগরিতে এখন কোনো পণ্যের দাম পাওয়া যায়নি।
          </p>
          <Link
            href="/"
            className="btn btn-primary border border-brand-border text-on-brand hover:bg-brand-hover"
          >
            হোম পেজে ফিরে যান
          </Link>
        </div>
      ) : (
        <ProductGrid products={products} sortInCard />
      )}
    </div>
  );
}
