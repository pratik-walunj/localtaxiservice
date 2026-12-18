import "server-only";
import nodemailer from "nodemailer";
import { prisma } from "@/lib/db";
import { journeyLabel } from "@/lib/constants";
import { formatDate, formatPhone } from "@/lib/format";
import { absoluteUrl, getSettings } from "@/lib/site";

/**
 * Notify the business about a new enquiry by email (SMTP) and/or webhook.
 * Never throws: the enquiry is already saved, and the admin dashboard always
 * shows new enquiries even if notification delivery fails.
 */
export async function notifyNewEnquiry(enquiryId: string) {
  try {
    const e = await prisma.enquiry.findUnique({ where: { id: enquiryId }, include: { vehicleCategory: true } });
    if (!e) return;
    const settings = await getSettings();
    const adminUrl = absoluteUrl(`/admin/enquiries/${e.id}`);
    const lines = [
      `Reference: ${e.reference}`,
      `Name: ${e.name}`,
      `Mobile: ${formatPhone(e.mobile)}`,
      e.whatsapp ? `WhatsApp: ${formatPhone(e.whatsapp)}` : null,
      e.email ? `Email: ${e.email}` : null,
      `Journey: ${journeyLabel(e.journeyType)}`,
      `From: ${e.pickupLocation}`,
      e.dropLocation ? `To: ${e.dropLocation}` : null,
      `Date: ${formatDate(e.pickupDate)}${e.pickupTime ? ` at ${e.pickupTime}` : ""}`,
      e.returnDate ? `Return: ${formatDate(e.returnDate)}` : null,
      `Passengers: ${e.passengers}`,
      e.vehicleCategory ? `Vehicle: ${e.vehicleCategory.name}` : null,
      e.specialRequirements ? `Notes: ${e.specialRequirements}` : null,
      "",
      `Open in admin: ${adminUrl}`,
    ].filter((l) => l !== null);
    const text = lines.join("\n");
    const tasks: Promise<unknown>[] = [];

    const to = (await prisma.siteSettings.findUnique({ where: { id: "default" } }))?.notificationEmail || settings.email;
    if (process.env.SMTP_HOST && to) {
      const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } : undefined,
      });
      tasks.push(
        transport.sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to,
          replyTo: e.email || undefined,
          subject: `New enquiry ${e.reference}: ${e.pickupLocation}${e.dropLocation ? ` → ${e.dropLocation}` : ""}`,
          text,
        }),
      );
    }

    if (process.env.ENQUIRY_WEBHOOK_URL) {
      tasks.push(
        fetch(process.env.ENQUIRY_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            event: "enquiry.created",
            reference: e.reference,
            adminUrl,
            text,
            enquiry: {
              name: e.name,
              mobile: e.mobile,
              whatsapp: e.whatsapp,
              email: e.email,
              journeyType: e.journeyType,
              pickupLocation: e.pickupLocation,
              dropLocation: e.dropLocation,
              pickupDate: e.pickupDate.toISOString().slice(0, 10),
              pickupTime: e.pickupTime,
              returnDate: e.returnDate?.toISOString().slice(0, 10) ?? null,
              passengers: e.passengers,
              vehicle: e.vehicleCategory?.name ?? null,
            },
          }),
          signal: AbortSignal.timeout(8000),
        }),
      );
    }

    if (!tasks.length) return;
    const results = await Promise.allSettled(tasks);
    const failed = results.filter((r) => r.status === "rejected");
    if (failed.length) console.error("[notify] some notifications failed", failed);
    if (failed.length < results.length) {
      await prisma.enquiry.update({ where: { id: e.id }, data: { notifiedAt: new Date() } });
    }
  } catch (err) {
    console.error("[notify] failed", err);
  }
}

/**
 * Notify the business when a customer accepts or declines a quotation online.
 * Same channels as new enquiries (SMTP email and/or webhook). Never throws.
 */
export async function notifyQuotationResponse(quotationId: string) {
  try {
    const q = await prisma.quotation.findUnique({ where: { id: quotationId } });
    if (!q || (q.status !== "ACCEPTED" && q.status !== "DECLINED")) return;
    const verb = q.status === "ACCEPTED" ? "accepted" : "declined";
    const adminUrl = absoluteUrl(`/admin/quotations/${q.id}`);
    const text = [
      `${q.customerName} ${verb} quotation ${q.number}.`,
      `Mobile: ${formatPhone(q.customerMobile)}`,
      `Trip: ${q.pickupLocation}${q.dropLocation ? ` → ${q.dropLocation}` : ""} on ${formatDate(q.pickupDate)}`,
      `Total: ₹${q.total.toString()}`,
      q.responseNote ? `Customer note: ${q.responseNote}` : null,
      "",
      `Open in admin: ${adminUrl}`,
    ]
      .filter((l) => l !== null)
      .join("\n");

    const settings = await getSettings();
    const to = (await prisma.siteSettings.findUnique({ where: { id: "default" } }))?.notificationEmail || settings.email;
    const tasks: Promise<unknown>[] = [];
    if (process.env.SMTP_HOST && to) {
      const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } : undefined,
      });
      tasks.push(
        transport.sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to,
          replyTo: q.customerEmail || undefined,
          subject: `Quotation ${q.number} ${verb} by ${q.customerName}`,
          text,
        }),
      );
    }
    if (process.env.ENQUIRY_WEBHOOK_URL) {
      tasks.push(
        fetch(process.env.ENQUIRY_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ event: `quotation.${verb}`, number: q.number, adminUrl, text, total: q.total.toString() }),
          signal: AbortSignal.timeout(8000),
        }),
      );
    }
    const failed = (await Promise.allSettled(tasks)).filter((r) => r.status === "rejected");
    if (failed.length) console.error("[notify] quotation notifications failed", failed);
  } catch (err) {
    console.error("[notify] quotation notify failed", err);
  }
}
