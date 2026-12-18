import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import { BOOKING_STATUSES } from "@/lib/constants";
import { todayIST } from "@/lib/format";

export const BOOKING_VIEWS = [
  { value: "today", label: "Today" },
  { value: "upcoming", label: "Upcoming" },
  { value: "past", label: "Past" },
  { value: "all", label: "All" },
] as const;
export type BookingView = (typeof BOOKING_VIEWS)[number]["value"];

export function bookingView(sp: Record<string, string | string[] | undefined>): BookingView {
  return BOOKING_VIEWS.find((v) => v.value === sp.view)?.value ?? "upcoming";
}

export function bookingWhere(sp: Record<string, string | string[] | undefined>): Prisma.BookingWhereInput {
  const view = bookingView(sp);
  const startToday = new Date(`${todayIST()}T00:00:00+05:30`);
  const endToday = new Date(startToday.getTime() + 86_400_000);
  const where: Prisma.BookingWhereInput = {};
  if (view === "today") where.pickupAt = { gte: startToday, lt: endToday };
  if (view === "upcoming") where.pickupAt = { gte: startToday };
  if (view === "past") where.pickupAt = { lt: startToday };
  const status = typeof sp.status === "string" ? sp.status : "";
  if (BOOKING_STATUSES.some((s) => s.value === status)) where.status = status as Prisma.BookingWhereInput["status"];
  if (sp.unassigned === "1") where.driverName = null;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  if (q) {
    const digits = q.replace(/\D/g, "");
    where.OR = [
      { reference: { contains: q, mode: "insensitive" } },
      { pickupLocation: { contains: q, mode: "insensitive" } },
      { dropLocation: { contains: q, mode: "insensitive" } },
      { driverName: { contains: q, mode: "insensitive" } },
      { customer: { name: { contains: q, mode: "insensitive" } } },
      ...(digits.length >= 4 ? [{ customer: { mobile: { contains: digits } } }, { driverPhone: { contains: digits } }] : []),
    ];
  }
  return where;
}
