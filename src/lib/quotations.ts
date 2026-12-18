import "server-only";
import { randomBytes } from "node:crypto";
import { cache } from "react";
import { prisma } from "@/lib/db";
import { Prisma } from "@/generated/prisma/client";
import { DEFAULT_TERMS } from "@/lib/quotation-math";
import { headers } from "next/headers";
import { getSettings, SITE_URL } from "@/lib/site";

/** Unguessable token for the public link (128 bits, URL-safe). */
export const newQuotationToken = () => randomBytes(16).toString("base64url");

/** Sequential number per month in IST: QT-2612-0001, QT-2612-0002, … */
export async function nextQuotationNumber(tx: Prisma.TransactionClient = prisma) {
  const ist = new Date(Date.now() + 5.5 * 3600 * 1000);
  const prefix = `QT-${String(ist.getUTCFullYear()).slice(2)}${String(ist.getUTCMonth() + 1).padStart(2, "0")}-`;
  const last = await tx.quotation.findFirst({ where: { number: { startsWith: prefix } }, orderBy: { number: "desc" }, select: { number: true } });
  const n = last ? Number(last.number.slice(prefix.length)) + 1 : 1;
  return `${prefix}${String(n).padStart(4, "0")}`;
}

/**
 * Base address for links that are shared or opened from the admin.
 * Live site: always NEXT_PUBLIC_SITE_URL (never trust the request's Host header there).
 * Development: the address the app is actually open on, so links work on any port
 * (e.g. localhost:3001) or from a phone on the same Wi-Fi.
 */
export async function linkBase() {
  if (process.env.NODE_ENV === "production") return SITE_URL;
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!host || !/^[\w.\-\[\]:]+$/.test(host)) return SITE_URL;
  return `${h.get("x-forwarded-proto") === "https" ? "https" : "http"}://${host}`;
}

/** The customer's web link and PDF link for a quotation. */
export async function quotationLinks(token: string) {
  const base = await linkBase();
  return { link: `${base}/q/${token}`, pdf: `${base}/q/${token}/pdf` };
}

/** Today's date in IST as YYYY-MM-DD. */
const todayIst = () => new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
export const isExpired = (validUntil: Date) => validUntil.toISOString().slice(0, 10) < todayIst();

const withItems = { items: { orderBy: { sortOrder: "asc" } }, vehicles: { orderBy: { sortOrder: "asc" } } } satisfies Prisma.QuotationInclude;
type Row = Prisma.QuotationGetPayload<{ include: typeof withItems }>;

const num = (d: Prisma.Decimal | null) => (d === null ? null : Number(d.toString()));

/** Plain, serialisable quotation (Decimals → numbers) for pages, client components and the PDF. */
export function serializeQuotation(q: Row) {
  return {
    ...q,
    subtotal: num(q.subtotal)!,
    discount: num(q.discount)!,
    taxRate: num(q.taxRate)!,
    taxAmount: num(q.taxAmount)!,
    total: num(q.total)!,
    advanceAmount: num(q.advanceAmount),
    items: q.items.map((i) => ({ ...i, quantity: num(i.quantity)!, rate: num(i.rate)!, amount: num(i.amount)! })),
    expired: isExpired(q.validUntil),
  };
}
export type QuotationView = ReturnType<typeof serializeQuotation>;

export const getQuotationByToken = cache(async (token: string) => {
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(token)) return null;
  const q = await prisma.quotation.findUnique({ where: { token }, include: withItems });
  return q ? serializeQuotation(q) : null;
});

export async function getQuotationById(id: string) {
  const q = await prisma.quotation.findUnique({ where: { id }, include: withItems });
  return q ? serializeQuotation(q) : null;
}

/** Business details printed on the quotation (web and PDF). */
export const getQuotationBusiness = cache(async () => {
  const [s, extra] = await Promise.all([
    getSettings(),
    prisma.siteSettings.findUnique({
      where: { id: "default" },
      select: { gstin: true, paymentInstructions: true, quotationTerms: true, quotationValidityDays: true },
    }),
  ]);
  const address = [s.addressLine, s.city, s.state, s.postalCode].filter(Boolean).join(", ");
  return {
    name: s.legalName || s.businessName,
    brand: s.businessName,
    phone: s.phone,
    phoneDisplay: s.phoneDisplay,
    whatsapp: s.whatsapp,
    email: s.email,
    address: address || null,
    website: await linkBase(),
    gstin: extra?.gstin ?? null,
    paymentInstructions: extra?.paymentInstructions ?? null,
    defaultTerms: extra?.quotationTerms || DEFAULT_TERMS,
    validityDays: extra?.quotationValidityDays ?? 7,
  };
});
export type QuotationBusiness = Awaited<ReturnType<typeof getQuotationBusiness>>;
