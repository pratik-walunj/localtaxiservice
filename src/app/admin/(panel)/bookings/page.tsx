import Link from "next/link";
import { AlertTriangle, Download, MessageCircle, Phone, Search } from "lucide-react";
import { btn, input, PageHeader, Pagination, StatusBadge, Table } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { BOOKING_STATUSES } from "@/lib/constants";
import { formatDateTime, formatINR, formatPhone, telHref, whatsappHref } from "@/lib/format";
import { BOOKING_VIEWS, bookingView, bookingWhere } from "@/lib/admin/booking-query";
import { cn } from "@/lib/utils";

export const metadata = { title: "Bookings" };
const PER_PAGE = 30;

export default async function BookingsPage({ searchParams }: PageProps<"/admin/bookings">) {
  await requireAdmin();
  const sp = await searchParams;
  const view = bookingView(sp);
  const page = Math.max(1, Number(sp.page) || 1);
  const where = bookingWhere(sp);
  const [rows, total, money, statusCounts] = await Promise.all([
    prisma.booking.findMany({ where, orderBy: { pickupAt: view === "past" ? "desc" : "asc" }, skip: (page - 1) * PER_PAGE, take: PER_PAGE, include: { customer: true, vehicle: { select: { name: true, registrationNo: true } } } }),
    prisma.booking.count({ where }),
    prisma.booking.aggregate({ where: { ...where, status: where.status ?? { not: "CANCELLED" } }, _sum: { agreedFare: true, advancePaid: true } }),
    prisma.booking.groupBy({ by: ["status"], where: bookingWhere({ ...sp, status: undefined }), _count: true }),
  ]);
  const fare = Number(money._sum.agreedFare ?? 0);
  const advance = Number(money._sum.advancePaid ?? 0);
  const status = typeof sp.status === "string" ? sp.status : "";
  const q = typeof sp.q === "string" ? sp.q : "";
  const unassigned = sp.unassigned === "1";
  const qs = (patch: Record<string, string | undefined>) => {
    const u = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...sp, ...patch })) if (typeof v === "string" && v) u.set(k, v);
    return `?${u}`;
  };
  const countOf = (s: string) => statusCounts.find((c) => c.status === s)?._count ?? 0;

  return (
    <>
      <PageHeader
        title="Bookings"
        description="Confirmed trips, created from enquiries after availability was checked."
        actions={<a href={`/api/admin/bookings/export${qs({ page: undefined })}`} className={btn.outline}><Download className="size-4" /> Export CSV</a>}
      />

      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        {BOOKING_VIEWS.map((t) => (
          <Link key={t.value} href={qs({ view: t.value, page: undefined })} className={cn("rounded-full px-3.5 py-1.5 text-sm font-semibold", view === t.value ? "bg-forest text-white" : "bg-white text-forest-700 ring-1 ring-line hover:bg-sand")}>{t.label}</Link>
        ))}
        <span className="mx-1 h-5 w-px bg-line" aria-hidden />
        {[{ value: "", label: "Any status", n: statusCounts.reduce((s, c) => s + c._count, 0) }, ...BOOKING_STATUSES.map((s) => ({ value: s.value, label: s.label, n: countOf(s.value) }))].map((t) => (
          <Link key={t.value || "any"} href={qs({ status: t.value || undefined, page: undefined })} className={cn("rounded-full px-3 py-1 text-xs font-semibold", status === t.value ? "bg-forest-700 text-white" : "bg-white text-forest-700 ring-1 ring-line hover:bg-sand")}>
            {t.label} <span className="opacity-60">{t.n}</span>
          </Link>
        ))}
        <Link href={qs({ unassigned: unassigned ? undefined : "1", page: undefined })} className={cn("inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold", unassigned ? "bg-saffron text-forest" : "bg-white text-saffron-700 ring-1 ring-line hover:bg-sand")}>
          <AlertTriangle className="size-3" /> No driver yet
        </Link>
      </div>

      <form className="mb-4 flex gap-2">
        <input type="hidden" name="view" value={view} />
        {status && <input type="hidden" name="status" value={status} />}
        {unassigned && <input type="hidden" name="unassigned" value="1" />}
        <div className="relative flex-1"><Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-grey" /><input name="q" defaultValue={q} placeholder="Search booking, customer, mobile, driver or place…" className={`${input} pl-9`} /></div>
        <button className={btn.outline}>Search</button>
      </form>

      <div className="mb-4 grid grid-cols-3 gap-3 text-sm">
        {[
          { l: "Trips", v: total.toLocaleString("en-IN") },
          { l: "Agreed fares", v: formatINR(fare) ?? "₹0" },
          { l: "Balance to collect", v: formatINR(Math.max(0, fare - advance)) ?? "₹0" },
        ].map((x) => (
          <div key={x.l} className="rounded-xl border border-line bg-white px-4 py-3">
            <p className="text-xs text-grey">{x.l}</p>
            <p className="font-heading text-lg font-semibold text-forest tabular-nums">{x.v}</p>
          </div>
        ))}
      </div>

      <Table>
        <thead><tr><th>Booking</th><th>Pickup</th><th>Customer</th><th>Trip</th><th>Vehicle / driver</th><th>Fare / balance</th><th>Status</th></tr></thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={7} className="py-12 text-center text-grey">No bookings match.</td></tr>}
          {rows.map((b) => {
            const balance = b.agreedFare ? Number(b.agreedFare) - Number(b.advancePaid ?? 0) : null;
            return (
              <tr key={b.id}>
                <td><Link href={`/admin/bookings/${b.id}`} className="font-mono text-[13px] font-semibold text-forest hover:underline">{b.reference}</Link></td>
                <td className="whitespace-nowrap">{formatDateTime(b.pickupAt)}</td>
                <td>
                  <span className="font-semibold text-forest">{b.customer.name}</span>
                  <span className="mt-0.5 flex items-center gap-2 text-xs text-grey">
                    {formatPhone(b.customer.mobile)}
                    {telHref(b.customer.mobile) && <a href={telHref(b.customer.mobile)!} aria-label="Call" className="hover:text-forest"><Phone className="size-3.5" /></a>}
                    {whatsappHref(b.customer.whatsapp || b.customer.mobile) && <a href={whatsappHref(b.customer.whatsapp || b.customer.mobile)!} target="_blank" rel="noopener" aria-label="WhatsApp" className="hover:text-emerald-700"><MessageCircle className="size-3.5" /></a>}
                  </span>
                </td>
                <td className="max-w-60"><span className="line-clamp-1">{b.pickupLocation}{b.dropLocation ? ` → ${b.dropLocation}` : ""}</span></td>
                <td className="text-grey">
                  {b.vehicle ? `${b.vehicle.name}${b.vehicle.registrationNo ? ` · ${b.vehicle.registrationNo}` : ""}` : "Vehicle not set"}
                  {b.driverName ? <span className="block text-xs">{b.driverName}</span> : b.status !== "CANCELLED" && b.status !== "COMPLETED" && <span className="block text-xs font-semibold text-rose-700">No driver assigned</span>}
                </td>
                <td className="whitespace-nowrap tabular-nums">{formatINR(b.agreedFare?.toString()) ?? "—"}{balance !== null && balance > 0 && <span className="block text-xs text-saffron-700">{formatINR(balance)} due</span>}</td>
                <td><StatusBadge status={b.status} kind="booking" /></td>
              </tr>
            );
          })}
        </tbody>
      </Table>
      <Pagination page={page} pages={Math.ceil(total / PER_PAGE)} buildHref={(p) => qs({ page: String(p) })} />
    </>
  );
}
