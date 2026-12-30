"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Row 2 of the header: one chip per category from the API.
// On small screens the row scrolls sideways, with no page overflow.
export default function CategoryChips({ categories }) {
  const pathname = usePathname();

  return (
    <div className="border-t border-line">
      <div className="no-scrollbar mx-auto flex h-12 max-w-6xl items-center gap-1 overflow-x-auto px-4">
        {categories.map((category) => {
          const href = `/category/${category.slug}`;
          const active = pathname === href;

          return (
            <Link
              key={category.slug}
              href={href}
              aria-current={active ? "page" : undefined}
              className={[
                "flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border px-3 text-xs font-semibold transition-colors",
                active
                  ? "border-brand-hover bg-brand-hover text-on-brand"
                  : "border-line bg-surface text-ink/70 hover:bg-ghost-hover hover:border-ghost-border hover:text-ink",
              ].join(" ")}
            >
              <span aria-hidden="true">{category.icon}</span>
              {category.nameBn}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
