import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, FileText, Mail, MessageCircle, Phone, Plus } from "lucide-react";
import { ActionForm } from "@/components/admin/action-form";
import { btn, input, label, Notice, PageHeader, Panel, StatusBadge } from "@/components/admin/ui";
import { createBooking, updateEnquiry } from "@/app/actions/operations";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ENQUIRY_STATUSES, journeyLabel, OFFLINE_SOURCES } from "@/lib/constants";
import { formatDate, formatDateTime, formatINR, formatPhone, formatTime12, telHref, whatsappHref } from "@/lib/format";

export const metadata = { title: "Enquiry" };

/** Date → "YYYY-MM-DDTHH:mm" in IST for datetime-local inputs. */
function toLocalInput(d: Date | null | undefined) {
  if (!d) return "";
  const ist = new Date(d.getTime() + 5.5 * 3600 * 1000);
  return ist.toISOString().slice(0, 16);
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[130px_1fr] gap-3 py-2 text-sm">
      <dt className="text-grey">{k}</dt>
      <dd className="font-medium text-forest">{v || <span className="text-grey">—</span>}</dd>
    </div>
  );
}

export default async function EnquiryDetail({ params, searchParams }: PageProps<"/admin/enquiries/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const { added } = await searchParams;
  const e = await prisma.enquiry.findUnique({
    where: { id },
    include: {
      vehicleCategory: true,
      route: { select: { slug: true } },
      statusLogs: { orderBy: { createdAt: "desc" } },
      booking: { select: { id: true, reference: true, status: true } },
      quotations: { orderBy: { createdAt: "desc" }, select: { id: true, number: true, status: true, total: true, createdAt: true } },
      customer: { select: { id: true, _count: { select: { enquiries: true } } } },
    },
  });
  if (!e) notFound();
  const vehicles = await prisma.vehicle.findMany({
    where: { isActive: true },
    include: { category: { select: { name: true } } },
    orderBy: [{ category: { sortOrder: "asc" } }, { name: "asc" }],
  });
  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" }, select: { businessName: true } });
  const waTo = e.whatsapp || e.mobile;
  const waMsg = `Hello ${e.name}, thank you for your enquiry ${e.reference} with ${settings?.businessName ?? "us"} for ${e.pickupLocation}${e.dropLocation ? ` to ${e.dropLocation}` : ""} on ${formatDate(e.pickupDate)}.`;
  const defaultPickup = `${e.pickupDate.toISOString().slice(0, 10)}T${e.pickupTime || "09:00"}`;

  return (
    <>
      <PageHeader
        back={{ href: "/admin/enquiries", label: "Enquiries" }}
        title={`${e.name} · ${e.reference}`}
        description={<>{e.utmMedium === "offline" ? "Added by staff" : "Received"} {formatDateTime(e.createdAt)}{e.utmMedium === "offline" && e.utmSource ? <> · {OFFLINE_SOURCES.find((s) => s.value === e.utmSource)?.label ?? e.utmSource}</> : e.sourcePath && <> from <code className="text-xs">{e.sourcePath}</code></>}</>}
        actions={
          <>
            <a href={telHref(e.mobile) ?? "#"} className={btn.outline}><Phone className="size-4" /> Call</a>
            <a href={whatsappHref(waTo, waMsg) ?? "#"} target="_blank" rel="noopener" className={btn.outline}><MessageCircle className="size-4" /> WhatsApp</a>
            {e.email && <a href={`mailto:${e.email}?subject=${encodeURIComponent(`Your enquiry ${e.reference}`)}`} className={btn.outline}><Mail className="size-4" /> Email</a>}
          </>
        }
      />
      {added && <Notice>Enquiry added. Next: send a quotation or set a follow-up below.</Notice>}
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <Panel title="Trip" actions={<StatusBadge status={e.status} />}>
            <dl className="divide-y divide-line">
              <Row k="Journey" v={journeyLabel(e.journeyType)} />
              <Row k="Pickup" v={e.pickupLocation} />
              <Row k="Drop" v={e.dropLocation} />
              <Row k="Date & time" v={`${formatDate(e.pickupDate)}${e.pickupTime ? `, ${formatTime12(e.pickupTime)}` : " (time flexible)"}`} />
              <Row k="Return" v={e.returnDate ? formatDate(e.returnDate) : null} />
              <Row k="Passengers" v={e.passengers} />
              <Row k="Vehicle" v={e.vehicleCategory?.name ?? e.vehiclePreference ?? "Any suitable vehicle"} />
              <Row k="Matched route" v={e.route ? <Link href={`/routes/${e.route.slug}`} target="_blank" className="underline">{e.route.slug}</Link> : null} />
              <Row k="Requirements" v={e.specialRequirements ? <span className="whitespace-pre-line">{e.specialRequirements}</span> : null} />
            </dl>
          </Panel>
          <Panel title="Customer" actions={<Link href={`/admin/customers/${e.customer.id}`} className="text-sm font-semibold text-forest underline">Profile ({e.customer._count.enquiries} enquiries)</Link>}>
            <dl className="divide-y divide-line">
              <Row k="Name" v={e.name} />
              <Row k="Mobile" v={formatPhone(e.mobile)} />
              <Row k="WhatsApp" v={e.whatsapp ? formatPhone(e.whatsapp) : null} />
              <Row k="Email" v={e.email} />
              <Row k="Campaign" v={[e.utmSource, e.utmMedium, e.utmCampaign].filter(Boolean).join(" / ") || null} />
            </dl>
          </Panel>
          <Panel title="History">
            <ol className="space-y-4">
              {e.statusLogs.map((l) => (
                <li key={l.id} className="flex gap-3 text-sm">
                  <span className="mt-1.5 size-2 shrink-0 rounded-full bg-saffron" />
                  <div>
                    <p className="flex flex-wrap items-center gap-2"><StatusBadge status={l.toStatus} /><span className="text-xs text-grey">{formatDateTime(l.createdAt)} · {l.changedBy ?? "system"}</span></p>
                    {l.note && <p className="mt-1 text-forest-700">{l.note}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel
            title="Quotations"
            actions={<Link href={`/admin/quotations/new?enquiry=${e.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-forest underline"><Plus className="size-3.5" />Create quotation</Link>}
          >
            {e.quotations.length === 0 ? (
              <div className="text-sm text-grey">
                <p>No quotation yet. Build one with prices, inclusions and terms. You get a web link and a PDF to send on WhatsApp.</p>
                <Link href={`/admin/quotations/new?enquiry=${e.id}`} className={`${btn.gold} mt-3`}><FileText className="size-4" /> Create quotation</Link>
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {e.quotations.map((q) => (
                  <li key={q.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                    <Link href={`/admin/quotations/${q.id}`} className="font-mono font-semibold text-forest underline">{q.number}</Link>
                    <span className="tabular-nums">{formatINR(q.total.toString())}</span>
                    <StatusBadge status={q.status} kind="quotation" />
                  </li>
                ))}
              </ul>
            )}
          </Panel>
          <Panel title="Update status">
            <ActionForm action={updateEnquiry.bind(null, e.id)} submitLabel="Update enquiry">
              <div>
                <label htmlFor="status" className={label}>Status</label>
                <select id="status" name="status" defaultValue={e.status} className={input}>
                  {ENQUIRY_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="quotedAmount" className={label}>Quoted amount (₹)</label>
                  <input id="quotedAmount" name="quotedAmount" inputMode="decimal" defaultValue={e.quotedAmount?.toString() ?? ""} className={input} />
                </div>
                <div>
                  <label htmlFor="followUpAt" className={label}>Follow up on</label>
                  <input id="followUpAt" name="followUpAt" type="datetime-local" defaultValue={toLocalInput(e.followUpAt)} className={input} />
                </div>
              </div>
              <div>
                <label htmlFor="note" className={label}>Note for history (optional)</label>
                <input id="note" name="note" placeholder="e.g. Sent quote for Innova Crysta on WhatsApp" className={input} />
              </div>
              <div>
                <label htmlFor="adminNotes" className={label}>Internal notes</label>
                <textarea id="adminNotes" name="adminNotes" rows={4} defaultValue={e.adminNotes ?? ""} className={`${input} h-auto py-2`} />
              </div>
            </ActionForm>
          </Panel>

          {e.booking ? (
            <Panel title="Booking">
              <p className="text-sm">
                <Link href={`/admin/bookings/${e.booking.id}`} className="font-mono font-semibold text-forest underline">{e.booking.reference}</Link>{" "}
                <StatusBadge status={e.booking.status} kind="booking" />
              </p>
            </Panel>
          ) : (
            <Panel title="Create booking">
              <p className="mb-4 text-xs text-grey">
                Create a booking only after you have confirmed vehicle availability and the customer has accepted the quotation
                {e.quotedAmount ? ` (${formatINR(e.quotedAmount.toString())})` : ""}. This marks the enquiry as Confirmed.
              </p>
              <ActionForm action={createBooking.bind(null, e.id)} submitLabel="Create booking" variant="gold">
                <div>
                  <label htmlFor="pickupAt" className={label}>Confirmed pickup (IST) *</label>
                  <input id="pickupAt" name="pickupAt" type="datetime-local" required defaultValue={defaultPickup} className={input} />
                </div>
                <div>
                  <label htmlFor="vehicleId" className={label}>Assigned vehicle</label>
                  <select id="vehicleId" name="vehicleId" className={input}>
                    <option value="">Assign later</option>
                    {vehicles.map((v) => <option key={v.id} value={v.id}>{v.name}{v.registrationNo ? ` · ${v.registrationNo}` : ""} ({v.category.name})</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label htmlFor="driverName" className={label}>Driver name</label><input id="driverName" name="driverName" className={input} /></div>
                  <div><label htmlFor="driverPhone" className={label}>Driver phone</label><input id="driverPhone" name="driverPhone" className={input} /></div>
                  <div><label htmlFor="agreedFare" className={label}>Agreed fare (₹)</label><input id="agreedFare" name="agreedFare" defaultValue={e.quotedAmount?.toString() ?? ""} inputMode="decimal" className={input} /></div>
                  <div><label htmlFor="advancePaid" className={label}>Advance received (₹)</label><input id="advancePaid" name="advancePaid" inputMode="decimal" className={input} /></div>
                </div>
                <div><label htmlFor="bnotes" className={label}>Notes</label><textarea id="bnotes" name="notes" rows={2} className={`${input} h-auto py-2`} /></div>
              </ActionForm>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-grey"><CalendarCheck className="size-3.5" /> Recording an advance here does not process any payment.</p>
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}
