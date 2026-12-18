import Link from "next/link";
import { BellRing, Download, Plus, Search } from "lucide-react";
import { btn, input, PageHeader, Pagination, StatusBadge, Table } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ENQUIRY_STATUSES, journeyLabel } from "@/lib/constants";
import { formatDate, formatDateTime, formatPhone } from "@/lib/format";
import { enquiryWhere } from "@/lib/admin/enquiry-query";
import { cn } from "@/lib/utils";

export const metadata = { title: "Enquiries" };
const PER_PAGE = 30;

export default async function EnquiriesPage({ searchParams }: PageProps<"/admin/enquiries">) {
  await requireAdmin();
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const where = enquiryWhere(sp);
  const withoutStatus = { ...sp, status: undefined };
  const [rows, total, counts] = await Promise.all([
    prisma.enquiry.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * PER_PAGE, take: PER_PAGE, include: { vehicleCategory: { select: { name: true } } } }),
    prisma.enquiry.count({ where }),
    prisma.enquiry.groupBy({ by: ["status"], where: enquiryWhere(withoutStatus), _count: true }),
  ]);
  const countOf = (s: string) => counts.find((c) => c.status === s)?._count ?? 0;
  const all = counts.reduce((a, c) => a + c._count, 0);
  const qs = (patch: Record<string, string | undefined>) => {
    const u = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...sp, ...patch })) if (typeof v === "string" && v) u.set(k, v);
    return `?${u}`;
  };
  const current = typeof sp.status === "string" ? sp.status : "";
  const due = sp.due === "1";

  return (
    <>
      <PageHeader
        title="Enquiries"
        description="Every booking request, from the website or added by you. Update the status as you contact the customer and send quotations."
        actions={
          <>
            <a href={`/api/admin/enquiries/export${qs({ page: undefined })}`} className={btn.outline}><Download className="size-4" /> Export CSV</a>
            <Link href="/admin/enquiries/new" className={btn.primary}><Plus className="size-4" /> Add enquiry</Link>
          </>
        }
      />
      <div className="scrollbar-none mb-4 flex gap-1.5 overflow-x-auto">
        {[{ value: "", label: "All", n: all }, ...ENQUIRY_STATUSES.map((s) => ({ value: s.value, label: s.label, n: countOf(s.value) }))].map((t) => (
          <Link key={t.value} href={qs({ status: t.value || undefined, page: undefined })} className={cn("shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold", current === t.value ? "bg-forest text-white" : "bg-white text-forest-700 ring-1 ring-line hover:bg-sand")}>
            {t.label} <span className="opacity-60">{t.n}</span>
          </Link>
        ))}
        <Link href={qs({ due: due ? undefined : "1", page: undefined })} className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold", due ? "bg-saffron text-forest" : "bg-white text-saffron-700 ring-1 ring-line hover:bg-sand")}>
          <BellRing className="size-3.5" /> Follow-ups due
        </Link>
      </div>
      <form className="mb-4 flex flex-wrap gap-2">
        {due && <input type="hidden" name="due" value="1" />}
        {current && <input type="hidden" name="status" value={current} />}
        <div className="relative min-w-60 flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-grey" />
          <input name="q" defaultValue={typeof sp.q === "string" ? sp.q : ""} placeholder="Search reference, name, mobile or place…" className={`${input} pl-9`} />
        </div>
        <label className="flex items-center gap-1.5 text-xs text-grey">From <input type="date" name="from" defaultValue={typeof sp.from === "string" ? sp.from : ""} className={`${input} w-auto`} /></label>
        <label className="flex items-center gap-1.5 text-xs text-grey">To <input type="date" name="to" defaultValue={typeof sp.to === "string" ? sp.to : ""} className={`${input} w-auto`} /></label>
        <button className={btn.outline}>Filter</button>
      </form>
      <Table>
        <thead>
          <tr><th>Reference</th><th>Received</th><th>Customer</th><th>Trip</th><th>Travel date</th><th>Vehicle</th><th>Status</th></tr>
        </thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={7} className="py-12 text-center text-grey">No enquiries match.</td></tr>}
          {rows.map((e) => (
            <tr key={e.id}>
              <td><Link href={`/admin/enquiries/${e.id}`} className="font-mono text-[13px] font-semibold text-forest hover:text-saffron-700 hover:underline">{e.reference}</Link></td>
              <td className="whitespace-nowrap text-grey">{formatDateTime(e.createdAt)}</td>
              <td><span className="font-semibold text-forest">{e.name}</span><span className="block text-xs text-grey">{formatPhone(e.mobile)}</span></td>
              <td className="max-w-64"><span className="line-clamp-1">{e.pickupLocation}{e.dropLocation ? ` → ${e.dropLocation}` : ""}</span><span className="block text-xs text-grey">{journeyLabel(e.journeyType)} · {e.passengers} pax</span></td>
              <td className="whitespace-nowrap">{formatDate(e.pickupDate)}</td>
              <td className="text-grey">{e.vehicleCategory?.name ?? "Any"}</td>
              <td><StatusBadge status={e.status} /></td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Pagination page={page} pages={Math.ceil(total / PER_PAGE)} buildHref={(p) => qs({ page: String(p) })} />
    </>
  );
}
