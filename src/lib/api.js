import { cache } from "react";

/**
 * Shapes of the API (from docs/SPEC.md section 2):
 *
 * Category = { id: string, slug: string, nameBn: string, icon: string }
 *
 * Product = {
 *   id: number, slug: string, nameBn: string,
 *   category: string, categoryNameBn: string, categoryIcon: string,
 *   unit: "kg" | "litre" | "dozen" | "piece",
 *   image: string,            // an EMOJI, not a URL
 *   today: number, yesterday: number, lastWeek: number, lastMonth: number,
 *   change: { dir: "up" | "down" | "flat", pct: number },
 *   markets: { market, division, min, max }[],
 * }
 */

// Try these base URLs in order. Move on only on a network error,
// a timeout (8 seconds) or a 5xx.
const BASE_URLS = [
  "https://openapi.programming-hero.com/api/bazardor",
  "https://api.api-store.workers.dev/api/bazardor",
  "https://api.abcz.workers.dev/api/bazardor",
];

const TIMEOUT_MS = 8000;

// A 4xx answer means the endpoint itself is wrong: do not try the next API.
class ApiHttpError extends Error {
  constructor(status, url) {
    super(`Request failed with status ${status} for ${url}`);
    this.status = status;
  }
}

// Next.js throws this internally when a `no-store` fetch runs during a
// static prerender. It must reach Next (so the route becomes dynamic),
// never be swallowed as an API failure.
export function isDynamicServerError(err) {
  return (
    Boolean(err) &&
    (err.digest === "DYNAMIC_SERVER_USAGE" ||
      err.name === "DynamicServerError" ||
      String(err.message ?? "").includes("Dynamic server usage"))
  );
}

async function fetchJson(path) {
  let lastError = null;

  for (const base of BASE_URLS) {
    const url = `${base}${path}`;
    try {
      const res = await fetch(url, {
        cache: "no-store",
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });

      if (res.status >= 500) {
        lastError = new Error(`Server error ${res.status} for ${url}`);
        continue; // 5xx → next API
      }
      if (!res.ok) {
        throw new ApiHttpError(res.status, url); // 4xx → stop, do not fall through
      }

      return await res.json();
    } catch (err) {
      if (err instanceof ApiHttpError) throw err;
      if (isDynamicServerError(err)) throw err;
      // network error or timeout → next API
      lastError = err;
    }
  }

  // All three APIs failed → throw, so error.tsx shows.
  throw new Error(
    "বাজার দর API-তে পৌঁছানো যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।",
    { cause: lastError },
  );
}

function expectArray(data, label) {
  if (!Array.isArray(data)) {
    throw new Error(`Unexpected response for ${label}: expected an array`);
  }
  return data;
}

function expectObject(data, label) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error(`Unexpected response for ${label}: expected an object`);
  }
  return data;
}

// Every function is wrapped in React cache() so one request
// does not fetch the same data twice.

export const getCategories = cache(async () => {
  const data = await fetchJson("/categories");
  return expectArray(data, "/categories");
});

export const getCategory = cache(async (slug) => {
  const categories = await getCategories();
  return categories.find((c) => c.slug === slug) ?? null;
});

export const getProducts = cache(async () => {
  const data = await fetchJson("/products");
  return expectArray(data, "/products");
});

export const getProductsByCategory = cache(async (category) => {
  const data = await fetchJson(`/products?category=${encodeURIComponent(category)}`);
  return expectArray(data, `/products?category=${category}`);
});

export const getProductById = cache(async (id) => {
  const data = await fetchJson(`/products/${id}`);
  return expectObject(data, `/products/${id}`);
});

// /products/<slug> fails, so we fetch the list and find the item by slug.
export const getProductBySlug = cache(async (slug) => {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) ?? null;
});
