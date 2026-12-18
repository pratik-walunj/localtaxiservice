"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { requireAdmin } from "@/lib/auth";
import { JOURNEY_TYPES, QUOTATION_STATUSES } from "@/lib/constants";
import { prisma } from "@/lib/db";
import { normalizePhone } from "@/lib/format";
import { notifyQuotationResponse } from "@/lib/notify";
import { serializeCategory } from "@/lib/data";
import { lineAmount, quoteTotals, round2, vehicleFeatureList, vehicleSummary } from "@/lib/quotation-math";
import { getQuotationByToken, newQuotationToken, nextQuotationNumber } from "@/lib/quotations";
import { rateLimit } from "@/lib/rate-limit";

export type QuoteState = { ok?: string; error?: string } | undefined;

const first = (e: z.ZodError) => {
  const i = e.issues[0];
  if (!i) return "Invalid input";
  const where = i.path.length ? `${i.path.join(" › ")}: ` : "";
  return `${where}${i.message}`;
};
const val = (f: FormData, k: string) => String(f.get(k) ?? "");
const optText = (max: number) => z.string().trim().max(max).transform((v) => v || null);
const date = (msg: string) =>
  z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, msg)
    .transform((v) => new Date(`${v}T00:00:00Z`));
const optDate = z
  .string()
  .trim()
  .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Invalid date")
  .transform((v) => (v ? new Date(`${v}T00:00:00Z`) : null));
const amount = (max = 99_999_999) => z.coerce.number().min(0, "Amounts cannot be negative").max(max, "Amount is too large");
const lines = (v: string) =>
  v
    .split("\n")
    .map((x) => x.replace(/^[-•*\s]+/, "").trim())
    .filter(Boolean)
    .slice(0, 30);

const journeyValues = JOURNEY_TYPES.map((j) => j.value) as [string, ...string[]];

const itemSchema = z.object({
  description: z.string().trim().min(1, "Every line needs a description").max(200),
  quantity: amount(100_000),
  unit: z.string().trim().max(30).default(""),
  rate: amount(),
});

const quoteSchema = z
  .object({
    customerName: z.string().trim().min(2, "Enter the customer's name").max(80),
    customerMobile: z.string().refine((v) => normalizePhone(v) !== null, "Enter a valid mobile number"),
    customerEmail: z.union([z.literal(""), z.email("Enter a valid email")]).transform((v) => v || null),
    journeyType: z.enum(journeyValues),
    pickupLocation: z.string().trim().min(2, "Enter the pickup location").max(160),
    dropLocation: optText(160),
    pickupDate: date("Enter the travel date"),
    pickupTime: z
      .string()
      .trim()
      .refine((v) => v === "" || /^\d{2}:\d{2}$/.test(v), "Invalid time")
      .transform((v) => v || null),
    returnDate: optDate,
    passengers: z.coerce.number().int().min(1).max(500),
    vehicles: z
      .array(
        z.object({
          categoryId: z.string().trim().max(40).nullable().transform((v) => v || null),
          name: z.string().trim().min(1, "Give each vehicle a name").max(120),
          quantity: z.coerce.number().int("Vehicle count must be a whole number").min(1, "At least 1 of each vehicle").max(50, "That is a lot of vehicles: maximum 50 of one type"),
        }),
      )
      .max(10, "Up to 10 vehicle types per quotation"),
    itinerary: optText(3000),
    items: z.array(itemSchema).min(1, "Add at least one price line").max(40),
    discount: amount(),
    taxLabel: optText(30),
    taxRate: z.coerce.number().min(0).max(50, "Tax rate looks too high"),
    advanceAmount: z
      .string()
      .trim()
      .refine((v) => v === "" || (/^\d+(\.\d{1,2})?$/.test(v) && Number(v) <= 99_999_999), "Enter the advance like 2000")
      .transform((v) => (v === "" ? null : Number(v))),
    inclusions: z.string().max(4000).transform(lines),
    exclusions: z.string().max(4000).transform(lines),
    notes: optText(3000),
    terms: optText(6000),
    validUntil: date("Enter the valid-until date"),
  })
  .refine((v) => !v.returnDate || v.returnDate >= v.pickupDate, { message: "Return date must be on or after the travel date", path: ["returnDate"] });

const FIELDS = [
  "customerName", "customerMobile", "customerEmail", "journeyType", "pickupLocation", "dropLocation", "pickupDate", "pickupTime",
  "returnDate", "passengers", "itinerary", "discount", "taxLabel", "taxRate", "advanceAmount", "inclusions",
  "exclusions", "notes", "terms", "validUntil",
] as const;

/** Moves the linked enquiry to "Quotation sent" and records the quoted total. */
async function syncEnquiryOnSend(tx: Prisma.TransactionClient, enquiryId: string | null, number: string, total: number, by: string) {
  if (!enquiryId) return;
  const e = await tx.enquiry.findUnique({ where: { id: enquiryId }, select: { status: true } });
  if (!e) return;
  const move = ["NEW", "CONTACTED", "FOLLOW_UP"].includes(e.status);
  await tx.enquiry.update({ where: { id: enquiryId }, data: { quotedAmount: total, ...(move ? { status: "QUOTATION_SENT" } : {}) } });
  await tx.enquiryStatusLog.create({
    data: { enquiryId, fromStatus: e.status, toStatus: move ? "QUOTATION_SENT" : e.status, note: `Quotation ${number} sent`, changedBy: by },
  });
}

/** Create (id = null) or update a quotation from the builder form. */
export async function saveQuotation(id: string | null, enquiryId: string | null, _: QuoteState, form: FormData): Promise<QuoteState> {
  const admin = await requireAdmin();
  let items: unknown;
  let vehicles: unknown;
  try {
    items = JSON.parse(val(form, "items") || "[]");
    vehicles = JSON.parse(val(form, "vehicles") || "[]");
  } catch {
    return { error: "Price lines or vehicles could not be read. Please try again." };
  }
  const parsed = quoteSchema.safeParse({ ...Object.fromEntries(FIELDS.map((k) => [k, val(form, k)])), items, vehicles });
  if (!parsed.success) return { error: first(parsed.error) };
  const v = parsed.data;
  const send = val(form, "intent") === "send";

  // Recompute every amount on the server.
  const totals = quoteTotals(v.items, v.discount, v.taxRate);
  if (totals.total <= 0) return { error: "The quotation total must be more than zero." };
  if (v.advanceAmount !== null && v.advanceAmount > totals.total) return { error: "The advance cannot be more than the total." };
  const itemRows = v.items.map((i, n) => ({
    description: i.description,
    quantity: round2(i.quantity),
    unit: i.unit || null,
    rate: round2(i.rate),
    amount: lineAmount(i),
    sortOrder: n,
  }));
  const mobile = normalizePhone(v.customerMobile)!;

  // Vehicle snapshots (photo, specs) come from the database, never from the browser.
  const catIds = [...new Set(v.vehicles.map((x) => x.categoryId).filter((x): x is string => !!x))];
  const cats = new Map((await prisma.vehicleCategory.findMany({ where: { id: { in: catIds } } })).map((c) => [c.id, serializeCategory(c)]));
  if (cats.size !== catIds.length) return { error: "One of the selected vehicles no longer exists. Please pick again." };
  const vehicleRows = v.vehicles.map((x, n) => {
    const c = x.categoryId ? cats.get(x.categoryId)! : null;
    return {
      vehicleCategoryId: c?.id ?? null,
      name: x.name,
      quantity: x.quantity,
      imageUrl: c?.imageUrl ?? null,
      imageRepresentative: c?.imageRepresentative ?? false,
      features: c ? vehicleFeatureList(c) : [],
      sortOrder: n,
    };
  });

  const data = {
    vehicleName: vehicleSummary(vehicleRows) || null,
    customerName: v.customerName,
    customerMobile: mobile,
    customerEmail: v.customerEmail?.toLowerCase() ?? null,
    journeyType: v.journeyType as never,
    pickupLocation: v.pickupLocation,
    dropLocation: v.dropLocation,
    pickupDate: v.pickupDate,
    pickupTime: v.pickupTime,
    returnDate: v.returnDate,
    passengers: v.passengers,
    itinerary: v.itinerary,
    subtotal: totals.subtotal,
    discount: totals.discount,
    taxLabel: v.taxRate > 0 ? v.taxLabel || "GST" : v.taxLabel,
    taxRate: v.taxRate,
    taxAmount: totals.taxAmount,
    total: totals.total,
    advanceAmount: v.advanceAmount,
    inclusions: v.inclusions,
    exclusions: v.exclusions,
    notes: v.notes,
    terms: v.terms,
    validUntil: v.validUntil,
  };

  let savedId: string;
  if (id) {
    const existing = await prisma.quotation.findUnique({ where: { id }, select: { status: true, enquiryId: true, number: true, sentAt: true } });
    if (!existing) return { error: "Quotation not found." };
    if (existing.status === "ACCEPTED") return { error: "This quotation was accepted and can no longer be edited. Create a new one instead." };
    await prisma.$transaction(async (tx) => {
      await tx.quotationItem.deleteMany({ where: { quotationId: id } });
      await tx.quotationVehicle.deleteMany({ where: { quotationId: id } });
      await tx.quotation.update({
        where: { id },
        data: {
          ...data,
          items: { create: itemRows },
          vehicles: { create: vehicleRows },
          ...(send ? { status: "SENT", sentAt: existing.sentAt ?? new Date() } : {}),
        },
      });
      if (send) await syncEnquiryOnSend(tx, existing.enquiryId, existing.number, totals.total, admin.name);
    });
    savedId = id;
  } else {
    let customerId: string;
    if (enquiryId) {
      const e = await prisma.enquiry.findUnique({ where: { id: enquiryId }, select: { customerId: true } });
      if (!e) return { error: "Enquiry not found." };
      customerId = e.customerId;
    } else {
      const c = await prisma.customer.upsert({
        where: { mobile },
        update: {},
        create: { name: v.customerName, mobile, email: data.customerEmail },
      });
      customerId = c.id;
    }
    // Sequential numbers can collide if two admins save at once: retry.
    for (let attempt = 0; ; attempt++) {
      try {
        savedId = await prisma.$transaction(async (tx) => {
          const number = await nextQuotationNumber(tx);
          const q = await tx.quotation.create({
            data: {
              ...data,
              number,
              token: newQuotationToken(),
              enquiryId,
              customerId,
              createdBy: admin.name,
              items: { create: itemRows },
              vehicles: { create: vehicleRows },
              ...(send ? { status: "SENT", sentAt: new Date() } : {}),
            },
          });
          if (send) await syncEnquiryOnSend(tx, enquiryId, number, totals.total, admin.name);
          return q.id;
        });
        break;
      } catch (err) {
        if (attempt < 3 && err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") continue;
        throw err;
      }
    }
  }

  revalidatePath("/admin", "layout");
  redirect(`/admin/quotations/${savedId}?saved=${send ? "sent" : "draft"}`);
}

const statusValues = QUOTATION_STATUSES.map((s) => s.value) as [string, ...string[]];

/** Admin: change a quotation's status (e.g. after the customer replies on the phone). */
export async function setQuotationStatus(id: string, status: string): Promise<void> {
  const admin = await requireAdmin();
  const s = z.enum(statusValues).parse(status);
  const q = await prisma.quotation.findUnique({ where: { id }, select: { status: true, enquiryId: true, number: true, total: true, sentAt: true } });
  if (!q || q.status === s) return;
  await prisma.$transaction(async (tx) => {
    await tx.quotation.update({
      where: { id },
      data: {
        status: s as never,
        ...(s === "SENT" && !q.sentAt ? { sentAt: new Date() } : {}),
        ...(s === "ACCEPTED" || s === "DECLINED" ? { respondedAt: new Date() } : {}),
      },
    });
    if (s === "SENT") await syncEnquiryOnSend(tx, q.enquiryId, q.number, Number(q.total.toString()), admin.name);
    else if (q.enquiryId) {
      const e = await tx.enquiry.findUnique({ where: { id: q.enquiryId }, select: { status: true } });
      if (e) {
        const label = QUOTATION_STATUSES.find((x) => x.value === s)?.label.toLowerCase();
        await tx.enquiryStatusLog.create({
          data: { enquiryId: q.enquiryId, fromStatus: e.status, toStatus: e.status, note: `Quotation ${q.number} marked ${label}`, changedBy: admin.name },
        });
      }
    }
  });
  revalidatePath("/admin", "layout");
}

/** Admin: duplicate a quotation as a new draft (e.g. to revise an accepted or expired one). */
export async function duplicateQuotation(id: string): Promise<void> {
  const admin = await requireAdmin();
  const q = await prisma.quotation.findUnique({ where: { id }, include: { items: { orderBy: { sortOrder: "asc" } }, vehicles: { orderBy: { sortOrder: "asc" } } } });
  if (!q) return;
  const { items, vehicles } = q;
  const rest = {
    enquiryId: q.enquiryId, customerId: q.customerId, customerName: q.customerName, customerMobile: q.customerMobile, customerEmail: q.customerEmail,
    journeyType: q.journeyType, pickupLocation: q.pickupLocation, dropLocation: q.dropLocation, pickupDate: q.pickupDate, pickupTime: q.pickupTime,
    returnDate: q.returnDate, passengers: q.passengers, vehicleName: q.vehicleName, itinerary: q.itinerary, currency: q.currency,
    subtotal: q.subtotal, discount: q.discount, taxLabel: q.taxLabel, taxRate: q.taxRate, taxAmount: q.taxAmount, total: q.total,
    advanceAmount: q.advanceAmount, inclusions: q.inclusions, exclusions: q.exclusions, notes: q.notes, terms: q.terms,
  };
  const days = (await prisma.siteSettings.findUnique({ where: { id: "default" }, select: { quotationValidityDays: true } }))?.quotationValidityDays ?? 7;
  const validUntil = new Date(`${new Date(Date.now() + 5.5 * 3600 * 1000 + days * 86400000).toISOString().slice(0, 10)}T00:00:00Z`);
  let newId = "";
  for (let attempt = 0; ; attempt++) {
    try {
      newId = await prisma.$transaction(async (tx) => {
        const created = await tx.quotation.create({
          data: {
            ...rest,
            number: await nextQuotationNumber(tx),
            token: newQuotationToken(),
            validUntil,
            createdBy: admin.name,
            items: { create: items.map(({ description, quantity, unit, rate, amount, sortOrder }) => ({ description, quantity, unit, rate, amount, sortOrder })) },
            vehicles: { create: vehicles.map(({ vehicleCategoryId, name, quantity, imageUrl, imageRepresentative, features, sortOrder }) => ({ vehicleCategoryId, name, quantity, imageUrl, imageRepresentative, features, sortOrder })) },
          },
        });
        return created.id;
      });
      break;
    } catch (err) {
      if (attempt < 3 && err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") continue;
      throw err;
    }
  }
  revalidatePath("/admin", "layout");
  redirect(`/admin/quotations/${newId}/edit`);
}

/** Customer: accept or decline from the public quotation link. */
export async function respondToQuotation(token: string, response: "ACCEPTED" | "DECLINED", _: QuoteState, form: FormData): Promise<QuoteState> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (!rateLimit(`quote-response:${ip}`, 10, 10 * 60 * 1000).ok) return { error: "Too many attempts. Please contact us on WhatsApp instead." };
  if (response !== "ACCEPTED" && response !== "DECLINED") return { error: "Invalid response." };

  const q = await getQuotationByToken(token);
  if (!q) return { error: "This quotation link is not valid." };
  if (q.status !== "SENT") return { error: "This quotation can no longer be answered online. Please contact us." };
  if (q.expired) return { error: "This quotation has expired. Please contact us for an updated quotation." };
  const note = val(form, "note").trim().slice(0, 500) || null;

  const updated = await prisma.$transaction(async (tx) => {
    // Only flip if still SENT, so two quick clicks cannot both succeed.
    const r = await tx.quotation.updateMany({ where: { id: q.id, status: "SENT" }, data: { status: response, respondedAt: new Date(), responseNote: note } });
    if (!r.count) return false;
    if (q.enquiryId) {
      const e = await tx.enquiry.findUnique({ where: { id: q.enquiryId }, select: { status: true } });
      if (e) {
        await tx.enquiryStatusLog.create({
          data: {
            enquiryId: q.enquiryId,
            fromStatus: e.status,
            toStatus: e.status,
            note: `Customer ${response === "ACCEPTED" ? "accepted" : "declined"} quotation ${q.number} online${note ? `: “${note}”` : ""}`,
            changedBy: "customer",
          },
        });
      }
    }
    return true;
  });
  if (!updated) return { error: "This quotation was already answered." };

  after(() => notifyQuotationResponse(q.id));
  // No revalidate of /q/{token}: the customer keeps seeing the thank-you message in place.
  revalidatePath("/admin", "layout");
  return {
    ok:
      response === "ACCEPTED"
        ? "Thank you! We have received your acceptance and will contact you shortly to confirm the booking."
        : "Thank you for letting us know. We have recorded your response.",
  };
}
