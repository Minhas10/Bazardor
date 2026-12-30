import Link from "next/link";

export const metadata = { title: "পাওয়া যায়নি" };

// Friendly Bangla 404. Covers /anything, /category/invalid
// and /product/unknown.
export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 pt-16 pb-16 text-center">
      <span aria-hidden="true" className="text-5xl">
        🛒
      </span>
      <p className="text-sm font-semibold text-brand">৪০৪</p>
      <h1 className="text-xl font-bold">পেজটি খুঁজে পাওয়া যায়নি</h1>
      <p className="max-w-md text-ink/70">
        হয়তো ঠিকানাটি ভুল লেখা হয়েছে, অথবা পণ্যটি আর নেই।
      </p>
      <Link
        href="/"
        className="btn btn-primary border border-brand-border text-on-brand hover:bg-brand-hover"
      >
        হোম পেজে ফিরে যান
      </Link>
    </div>
  );
}
