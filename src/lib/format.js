// Bangla formatting helpers (SPEC section 4).
// Prices are plain numbers in the API. Format to Bangla digits only
// when displaying. Sort with the original numbers.

const bnNumber = new Intl.NumberFormat("bn-BD");
const bnNumber2 = new Intl.NumberFormat("bn-BD", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const bnPct = new Intl.NumberFormat("bn-BD", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

// 1850 → ১,৮৫০   63.5 → ৬৩.৫০
export function toBnNumber(n) {
  return Number.isInteger(n) ? bnNumber.format(n) : bnNumber2.format(n);
}

// -12.4 → ১২.৪%   0 → ০.০%   (always the absolute value, 1 decimal)
export function formatPct(n) {
  return `${bnPct.format(Math.abs(n))}%`;
}

// ▲ ২.১%, ▼ ২.৯%, — ০.০%   (the arrow already shows the direction)
export function formatChange(change) {
  if (change.dir === "up") return `▲ ${formatPct(change.pct)}`;
  if (change.dir === "down") return `▼ ${formatPct(change.pct)}`;
  return `— ${formatPct(change.pct)}`;
}

// মঙ্গলবার, ৬ অক্টোবর, ২০২৬ — always the real current date (Dhaka time)
export function formatBnDate(date) {
  return new Intl.DateTimeFormat("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(date);
}

const UNIT_LABELS = {
  kg: "কেজি",
  litre: "লিটার",
  dozen: "ডজন",
  piece: "পিস",
};

export function unitLabel(unit) {
  return UNIT_LABELS[unit] ?? unit;
}

// "১,৮৫০" → 1850. Accepts a number or a Bangla/English string.
export function bnToNumber(value) {
  if (typeof value === "number") return value;
  if (typeof value !== "string") return 0;

  const western = value
    .replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)))
    .replace(/[,\s]/g, "");

  const n = Number.parseFloat(western);
  return Number.isNaN(n) ? 0 : n;
}
