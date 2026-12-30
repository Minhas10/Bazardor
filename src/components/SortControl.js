"use client";

import { SORT_OPTIONS } from "@/lib/constants";

// Shared sort control (Home section C and the category page).
export default function SortControl({ value, onChange, id = "sort" }) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-sm text-ink/70">
        সাজান
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-10 appearance-none rounded-lg border border-[#1d271f33] bg-surface py-0 pr-9 pl-3 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.key} value={option.key}>
              {option.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-ink/50"
        >
          <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
