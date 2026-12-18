import Link from "next/link";
import { Plus } from "lucide-react";
import { btn, PageHeader, Pagination, StatusBadge, Table } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { QUOTATION_STATUSES } from "@/lib/constants";
import { prisma } from "@/lib/db";
import { formatDate, formatINR, formatPhone } from "@/lib/format";
import { isExpired } from "@/lib/quotations";
import { cn } from "@/lib/utils";

export const metadata = { title: "Quotations" };
const PER_PAGE = 30;

export default async function QuotationsPage({ searchParams }: PageProps<"/admin/quotations">) {
  await requireAdmin();
  const sp = await searchParams;
  const status = typeof sp.status === "string" && QUOTATION_STATUSES.some((s) => s.value === sp.status) ? sp.status : undefined;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  const page = Math.max(1, Number(sp.page) || 1);
  const where = {
    ...(status ? { status: status as never } : {}),
    ...(q
      ? {
          OR: [
            { number: { contains: q, mode: "insensitive" as const } },
            { customerName: { contains: q, mode: "insensitive" as const } },
            { customerMobile: { contains: q.replace(/\D/g, "") || q } },
            { pickupLocation: { contains: q, mode: "insensitive" as const } },
            { dropLocation: { contains: q, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };
  const [rows, total] = await Promise.all([
    prisma.quotation.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * PER_PAGE, take: PER_PAGE }),
    prisma.quotation.count({ where }),
  ]);
  const href = (p: Record<string, string | number | undefined>) => {
    const u = new URLSearchParams();
    for (const [k, v] of Object.entries({ status, q: q || undefined, ...p })) if (v !== undefined && v !== "") u.set(k, String(v));
    return `?${u.toString()}`;
  };

  return (
    <>
      <PageHeader
        title="Quotations"
        description="Priced offers with a shareable web link and PDF. Create one from an enquiry to prefill the trip."
        actions={<Link href="/admin/quotations/new" className={btn.gold}><Plus className="size-4" /> New quotation</Link>}
      />
      <div className="mb-4 flex flex-wrap items-center gap-1.5">
        <Link href={href({ status: undefined, page: undefined })} className={cn("rounded-full px-3.5 py-1.5 text-sm font-semibold", !status ? "bg-forest text-white" : "bg-white text-forest-700 ring-1 ring-line")}>All</Link>
        {QUOTATION_STATUSES.map((s) => (
          <Link key={s.value} href={href({ status: s.value, page: undefined })} className={cn("rounded-full px-3.5 py-1.5 text-sm font-semibold", status === s.value ? "bg-forest text-white" : "bg-white text-forest-700 ring-1 ring-line")}>{s.label}</Link>
        ))}
        <form className="ml-auto">
          {status && <input type="hidden" name="status" value={status} />}
          <input name="q" defaultValue={q} placeholder="Search number, name, mobile, place" className="h-9 w-64 rounded-lg border border-line bg-white px-3 text-sm" />
        </form>
      </div>
      <Table>
        <thead><tr><th>Quotation</th><th>Customer</th><th>Trip</th><th>Travel date</th><th>Total</th><th>Valid until</th><th>Status</th></tr></thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={7} className="py-12 text-center text-grey">No quotations yet. Open an enquiry and choose “Create quotation”.</td></tr>}
          {rows.map((r) => {
            const expired = r.status === "SENT" && isExpired(r.validUntil);
            return (
              <tr key={r.id}>
                <td><Link href={`/admin/quotations/${r.id}`} className="font-mono text-[13px] font-semibold text-forest hover:underline">{r.number}</Link><span className="block text-xs text-grey">{formatDate(r.createdAt)}</span></td>
                <td><span className="font-semibold text-forest">{r.customerName}</span><span className="block text-xs text-grey">{formatPhone(r.customerMobile)}</span></td>
                <td className="max-w-60"><span className="line-clamp-1">{r.pickupLocation}{r.dropLocation ? ` → ${r.dropLocation}` : ""}</span></td>
                <td className="whitespace-nowrap">{formatDate(r.pickupDate)}</td>
                <td className="font-semibold whitespace-nowrap tabular-nums">{formatINR(r.total.toString())}</td>
                <td className={cn("whitespace-nowrap", expired && "text-rose-700")}>{formatDate(r.validUntil)}{expired && <span className="block text-xs">Expired</span>}</td>
                <td><StatusBadge status={r.status} kind="quotation" />{r.viewedAt && r.status === "SENT" && <span className="block text-xs text-grey">Viewed</span>}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>
      <Pagination page={page} pages={Math.ceil(total / PER_PAGE)} buildHref={(p) => href({ page: p })} />
    </>
  );
}
