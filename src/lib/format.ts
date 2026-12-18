// Formatting helpers (safe for client and server).

export function formatINR(value: number | string | null | undefined, currency = "INR") {
  if (value === null || value === undefined || value === "") return null;
  const n = typeof value === "string" ? Number(value) : value;
  if (!Number.isFinite(n)) return null;
  return new Intl.NumberFormat(currency === "NPR" ? "en-NP" : "en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: n % 1 === 0 ? 0 : 2,
  }).format(n);
}

/** Digits only, suitable for tel: and wa.me links. */
export function phoneDigits(phone: string | null | undefined) {
  return (phone ?? "").replace(/[^\d]/g, "");
}

export function telHref(phone: string | null | undefined) {
  const d = phoneDigits(phone);
  return d ? `tel:+${d}` : null;
}

export function whatsappHref(number: string | null | undefined, message?: string) {
  const d = phoneDigits(number);
  if (!d) return null;
  return `https://wa.me/${d}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

/** Pretty-print an E.164-ish number, e.g. +919876543210 → +91 98765 43210 */
export function formatPhone(phone: string | null | undefined) {
  const d = phoneDigits(phone);
  if (!d) return "";
  if (d.startsWith("91") && d.length === 12) return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
  if (d.startsWith("977") && d.length === 13) return `+977 ${d.slice(3, 6)}-${d.slice(6)}`;
  return `+${d}`;
}

/**
 * Normalise user-entered phone numbers to +<country><number>.
 * Bare 10-digit Indian mobiles get +91. Returns null if invalid.
 */
export function normalizePhone(input: string | null | undefined): string | null {
  if (!input) return null;
  const raw = input.trim();
  let d = raw.replace(/[^\d]/g, "");
  if (!raw.startsWith("+") && d.startsWith("0")) d = d.replace(/^0+/, "");
  if (!raw.startsWith("+") && d.length === 10 && /^[6-9]/.test(d)) d = `91${d}`;
  if (d.length < 10 || d.length > 15) return null;
  if (d.startsWith("91") && !/^91[6-9]\d{9}$/.test(d)) return null;
  return `+${d}`;
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

const IST = "Asia/Kolkata";

export function formatDate(d: Date | string | null | undefined, opts: Intl.DateTimeFormatOptions = {}) {
  if (!d) return "—";
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC", ...opts }).format(date);
}

export function formatDateTime(d: Date | string | null | undefined) {
  if (!d) return "—";
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: IST,
  }).format(date);
}

/** Today's date in India as YYYY-MM-DD. */
export function todayIST() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: IST }).format(new Date());
}

export function formatTime12(t: string | null | undefined) {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  if (Number.isNaN(h)) return t;
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m ?? 0).padStart(2, "0")} ${suffix}`;
}

export function seatsLabel(min: number | null | undefined, max: number) {
  return min && min !== max ? `${min}–${max} seats` : `${max} seats`;
}
