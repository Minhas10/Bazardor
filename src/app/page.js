import Image from "next/image";
import { Suspense } from "react";
import { formatBnDate } from "@/lib/format";
import HomeSections from "@/components/HomeSections";
import { ProductsSkeleton, SectionTitleSkeleton } from "@/components/Skeletons";

function Hero() {
  return (
    <section className="rounded-3xl border border-line bg-surface px-6 py-10 md:min-h-[283px]">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="flex flex-col items-start gap-4">
          <span className="rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-link-hover">
            {formatBnDate(new Date())}
          </span>

          <h1 className="text-[28px] leading-tight font-bold md:text-4xl">
            আজকের বাজারের দাম এক নজরে
          </h1>

          <p className="max-w-[576px] text-base text-ink/70">
            চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক
            বিস্তারিত, গড়, সর্বনিম্ন-সর্বাধিক এবং দামের পরিবর্তন এক জায়গায়।
          </p>

          {/* Plain anchor with smooth scrolling, no route change */}
          <a
            href="#সব-পণ্য"
            className="btn btn-primary border border-brand-border text-on-brand hover:bg-brand-hover"
          >
            সব পণ্য দেখুন
          </a>
        </div>

        <Image
          src="/bazar-hero.png"
          alt="নানা রকম বাজারের পণ্যের ছবি"
          width={315}
          height={263}
          priority
          className="w-[220px] md:w-[315px]"
        />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4">
      <Hero />

      <Suspense
        fallback={
          <div className="flex flex-col gap-10">
            <SectionTitleSkeleton />
            <ProductsSkeleton />
            <SectionTitleSkeleton />
            <ProductsSkeleton />
          </div>
        }
      >
        <HomeSections />
      </Suspense>
    </div>
  );
}
