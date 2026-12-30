"use client";

import Link from "next/link";

// Friendly error boundary + retry button (SPEC section 11).
export default function Error({ reset }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 pt-16 pb-16 text-center">
      <span aria-hidden="true" className="text-5xl">
        😕
      </span>
      <h1 className="text-xl font-bold">কিছু একটা সমস্যা হয়েছে</h1>
      <p className="max-w-md text-ink/70">
        দামের তথ্য আনা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="btn btn-primary border border-brand-border text-on-brand hover:bg-brand-hover"
        >
          আবার চেষ্টা করুন
        </button>
        <Link
          href="/"
          className="btn border border-line bg-transparent text-ink/80 hover:border-ghost-border hover:bg-ghost-hover"
        >
          হোম পেজে ফিরে যান
        </Link>
      </div>
    </div>
  );
}
