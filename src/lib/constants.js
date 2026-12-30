// Single place for the price direction colors (SPEC section 3).
// Written requirement: up = green, down = red, flat = gray.
// (The Figma shows the opposite; the written requirement wins.)
// Swap the values here if they ever need to change.
export const PRICE_COLORS = {
  up: "#1a9951",
  down: "#d03739",
  flat: "#6b7280",
};

export const CATEGORY_SLUGS = [
  "chal",
  "dal",
  "tel",
  "sobji",
  "mach",
  "mangsho",
  "dim-dui",
  "mosla",
];

export const SORT_OPTIONS = [
  { key: "default", label: "ডিফল্ট" },
  { key: "low-high", label: "দাম: কম থেকে বেশি" },
  { key: "high-low", label: "দাম: বেশি থেকে কম" },
];

// Colors for the three summary boxes on the product details page.
export const SUMMARY_COLORS = {
  min: "#1a9951",
  max: "#d03739",
  avg: "#05893e",
};
