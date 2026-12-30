import Link from "next/link";
import { getCategories } from "@/lib/api";
import { formatBnDate } from "@/lib/format";
import CategoryChips from "./CategoryChips";
import UserArea from "./UserArea";

// Header: 68px brand row + 48px category chip row, sticky on top.
export default async function Header() {
  const categories = await getCategories();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-xl text-on-brand"
          >
            🛒
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-xl font-bold">বাজার দর</span>
            <span className="text-xs text-ink/70 max-[359px]:hidden">
              {formatBnDate(new Date())}
            </span>
          </span>
        </Link>

        <UserArea />
      </div>

      <CategoryChips categories={categories} />
    </header>
  );
}
