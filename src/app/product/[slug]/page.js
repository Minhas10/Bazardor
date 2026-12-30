import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { getProductBySlug } from "@/lib/api";
import { formatChange, toBnNumber, unitLabel } from "@/lib/format";
import { PRICE_COLORS, SUMMARY_COLORS } from "@/lib/constants";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return { title: product ? product.nameBn : "পণ্য" };
}

function SummarySentence({ product }) {
  const diff = product.today - product.yesterday;

  if (diff > 0) {
    return (
      <>
        গতকালের তুলনায় আজ দাম বেড়েছে · {toBnNumber(diff)} টাকা
      </>
    );
  }
  if (diff < 0) {
    return (
      <>
        গতকালের তুলনায় আজ দাম কমেছে · {toBnNumber(Math.abs(diff))} টাকা
      </>
    );
  }
  return <>গতকালের তুলনায় আজ দাম অপরিবর্তিত</>;
}

function SummaryBox({ label, value, color, note }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-line bg-surface p-4">
      <span className="text-xs text-ink/70">{label}</span>
      <span className="text-2xl font-bold" style={{ color }}>
        {value}
      </span>
      <span className="text-xs text-ink/70">{note}</span>
    </div>
  );
}

export default async function ProductPage({ params }) {
  const { slug } = await params;

  // 1) Find the product first. Not found → 404, even for logged-out users.
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  // 2) Then check the session on the server.
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    redirect(
      `/signin?reason=auth&callbackUrl=${encodeURIComponent(`/product/${slug}`)}`,
    );
  }

  const unit = unitLabel(product.unit);

  // Summary numbers across all markets
  const lowest = Math.min(...product.markets.map((m) => m.min));
  const highest = Math.max(...product.markets.map((m) => m.max));
  const average = Math.round(
    product.markets.reduce((sum, m) => sum + (m.min + m.max) / 2, 0) /
      product.markets.length,
  );

  // Sort rows by average, low to high (a copy; the original stays untouched)
  const rows = product.markets
    .map((m) => ({ ...m, avg: (m.min + m.max) / 2 }))
    .sort((a, b) => a.avg - b.avg);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4">
      {/* Breadcrumb */}
      <nav aria-label="ব্রেডক্রাম" className="flex flex-wrap items-center gap-1 text-sm text-ink/70">
        <Link href="/" className="hover:text-link-hover">
          হোম
        </Link>
        <span aria-hidden="true">›</span>
        <Link
          href={`/category/${product.category}`}
          className="hover:text-link-hover"
        >
          {product.categoryNameBn}
        </Link>
        <span aria-hidden="true">›</span>
        <span className="text-ink">{product.nameBn}</span>
      </nav>

      {/* Summary card */}
      <section className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-soft text-4xl"
          >
            {product.image}
          </span>

          <div className="flex flex-col gap-1.5">
            <h1 className="text-[30px] leading-tight font-bold">
              {product.nameBn}
            </h1>
            <p className="flex flex-wrap items-center gap-2 text-sm text-ink/70">
              প্রতি {unit}
              <span aria-hidden="true">·</span>
              <span className="rounded-full bg-soft px-2 py-0.5 text-xs">
                {product.categoryNameBn}
              </span>
            </p>
            <p className="text-sm text-ink/70">
              <SummarySentence product={product} />
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-1 rounded-xl bg-soft px-6 py-4">
          <span className="text-xs text-ink/70">আজকের দাম</span>
          <span className="text-[30px] leading-none font-bold">
            {toBnNumber(product.today)}
          </span>
          <span className="text-xs text-ink/70">টাকা / {unit}</span>
          <span
            className="text-sm font-semibold"
            style={{ color: PRICE_COLORS[product.change.dir] }}
          >
            {formatChange(product.change)}
          </span>
        </div>
      </section>

      {/* দামের সারসংক্ষেপ + বাজারভিত্তিক দাম */}
      <section className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-5">
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-bold">দামের সারসংক্ষেপ</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <SummaryBox
              label="সর্বনিম্ন দাম"
              value={`${toBnNumber(lowest)} টাকা`}
              color={SUMMARY_COLORS.min}
              note="সবচেয়ে কম দামের বাজার"
            />
            <SummaryBox
              label="সর্বাধিক দাম"
              value={`${toBnNumber(highest)} টাকা`}
              color={SUMMARY_COLORS.max}
              note="সবচেয়ে বেশি দামের বাজার"
            />
            <SummaryBox
              label="গড় দাম"
              value={`${toBnNumber(average)} টাকা`}
              color={SUMMARY_COLORS.avg}
              note={`প্রতি ${unit}-এর হিসাবে`}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-bold">বাজারভিত্তিক আজকের দাম</h2>

          {/* Only the table scrolls sideways on mobile */}
          <div
            tabIndex={0}
            role="region"
            aria-label="বাজারভিত্তিক দামের টেবিল"
            className="overflow-x-auto rounded-xl border border-line"
          >
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-line bg-soft text-left">
                  <th className="px-4 py-3 font-semibold">বাজার</th>
                  <th className="px-4 py-3 font-semibold">বিভাগ</th>
                  <th className="px-4 py-3 text-right font-semibold">
                    সর্বনিম্ন
                  </th>
                  <th className="px-4 py-3 text-right font-semibold">
                    সর্বাধিক
                  </th>
                  <th className="px-4 py-3 text-right font-semibold">গড়</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr
                    key={`${row.market}-${index}`}
                    className={
                      index % 2 === 1 ? "bg-soft" : "bg-surface"
                    }
                  >
                    <td className="px-4 py-3">{row.market}</td>
                    <td className="px-4 py-3 text-ink/70">{row.division}</td>
                    <td className="px-4 py-3 text-right">
                      {toBnNumber(row.min)} টাকা
                    </td>
                    <td className="px-4 py-3 text-right">
                      {toBnNumber(row.max)} টাকা
                    </td>
                    <td className="px-4 py-3 text-right font-medium">
                      {toBnNumber(row.avg)} টাকা
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
