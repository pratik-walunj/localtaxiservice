"use server";

import { after } from "next/server";
import { headers } from "next/headers";
import { prisma } from "@/lib/db";
import { normalizePhone } from "@/lib/format";
import { notifyNewEnquiry } from "@/lib/notify";
import { rateLimit } from "@/lib/rate-limit";
import { generateReference } from "@/lib/reference";
import { matchRouteId } from "@/lib/enquiry-match";
import { enquirySchema, type EnquiryInput } from "@/lib/validation";

export type EnquiryResult =
  | { ok: true; reference: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

type Meta = { sourcePath?: string; utmSource?: string; utmMedium?: string; utmCampaign?: string };

const clip = (v: string | undefined, n = 120) => (v ? v.slice(0, n) : undefined);

export async function submitEnquiry(input: EnquiryInput, meta: Meta = {}): Promise<EnquiryResult> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (!rateLimit(`enquiry:${ip}`, 6, 10 * 60 * 1000).ok) {
    return { ok: false, error: "Too many enquiries from this connection. Please call or WhatsApp us instead." };
  }

  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return { ok: false, error: "Please correct the highlighted fields.", fieldErrors };
  }
  const v = parsed.data;

  // Honeypot filled → pretend success without saving (bots learn nothing).
  if (v.company) return { ok: true, reference: generateReference() };

  const mobile = normalizePhone(v.mobile)!;
  const whatsapp = v.whatsapp ? normalizePhone(v.whatsapp) : null;
  const email = v.email ? v.email.toLowerCase() : null;

  try {
    const [vehicle, routeId] = await Promise.all([
      v.vehicleCategory
        ? prisma.vehicleCategory.findFirst({ where: { slug: v.vehicleCategory, isActive: true }, select: { id: true, name: true } })
        : null,
      matchRouteId(v.pickupLocation, v.dropLocation),
    ]);

    const customer = await prisma.customer.upsert({
      where: { mobile },
      update: { name: v.name, ...(whatsapp ? { whatsapp } : {}), ...(email ? { email } : {}) },
      create: { name: v.name, mobile, whatsapp, email },
    });

    let reference = "";
    let enquiryId = "";
    for (let attempt = 0; attempt < 5; attempt++) {
      reference = generateReference();
      try {
        const created = await prisma.enquiry.create({
          data: {
            reference,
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
            vehiclePreference: vehicle?.name ?? (v.vehicleCategory || null),
            routeId,
            specialRequirements: v.specialRequirements || null,
            sourcePath: clip(meta.sourcePath, 200),
            utmSource: clip(meta.utmSource),
            utmMedium: clip(meta.utmMedium),
            utmCampaign: clip(meta.utmCampaign),
            statusLogs: { create: { toStatus: "NEW", note: "Enquiry submitted on website", changedBy: "website" } },
          },
          select: { id: true },
        });
        enquiryId = created.id;
        break;
      } catch (err) {
        if ((err as { code?: string }).code === "P2002" && attempt < 4) continue;
        throw err;
      }
    }

    after(() => notifyNewEnquiry(enquiryId));
    return { ok: true, reference };
  } catch (err) {
    console.error("[enquiry] failed to save", err);
    return { ok: false, error: "We couldn't save your enquiry right now. Please try again, or call or WhatsApp us." };
  }
}
