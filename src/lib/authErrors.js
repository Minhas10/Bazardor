// Translate common Better Auth errors to Bangla (SPEC section 9).
export function translateError(message) {
  const m = String(message ?? "").toLowerCase();

  if (
    m.includes("invalid email or password") ||
    m.includes("credentials") ||
    m.includes("no user found")
  ) {
    return "ইমেইল বা পাসওয়ার্ড সঠিক নয়";
  }
  if (
    m.includes("already exists") ||
    m.includes("user already") ||
    m.includes("taken")
  ) {
    return "এই ইমেইল দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট আছে";
  }
  if (
    m.includes("network") ||
    m.includes("fetch failed") ||
    m.includes("failed to fetch")
  ) {
    return "নেটওয়ার্ক সমস্যা হয়েছে, আবার চেষ্টা করুন";
  }
  if (m.includes("not linked") || m.includes("provider")) {
    return "এই সোশ্যাল অ্যাকাউন্টটি যুক্ত নয়";
  }

  return message || "কিছু একটা সমস্যা হয়েছে, আবার চেষ্টা করুন";
}

// Only accept internal paths for callbackUrl:
// must start with /, must not start with // and must not contain a backslash.
export function safeCallbackUrl(value, fallback = "/") {
  const url = String(value ?? "");
  if (url.startsWith("/") && !url.startsWith("//") && !url.includes("\\")) {
    return url;
  }
  return fallback;
}
