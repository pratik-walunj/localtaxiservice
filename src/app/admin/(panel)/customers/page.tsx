import Link from "next/link";
import { Search } from "lucide-react";
import { btn, input, PageHeader, Pagination, Table } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatDateTime, formatPhone } from "@/lib/format";

export const metadata = { title: "Customers" };
const PER_PAGE = 30;

export default async function CustomersPage({ searchParams }: PageProps<"/admin/customers">) {
  await requireAdmin();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const page = Math.max(1, Number(sp.page) || 1);
  const digits = q.replace(/\D/g, "");
  const where = q ? { OR: [{ name: { contains: q, mode: "insensitive" as const } }, { email: { contains: q, mode: "insensitive" as const } }, ...(digits.length >= 4 ? [{ mobile: { contains: digits } }] : [])] } : {};
  const [rows, total] = await Promise.all([
    prisma.customer.findMany({ where, orderBy: { updatedAt: "desc" }, skip: (page - 1) * PER_PAGE, take: PER_PAGE, include: { _count: { select: { enquiries: true, bookings: true } } } }),
    prisma.customer.count({ where }),
  ]);
  return (
    <>
      <PageHeader title="Customers" description="Customers are created automatically from enquiries and matched by mobile number." />
      <form className="mb-4 flex gap-2">
        <div className="relative flex-1"><Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-grey" /><input name="q" defaultValue={q} placeholder="Search name, mobile or email…" className={`${input} pl-9`} /></div>
        <button className={btn.outline}>Search</button>
      </form>
      <Table>
        <thead><tr><th>Name</th><th>Mobile</th><th>Email</th><th>Enquiries</th><th>Bookings</th><th>Last activity</th></tr></thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={6} className="py-12 text-center text-grey">No customers yet.</td></tr>}
          {rows.map((c) => (
            <tr key={c.id}>
              <td><Link href={`/admin/customers/${c.id}`} className="font-semibold text-forest hover:underline">{c.name}</Link></td>
              <td>{formatPhone(c.mobile)}</td>
              <td className="text-grey">{c.email ?? "—"}</td>
              <td>{c._count.enquiries}</td>
              <td>{c._count.bookings}</td>
              <td className="text-grey">{formatDateTime(c.updatedAt)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Pagination page={page} pages={Math.ceil(total / PER_PAGE)} buildHref={(p) => `?q=${encodeURIComponent(q)}&page=${p}`} />
    </>
  );
}
