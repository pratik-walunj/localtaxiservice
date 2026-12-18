"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { generateReference } from "@/lib/reference";
import { ENQUIRY_STATUSES, BOOKING_STATUSES, OFFLINE_SOURCES } from "@/lib/constants";
import { matchRouteId } from "@/lib/enquiry-match";
import { normalizePhone } from "@/lib/format";
import { enquirySchema } from "@/lib/validation";

export type OpState = { ok?: string; error?: string } | undefined;

const money = z
  .string()
  .trim()
  .refine((v) => v === "" || /^\d{1,8}(\.\d{1,2})?$/.test(v), "Enter an amount like 4500 or 4500.50")
  .transform((v) => (v === "" ? null : v));
const optDateTime = z
  .string()
  .trim()
  .refine((v) => v === "" || !Number.isNaN(Date.parse(v)), "Invalid date/time")
  .transform((v) => (v === "" ? null : new Date(`${v}:00+05:30`)));
const optText = (max: number) => z.string().trim().max(max).transform((v) => v || null);

const enquiryStatusValues = ENQUIRY_STATUSES.map((s) => s.value) as [string, ...string[]];
const bookingStatusValues = BOOKING_STATUSES.map((s) => s.value) as [string, ...string[]];

const first = (e: z.ZodError) => e.issues[0]?.message ?? "Invalid input";
const val = (f: FormData, k: string) => String(f.get(k) ?? "");

export async function updateEnquiry(id: string, _: OpState, form: FormData): Promise<OpState> {
  const admin = await requireAdmin();
  const parsed = z
    .object({
      status: z.enum(enquiryStatusValues),
      quotedAmount: money,
      followUpAt: optDateTime,
      note: optText(500),
      adminNotes: optText(5000),
    })
    .safeParse({ status: val(form, "status"), quotedAmount: val(form, "quotedAmount"), followUpAt: val(form, "followUpAt"), note: val(form, "note"), adminNotes: val(form, "adminNotes") });
  if (!parsed.success) return { error: first(parsed.error) };
  const v = parsed.data;
  const current = await prisma.enquiry.findUnique({ where: { id }, select: { status: true } });
  if (!current) return { error: "Enquiry not found" };

  await prisma.$transaction([
    prisma.enquiry.update({
      where: { id },
      data: { status: v.status as never, quotedAmount: v.quotedAmount, followUpAt: v.followUpAt, adminNotes: v.adminNotes },
    }),
    ...(current.status !== v.status || v.note
      ? [prisma.enquiryStatusLog.create({ data: { enquiryId: id, fromStatus: current.status, toStatus: v.status as never, note: v.note, changedBy: admin.name } })]
      : []),
  ]);
  revalidatePath(`/admin/enquiries/${id}`);
  revalidatePath("/admin", "layout");
  return { ok: "Enquiry updated." };
}

export async function createBooking(enquiryId: string, _: OpState, form: FormData): Promise<OpState> {
  const admin = await requireAdmin();
  const parsed = z
    .object({
      pickupAt: z.string().refine((v) => !Number.isNaN(Date.parse(v)), "Enter the confirmed pickup date and time"),
      vehicleId: z.string().trim().transform((v) => v || null),
      driverName: optText(80),
      driverPhone: optText(20),
      agreedFare: money,
      advancePaid: money,
      notes: optText(2000),
    })
    .safeParse(Object.fromEntries(["pickupAt", "vehicleId", "driverName", "driverPhone", "agreedFare", "advancePaid", "notes"].map((k) => [k, val(form, k)])));
  if (!parsed.success) return { error: first(parsed.error) };
  const v = parsed.data;
  const e = await prisma.enquiry.findUnique({ where: { id: enquiryId }, include: { booking: true } });
  if (!e) return { error: "Enquiry not found" };
  if (e.booking) return { error: "A booking already exists for this enquiry." };

  const booking = await prisma.$transaction(async (tx) => {
    const b = await tx.booking.create({
      data: {
        reference: generateReference("BKG"),
        enquiryId: e.id,
        customerId: e.customerId,
        vehicleId: v.vehicleId,
        pickupLocation: e.pickupLocation,
        dropLocation: e.dropLocation,
        pickupAt: new Date(`${v.pickupAt}:00+05:30`),
        returnDate: e.returnDate,
        driverName: v.driverName,
        driverPhone: v.driverPhone,
        agreedFare: v.agreedFare,
        advancePaid: v.advancePaid,
        notes: v.notes,
      },
    });
    if (e.status !== "CONFIRMED") {
      await tx.enquiry.update({ where: { id: e.id }, data: { status: "CONFIRMED" } });
      await tx.enquiryStatusLog.create({ data: { enquiryId: e.id, fromStatus: e.status, toStatus: "CONFIRMED", note: `Booking ${b.reference} created`, changedBy: admin.name } });
    }
    return b;
  });
  revalidatePath("/admin", "layout");
  redirect(`/admin/bookings/${booking.id}?created=1`);
}

export async function updateBooking(id: string, _: OpState, form: FormData): Promise<OpState> {
  const admin = await requireAdmin();
  const parsed = z
    .object({
      status: z.enum(bookingStatusValues),
      pickupAt: z.string().refine((v) => !Number.isNaN(Date.parse(v)), "Enter pickup date and time"),
      vehicleId: z.string().trim().transform((v) => v || null),
      driverName: optText(80),
      driverPhone: optText(20),
      agreedFare: money,
      advancePaid: money,
      notes: optText(2000),
    })
    .safeParse(Object.fromEntries(["status", "pickupAt", "vehicleId", "driverName", "driverPhone", "agreedFare", "advancePaid", "notes"].map((k) => [k, val(form, k)])));
  if (!parsed.success) return { error: first(parsed.error) };
  const v = parsed.data;
  const b = await prisma.booking.update({
    where: { id },
    data: { ...v, status: v.status as never, pickupAt: new Date(`${v.pickupAt}:00+05:30`) },
  });
  // Keep the originating enquiry in step when a trip completes or is cancelled.
  if (b.enquiryId && (v.status === "COMPLETED" || v.status === "CANCELLED")) {
    const e = await prisma.enquiry.findUnique({ where: { id: b.enquiryId }, select: { status: true } });
    if (e && e.status !== v.status) {
      await prisma.$transaction([
        prisma.enquiry.update({ where: { id: b.enquiryId }, data: { status: v.status as never } }),
        prisma.enquiryStatusLog.create({ data: { enquiryId: b.enquiryId, fromStatus: e.status, toStatus: v.status as never, note: `Booking ${b.reference} marked ${v.status.toLowerCase()}`, changedBy: admin.name } }),
      ]);
    }
  }
  revalidatePath("/admin", "layout");
  return { ok: "Booking updated." };
}

export async function updateCustomer(id: string, _: OpState, form: FormData): Promise<OpState> {
  await requireAdmin();
  const parsed = z
    .object({ name: z.string().trim().min(2, "Name is required").max(80), email: z.union([z.literal(""), z.email("Invalid email")]), notes: optText(5000) })
    .safeParse({ name: val(form, "name"), email: val(form, "email"), notes: val(form, "notes") });
  if (!parsed.success) return { error: first(parsed.error) };
  await prisma.customer.update({ where: { id }, data: { ...parsed.data, email: parsed.data.email || null } });
  revalidatePath(`/admin/customers/${id}`);
  return { ok: "Customer saved." };
}

export type ManualEnquiryState = { error?: string; fieldErrors?: Record<string, string> } | undefined;

/** An enquiry taken by phone, WhatsApp or in person, entered by staff. No customer alert is sent. */
export async function createManualEnquiry(_: ManualEnquiryState, form: FormData): Promise<ManualEnquiryState> {
  const admin = await requireAdmin();
  const fields = ["name", "mobile", "whatsapp", "email", "pickupLocation", "dropLocation", "journeyType", "pickupDate", "pickupTime", "returnDate", "passengers", "vehicleCategory", "specialRequirements"];
  const parsed = enquirySchema.safeParse(Object.fromEntries(fields.map((k) => [k, val(form, k)])));
  const extra = z
    .object({
      source: z.enum(OFFLINE_SOURCES.map((s) => s.value) as [string, ...string[]], { message: "Choose where this enquiry came from" }),
      status: z.enum(["NEW", "CONTACTED"]),
      followUpAt: optDateTime,
      adminNotes: optText(5000),
    })
    .safeParse({ source: val(form, "source"), status: val(form, "status") || "CONTACTED", followUpAt: val(form, "followUpAt"), adminNotes: val(form, "adminNotes") });

  const fieldErrors: Record<string, string> = {};
  for (const issue of [...(parsed.error?.issues ?? []), ...(extra.error?.issues ?? [])]) fieldErrors[String(issue.path[0] ?? "form")] ??= issue.message;
  if (!parsed.success || !extra.success) return { error: "Please correct the highlighted fields.", fieldErrors };
  const v = parsed.data;
  const x = extra.data;

  const mobile = normalizePhone(v.mobile)!;
  const whatsapp = v.whatsapp ? normalizePhone(v.whatsapp) : null;
  const email = v.email ? v.email.toLowerCase() : null;
  const sourceName = OFFLINE_SOURCES.find((s) => s.value === x.source)!.label;

  const [vehicle, routeId] = await Promise.all([
    v.vehicleCategory ? prisma.vehicleCategory.findFirst({ where: { slug: v.vehicleCategory }, select: { id: true, name: true } }) : null,
    matchRouteId(v.pickupLocation, v.dropLocation),
  ]);
  const customer = await prisma.customer.upsert({
    where: { mobile },
    update: { name: v.name, ...(whatsapp ? { whatsapp } : {}), ...(email ? { email } : {}) },
    create: { name: v.name, mobile, whatsapp, email },
  });

  let id = "";
  for (let attempt = 0; attempt < 5 && !id; attempt++) {
    try {
      const created = await prisma.enquiry.create({
        data: {
          reference: generateReference(),
          customerId: customer.id,
          name: v.name,
          mobile,
          whatsapp,
          email,
          pickupLocation: v.pickupLocation,
          dropLocation: v.dropLocation || null,
          journeyType: v.journeyType,
          pickupDate: new Date(`${v.pickupDate}T00:00:00Z`),
          pickupTime: v.pickupTime || null,
          returnDate: v.returnDate ? new Date(`${v.returnDate}T00:00:00Z`) : null,
          passengers: Number(v.passengers),
          vehicleCategoryId: vehicle?.id ?? null,
          vehiclePreference: vehicle?.name ?? null,
          routeId,
          specialRequirements: v.specialRequirements || null,
          status: x.status as never,
          followUpAt: x.followUpAt,
          adminNotes: x.adminNotes,
          utmSource: x.source,
          utmMedium: "offline",
          statusLogs: { create: { toStatus: x.status as never, note: `Added by staff · ${sourceName}`, changedBy: admin.name } },
        },
        select: { id: true },
      });
      id = created.id;
    } catch (err) {
      if ((err as { code?: string }).code !== "P2002" || attempt === 4) throw err;
    }
  }
  revalidatePath("/admin", "layout");
  redirect(val(form, "intent") === "quote" ? `/admin/quotations/new?enquiry=${id}` : `/admin/enquiries/${id}?added=1`);
}
