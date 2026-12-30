import { Suspense } from "react";
import { Hind_Siliguri } from "next/font/google";
import Header from "@/components/Header";
import Ticker, { TickerSkeleton } from "@/components/Ticker";
import Footer from "@/components/Footer";
import ToasterProvider from "@/components/Toaster";
import UrlToasts from "@/components/UrlToasts";
import "./globals.css";

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

export const metadata = {
  title: {
    default: "বাজার দর — BazarDor",
    template: "%s | বাজার দর",
  },
  description:
    "চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক বিস্তারিত, গড়, সর্বনিম্ন-সর্বাধিক এবং দামের পরিবর্তন এক জায়গায়।",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" className={`${hind.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:border focus:border-brand-border focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-brand"
        >
          মূল কন্টেন্টে যান
        </a>
        <Header />
        <Suspense fallback={<TickerSkeleton />}>
          <Ticker />
        </Suspense>
        <main id="main-content" className="flex-1 pt-6 pb-12">
          {children}
        </main>
        <Footer />
        <ToasterProvider />
        <Suspense fallback={null}>
          <UrlToasts />
        </Suspense>
      </body>
    </html>
  );
}
