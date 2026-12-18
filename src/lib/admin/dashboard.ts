import "server-only";
import { prisma } from "@/lib/db";
import { journeyLabel, OFFLINE_SOURCES } from "@/lib/constants";
import { todayIST } from "@/lib/format";

const DAY = 86_400_000;
const IST_OFFSET = 5.5 * 3600_000;
export const RANGES = [7, 30, 90] as const;
export type RangeDays = (typeof RANGES)[number];

/** YYYY-MM-DD of a moment, in India time. */
export const istDay = (d: Date) => new Date(d.getTime() + IST_OFFSET).toISOString().slice(0, 10);
const istMonth = (d: Date) => istDay(d).slice(0, 7);

const OPEN_ENQUIRY = ["NEW", "CONTACTED", "QUOTATION_SENT", "FOLLOW_UP"] as const;
const sum = (rows: { v: unknown }[]) => rows.reduce((s, r) => s + Number(r.v ?? 0), 0);

export function sourceLabel(utmSource: string | null) {
  if (!utmSource) return "Website (direct or search)";
  const known = OFFLINE_SOURCES.find((s) => s.value === utmSource)?.label;
  return known ?? utmSource.charAt(0).toUpperCase() + utmSource.slice(1);
}

export async function getDashboardData(range: RangeDays) {
  const now = new Date();
  const startToday = new Date(`${todayIST()}T00:00:00+05:30`);
  const endToday = new Date(startToday.getTime() + DAY);
  const start = new Date(startToday.getTime() - (range - 1) * DAY);
  const prevStart = new Date(start.getTime() - range * DAY);
  const inRange = { gte: start };
  const inPrev = { gte: prevStart, lt: start };
  const todayDate = new Date(`${todayIST()}T00:00:00Z`); // @db.Date columns are stored as UTC midnight
  const monthStart = new Date(`${istMonth(new Date(startToday.getTime() - 150 * DAY))}-01T00:00:00+05:30`);

  const notCancelled = { status: { not: "CANCELLED" as const } };
  const sentStatuses = { in: ["SENT", "ACCEPTED", "DECLINED"] as ("SENT" | "ACCEPTED" | "DECLINED")[] };
  const funnelBase = { createdAt: inRange };

  const [
    enqNow, enqPrev, enqDays,
    qNow, qPrev, bNow, bPrev, outstanding,
    received, quoted, confirmed, completed, cancelled,
    newWaiting, newCount, followUps, followUpCount, agenda, quotesAwaiting, quotesAwaitingCount,
    byStatus, byJourney, topRoutes, topCats, bySource, byPage, recent, monthly, settings, verifiedPrices, catPhotos,
  ] = await Promise.all([
    prisma.enquiry.count({ where: { createdAt: inRange } }),
    prisma.enquiry.count({ where: { createdAt: inPrev } }),
    prisma.enquiry.findMany({ where: { createdAt: inRange }, select: { createdAt: true } }),

    prisma.quotation.findMany({ where: { sentAt: inRange, status: sentStatuses }, select: { total: true } }),
    prisma.quotation.findMany({ where: { sentAt: inPrev, status: sentStatuses }, select: { total: true } }),
    prisma.booking.findMany({ where: { createdAt: inRange, ...notCancelled }, select: { agreedFare: true, advancePaid: true } }),
    prisma.booking.findMany({ where: { createdAt: inPrev, ...notCancelled }, select: { agreedFare: true, advancePaid: true } }),
    prisma.booking.findMany({ where: { status: { in: ["SCHEDULED", "IN_PROGRESS"] }, agreedFare: { not: null } }, select: { agreedFare: true, advancePaid: true } }),

    prisma.enquiry.count({ where: funnelBase }),
    prisma.enquiry.count({ where: { ...funnelBase, OR: [{ quotations: { some: { status: sentStatuses } } }, { quotedAmount: { not: null } }, { status: { in: ["QUOTATION_SENT", "CONFIRMED", "COMPLETED"] } }, { booking: { isNot: null } }] } }),
    prisma.enquiry.count({ where: { ...funnelBase, OR: [{ status: { in: ["CONFIRMED", "COMPLETED"] } }, { booking: { isNot: null } }] } }),
    prisma.enquiry.count({ where: { ...funnelBase, status: "COMPLETED" } }),
    prisma.enquiry.count({ where: { ...funnelBase, status: "CANCELLED" } }),

    prisma.enquiry.findMany({ where: { status: "NEW" }, orderBy: { createdAt: "asc" }, take: 5, select: { id: true, name: true, mobile: true, whatsapp: true, pickupLocation: true, dropLocation: true, pickupDate: true, createdAt: true } }),
    prisma.enquiry.count({ where: { status: "NEW" } }),
    prisma.enquiry.findMany({ where: { followUpAt: { lt: endToday }, status: { in: [...OPEN_ENQUIRY] } }, orderBy: { followUpAt: "asc" }, take: 5, select: { id: true, name: true, mobile: true, whatsapp: true, followUpAt: true, status: true, pickupLocation: true, dropLocation: true } }),
    prisma.enquiry.count({ where: { followUpAt: { lt: endToday }, status: { in: [...OPEN_ENQUIRY] } } }),
    prisma.booking.findMany({ where: { pickupAt: { gte: startToday, lt: new Date(startToday.getTime() + 2 * DAY) }, status: { in: ["SCHEDULED", "IN_PROGRESS"] } }, orderBy: { pickupAt: "asc" }, take: 8, include: { customer: { select: { name: true, mobile: true } }, vehicle: { select: { name: true, registrationNo: true } } } }),
    prisma.quotation.findMany({ where: { status: "SENT", validUntil: { gte: todayDate } }, orderBy: { validUntil: "asc" }, take: 5, select: { id: true, number: true, customerName: true, customerMobile: true, total: true, validUntil: true, viewedAt: true, sentAt: true } }),
    prisma.quotation.count({ where: { status: "SENT", validUntil: { gte: todayDate } } }),

    prisma.enquiry.groupBy({ by: ["status"], _count: true }),
    prisma.enquiry.groupBy({ by: ["journeyType"], where: { createdAt: inRange }, _count: true }),
    prisma.enquiry.groupBy({ by: ["routeId"], where: { routeId: { not: null }, createdAt: inRange }, _count: true, orderBy: { _count: { routeId: "desc" } }, take: 5 }),
    prisma.enquiry.groupBy({ by: ["vehicleCategoryId"], where: { vehicleCategoryId: { not: null }, createdAt: inRange }, _count: true, orderBy: { _count: { vehicleCategoryId: "desc" } }, take: 5 }),
    prisma.enquiry.groupBy({ by: ["utmSource"], where: { createdAt: inRange }, _count: true }),
    prisma.enquiry.groupBy({ by: ["sourcePath"], where: { createdAt: inRange, sourcePath: { not: null } }, _count: true, orderBy: { _count: { sourcePath: "desc" } }, take: 5 }),
    prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 6, select: { id: true, reference: true, name: true, mobile: true, pickupLocation: true, dropLocation: true, journeyType: true, status: true, createdAt: true } }),
    prisma.booking.findMany({ where: { createdAt: { gte: monthStart }, ...notCancelled }, select: { createdAt: true, agreedFare: true } }),
    prisma.siteSettings.findUnique({ where: { id: "default" }, select: { phone: true, email: true, notificationEmail: true, addressLine: true, city: true, gstin: true, paymentInstructions: true } }),
    prisma.routePrice.count({ where: { isVerified: true, isActive: true } }),
    prisma.vehicleCategory.groupBy({ by: ["isActive"], where: { isActive: true }, _count: { _all: true, imageUrl: true } }),
  ]);

  const [routes, cats] = await Promise.all([
    prisma.route.findMany({ where: { id: { in: topRoutes.map((r) => r.routeId!) } }, select: { id: true, fromCity: { select: { name: true } }, toCity: { select: { name: true } } } }),
    prisma.vehicleCategory.findMany({ where: { id: { in: topCats.map((c) => c.vehicleCategoryId!) } }, select: { id: true, name: true } }),
  ]);

  // Daily enquiries for the chart.
  const perDay = new Map<string, number>();
  for (const e of enqDays) perDay.set(istDay(e.createdAt), (perDay.get(istDay(e.createdAt)) ?? 0) + 1);
  const dayFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });
  const daily = Array.from({ length: range }, (_, i) => {
    const d = new Date(start.getTime() + i * DAY);
    return { key: istDay(d), label: dayFmt.format(d), value: perDay.get(istDay(d)) ?? 0 };
  });

  // Value of bookings made, per month (last 6 months incl. this one).
  const perMonth = new Map<string, number>();
  for (const b of monthly) perMonth.set(istMonth(b.createdAt), (perMonth.get(istMonth(b.createdAt)) ?? 0) + Number(b.agreedFare ?? 0));
  const monthFmt = new Intl.DateTimeFormat("en-IN", { month: "short", year: "2-digit", timeZone: "UTC" });
  const months = Array.from({ length: 6 }, (_, i) => {
    const [y, m] = istMonth(startToday).split("-").map(Number);
    const d = new Date(Date.UTC(y, m - 1 - (5 - i), 1));
    const key = d.toISOString().slice(0, 7);
    return { key, label: monthFmt.format(d), value: Math.round(perMonth.get(key) ?? 0) };
  });

  const value = (rows: { agreedFare: unknown }[]) => sum(rows.map((r) => ({ v: r.agreedFare })));
  const advance = (rows: { advancePaid: unknown }[]) => sum(rows.map((r) => ({ v: r.advancePaid })));
  const balanceDue = outstanding.reduce((s, b) => s + Math.max(0, Number(b.agreedFare) - Number(b.advancePaid ?? 0)), 0);

  const photoGroup = catPhotos[0];
  const smtpReady = Boolean(process.env.SMTP_HOST) && Boolean(settings?.notificationEmail || settings?.email);
  const setup = [
    { done: Boolean(settings?.phone), label: "Business phone number", hint: "Shows Call buttons across the website.", href: "/admin/settings" },
    { done: Boolean(settings?.email), label: "Business email", hint: "Shown on the website and quotations.", href: "/admin/settings" },
    { done: Boolean(settings?.addressLine && settings?.city), label: "Business address", hint: "Needed for local search listings.", href: "/admin/settings" },
    { done: smtpReady, label: "Email alerts for new enquiries", hint: "Set SMTP_* in the server environment and a notification email in settings.", href: "/admin/settings" },
    { done: verifiedPrices > 0, label: "Verified fares", hint: "Lets quotations fill prices automatically and shows prices on route pages.", href: "/admin/manage/route-prices" },
    { done: Boolean(settings?.paymentInstructions), label: "Payment instructions", hint: "Printed on every quotation.", href: "/admin/settings" },
    { done: Boolean(photoGroup && photoGroup._count.imageUrl === photoGroup._count._all), label: "Your own vehicle photos", hint: photoGroup ? `${photoGroup._count.imageUrl} of ${photoGroup._count._all} vehicle types use your photos; the rest show stock photos.` : "Add vehicle types first.", href: "/admin/manage/vehicle-categories" },
  ];

  return {
    range,
    kpis: {
      enquiries: { now: enqNow, prev: enqPrev },
      quotes: { now: qNow.length, prev: qPrev.length, valueNow: sum(qNow.map((q) => ({ v: q.total }))) },
      bookings: { now: bNow.length, prev: bPrev.length },
      bookedValue: { now: value(bNow), prev: value(bPrev) },
      advance: { now: advance(bNow), prev: advance(bPrev) },
      balanceDue: { now: balanceDue, trips: outstanding.length },
    },
    funnel: { received, quoted, confirmed, completed, cancelled },
    daily,
    months,
    attention: { newWaiting, newCount, followUps, followUpCount, agenda, quotesAwaiting, quotesAwaitingCount },
    byStatus: Object.fromEntries(byStatus.map((s) => [s.status, s._count])) as Record<string, number>,
    journeys: byJourney.sort((a, b) => b._count - a._count).map((j) => ({ label: journeyLabel(j.journeyType), n: j._count })),
    routes: topRoutes.map((r) => {
      const x = routes.find((y) => y.id === r.routeId);
      return { label: x ? `${x.fromCity.name} → ${x.toCity.name}` : "—", n: r._count };
    }),
    vehicles: topCats.map((c) => ({ label: cats.find((x) => x.id === c.vehicleCategoryId)?.name ?? "—", n: c._count })),
    sources: bySource.sort((a, b) => b._count - a._count).map((s) => ({ label: sourceLabel(s.utmSource), n: s._count })),
    pages: byPage.map((p) => ({ label: p.sourcePath ?? "—", n: p._count })),
    recent,
    setup,
    now,
  };
}

export type DashboardData = Awaited<ReturnType<typeof getDashboardData>>;
