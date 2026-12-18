import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import { ENQUIRY_STATUSES } from "@/lib/constants";
import { todayIST } from "@/lib/format";

export function enquiryWhere(sp: Record<string, string | string[] | undefined>): Prisma.EnquiryWhereInput {
  const where: Prisma.EnquiryWhereInput = {};
  const status = typeof sp.status === "string" ? sp.status : "";
  if (ENQUIRY_STATUSES.some((s) => s.value === status)) where.status = status as Prisma.EnquiryWhereInput["status"];
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  if (q) {
    const digits = q.replace(/\D/g, "");
    where.OR = [
      { reference: { contains: q, mode: "insensitive" } },
      { name: { contains: q, mode: "insensitive" } },
      { pickupLocation: { contains: q, mode: "insensitive" } },
      { dropLocation: { contains: q, mode: "insensitive" } },
      ...(digits.length >= 4 ? [{ mobile: { contains: digits } }] : []),
    ];
  }
  if (typeof sp.from === "string" && /^\d{4}-\d{2}-\d{2}$/.test(sp.from)) where.createdAt = { ...(where.createdAt as object), gte: new Date(`${sp.from}T00:00:00+05:30`) };
  if (typeof sp.to === "string" && /^\d{4}-\d{2}-\d{2}$/.test(sp.to)) where.createdAt = { ...(where.createdAt as object), lte: new Date(`${sp.to}T23:59:59+05:30`) };
  // Follow-ups due today or overdue, on enquiries that are still open.
  if (sp.due === "1") {
    where.followUpAt = { lt: new Date(new Date(`${todayIST()}T00:00:00+05:30`).getTime() + 86_400_000) };
    if (!where.status) where.status = { in: ["NEW", "CONTACTED", "QUOTATION_SENT", "FOLLOW_UP"] };
  }
  if (typeof sp.source === "string" && /^[\w-]{1,40}$/.test(sp.source)) where.utmSource = sp.source;
  return where;
}
