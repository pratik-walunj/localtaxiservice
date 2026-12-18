import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { ActionForm } from "@/components/admin/action-form";
import { btn, input, label, Notice, PageHeader, Panel, StatusBadge } from "@/components/admin/ui";
import { updateBooking } from "@/app/actions/operations";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { BOOKING_STATUSES } from "@/lib/constants";
import { formatDate, formatINR, formatPhone, telHref, whatsappHref } from "@/lib/format";

export const metadata = { title: "Booking" };

const toLocalInput = (d: Date) => new Date(d.getTime() + 5.5 * 3600 * 1000).toISOString().slice(0, 16);

export default async function BookingDetail({ params, searchParams }: PageProps<"/admin/bookings/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const { created } = await searchParams;
  const [b, vehicles] = await Promise.all([
    prisma.booking.findUnique({ where: { id }, include: { customer: true, enquiry: { select: { id: true, reference: true, passengers: true, journeyType: true } } } }),
    prisma.vehicle.findMany({ where: { isActive: true }, include: { category: { select: { name: true } } }, orderBy: { name: "asc" } }),
  ]);
  if (!b) notFound();
  const balance = b.agreedFare ? Number(b.agreedFare) - Number(b.advancePaid ?? 0) : null;
  const confirmMsg = `Hello ${b.customer.name}, your booking ${b.reference} is confirmed.\nPickup: ${b.pickupLocation}\nDate: ${new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(b.pickupAt)}${b.driverName ? `\nDriver: ${b.driverName}${b.driverPhone ? ` (${b.driverPhone})` : ""}` : ""}`;
  return (
    <>
      <PageHeader
        back={{ href: "/admin/bookings", label: "Bookings" }}
        title={`Booking ${b.reference}`}
        description={b.enquiry ? <>From enquiry <Link href={`/admin/enquiries/${b.enquiry.id}`} className="underline">{b.enquiry.reference}</Link></> : undefined}
        actions={
          <>
            <a href={telHref(b.customer.mobile) ?? "#"} className={btn.outline}><Phone className="size-4" /> Call customer</a>
            <a href={whatsappHref(b.customer.whatsapp || b.customer.mobile, confirmMsg) ?? "#"} target="_blank" rel="noopener" className={btn.outline}><MessageCircle className="size-4" /> Send confirmation</a>
          </>
        }
      />
      {created && <Notice>Booking created and enquiry marked as confirmed.</Notice>}
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Panel title="Summary" actions={<StatusBadge status={b.status} kind="booking" />}>
          <dl className="space-y-2 text-sm">
            <div><dt className="text-grey">Customer</dt><dd className="font-semibold text-forest"><Link href={`/admin/customers/${b.customer.id}`} className="underline">{b.customer.name}</Link> · {formatPhone(b.customer.mobile)}</dd></div>
            <div><dt className="text-grey">Trip</dt><dd className="font-semibold text-forest">{b.pickupLocation}{b.dropLocation ? ` → ${b.dropLocation}` : ""}</dd></div>
            {b.returnDate && <div><dt className="text-grey">Return</dt><dd className="font-semibold text-forest">{formatDate(b.returnDate)}</dd></div>}
            {b.enquiry && <div><dt className="text-grey">Passengers</dt><dd className="font-semibold text-forest">{b.enquiry.passengers}</dd></div>}
            <div><dt className="text-grey">Agreed fare / advance / balance</dt><dd className="font-semibold text-forest">{formatINR(b.agreedFare?.toString()) ?? "—"} / {formatINR(b.advancePaid?.toString()) ?? "—"} / {balance !== null ? formatINR(balance) : "—"}</dd></div>
          </dl>
        </Panel>
        <Panel title="Edit booking">
          <ActionForm action={updateBooking.bind(null, b.id)}>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label htmlFor="status" className={label}>Status</label><select id="status" name="status" defaultValue={b.status} className={input}>{BOOKING_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></div>
              <div><label htmlFor="pickupAt" className={label}>Pickup (IST)</label><input id="pickupAt" name="pickupAt" type="datetime-local" defaultValue={toLocalInput(b.pickupAt)} required className={input} /></div>
              <div className="sm:col-span-2"><label htmlFor="vehicleId" className={label}>Vehicle</label><select id="vehicleId" name="vehicleId" defaultValue={b.vehicleId ?? ""} className={input}><option value="">Unassigned</option>{vehicles.map((v) => <option key={v.id} value={v.id}>{v.name}{v.registrationNo ? ` · ${v.registrationNo}` : ""} ({v.category.name})</option>)}</select></div>
              <div><label htmlFor="driverName" className={label}>Driver name</label><input id="driverName" name="driverName" defaultValue={b.driverName ?? ""} className={input} /></div>
              <div><label htmlFor="driverPhone" className={label}>Driver phone</label><input id="driverPhone" name="driverPhone" defaultValue={b.driverPhone ?? ""} className={input} /></div>
              <div><label htmlFor="agreedFare" className={label}>Agreed fare (₹)</label><input id="agreedFare" name="agreedFare" defaultValue={b.agreedFare?.toString() ?? ""} className={input} /></div>
              <div><label htmlFor="advancePaid" className={label}>Advance received (₹)</label><input id="advancePaid" name="advancePaid" defaultValue={b.advancePaid?.toString() ?? ""} className={input} /></div>
              <div className="sm:col-span-2"><label htmlFor="notes" className={label}>Notes</label><textarea id="notes" name="notes" rows={3} defaultValue={b.notes ?? ""} className={`${input} h-auto py-2`} /></div>
            </div>
          </ActionForm>
        </Panel>
      </div>
    </>
  );
}
