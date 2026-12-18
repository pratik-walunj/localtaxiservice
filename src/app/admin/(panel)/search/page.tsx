import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, CalendarCheck, FileText, Inbox, Search, UserRound } from "lucide-react";
import { btn, input, PageHeader, StatusBadge } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { bookingWhere } from "@/lib/admin/booking-query";
import { enquiryWhere } from "@/lib/admin/enquiry-query";
import { formatDate, formatDateTime, formatINR, formatPhone } from "@/lib/format";

export const metadata = { title: "Search" };
const TAKE = 6;

export default async function SearchPage({ searchParams }: PageProps<"/admin/search">) {
  await requireAdmin();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  const digits = q.replace(/\D/g, "");
  const enc = encodeURIComponent(q);

  const quoteWhere = {
    OR: [
      { number: { contains: q, mode: "insensitive" as const } },
      { customerName: { contains: q, mode: "insensitive" as const } },
      { pickupLocation: { contains: q, mode: "insensitive" as const } },
      { dropLocation: { contains: q, mode: "insensitive" as const } },
      ...(digits.length >= 4 ? [{ customerMobile: { contains: digits } }] : []),
    ],
  };
  const customerWhere = {
    OR: [
      { name: { contains: q, mode: "insensitive" as const } },
      { email: { contains: q, mode: "insensitive" as const } },
      ...(digits.length >= 4 ? [{ mobile: { contains: digits } }] : []),
    ],
  };
  const bWhere = bookingWhere({ q, view: "all" });
  const eWhere = enquiryWhere({ q });

  const res = q.length >= 2
    ? await Promise.all([
        prisma.enquiry.findMany({ where: eWhere, orderBy: { createdAt: "desc" }, take: TAKE, select: { id: true, reference: true, name: true, mobile: true, pickupLocation: true, dropLocation: true, status: true, createdAt: true } }),
        prisma.enquiry.count({ where: eWhere }),
        prisma.quotation.findMany({ where: quoteWhere, orderBy: { createdAt: "desc" }, take: TAKE, select: { id: true, number: true, customerName: true, total: true, status: true, pickupLocation: true, dropLocation: true } }),
        prisma.quotation.count({ where: quoteWhere }),
        prisma.booking.findMany({ where: bWhere, orderBy: { pickupAt: "desc" }, take: TAKE, include: { customer: { select: { name: true } } } }),
        prisma.booking.count({ where: bWhere }),
        prisma.customer.findMany({ where: customerWhere, orderBy: { updatedAt: "desc" }, take: TAKE, include: { _count: { select: { enquiries: true, bookings: true } } } }),
        prisma.customer.count({ where: customerWhere }),
      ])
    : null;

  return (
    <>
      <PageHeader title="Search" description="Find any enquiry, quotation, booking or customer by name, mobile number, reference or place." />
      <form className="mb-6 flex gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-grey" />
          <input name="q" defaultValue={q} autoFocus placeholder="e.g. 98765, Rahul, LTS-2612, QT-2612-0002, Pokhara" className={`${input} h-11 pl-9`} />
        </div>
        <button className={btn.primary}>Search</button>
      </form>

      {!res ? (
        <p className="rounded-2xl border border-dashed border-line bg-white py-14 text-center text-sm text-grey">Type at least two characters.</p>
      ) : res[1] + res[3] + res[5] + res[7] === 0 ? (
        <p className="rounded-2xl border border-dashed border-line bg-white py-14 text-center text-sm text-grey">Nothing matches “{q}”.</p>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          <Group icon={Inbox} title="Enquiries" total={res[1]} more={`/admin/enquiries?q=${enc}`}>
            {res[0].map((e) => (
              <Row key={e.id} href={`/admin/enquiries/${e.id}`} title={<>{e.name} <span className="font-mono text-xs font-normal text-grey">{e.reference}</span></>} sub={`${formatPhone(e.mobile)} · ${e.pickupLocation}${e.dropLocation ? ` → ${e.dropLocation}` : ""} · ${formatDateTime(e.createdAt)}`} badge={<StatusBadge status={e.status} />} />
            ))}
          </Group>
          <Group icon={FileText} title="Quotations" total={res[3]} more={`/admin/quotations?q=${enc}`}>
            {res[2].map((x) => (
              <Row key={x.id} href={`/admin/quotations/${x.id}`} title={<>{x.customerName} <span className="font-mono text-xs font-normal text-grey">{x.number}</span></>} sub={`${formatINR(Number(x.total))} · ${x.pickupLocation}${x.dropLocation ? ` → ${x.dropLocation}` : ""}`} badge={<StatusBadge status={x.status} kind="quotation" />} />
            ))}
          </Group>
          <Group icon={CalendarCheck} title="Bookings" total={res[5]} more={`/admin/bookings?view=all&q=${enc}`}>
            {res[4].map((b) => (
              <Row key={b.id} href={`/admin/bookings/${b.id}`} title={<>{b.customer.name} <span className="font-mono text-xs font-normal text-grey">{b.reference}</span></>} sub={`${formatDateTime(b.pickupAt)} · ${b.pickupLocation}${b.dropLocation ? ` → ${b.dropLocation}` : ""}`} badge={<StatusBadge status={b.status} kind="booking" />} />
            ))}
          </Group>
          <Group icon={UserRound} title="Customers" total={res[7]} more={`/admin/customers?q=${enc}`}>
            {res[6].map((c) => (
              <Row key={c.id} href={`/admin/customers/${c.id}`} title={c.name} sub={`${formatPhone(c.mobile)}${c.email ? ` · ${c.email}` : ""} · ${c._count.enquiries} enquiries, ${c._count.bookings} bookings · since ${formatDate(c.createdAt)}`} />
            ))}
          </Group>
        </div>
      )}
    </>
  );
}

function Group({ icon: Icon, title, total, more, children }: { icon: typeof Inbox; title: string; total: number; more: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white">
      <div className="flex items-center gap-2.5 border-b border-line px-5 py-3.5">
        <Icon className="size-4 text-forest-700" aria-hidden />
        <h2 className="flex-1 font-heading text-[15px] font-semibold text-forest">{title}</h2>
        <span className="text-xs font-semibold text-grey">{total}</span>
      </div>
      {total === 0 ? <p className="px-5 py-6 text-center text-sm text-grey">No matches.</p> : (
        <>
          <ul className="divide-y divide-line px-2 py-1">{children}</ul>
          {total > TAKE && <Link href={more} className="flex items-center justify-center gap-1 border-t border-line py-2.5 text-xs font-semibold text-forest hover:bg-sand/60">See all {total} <ArrowRight className="size-3.5" /></Link>}
        </>
      )}
    </section>
  );
}

function Row({ href, title, sub, badge }: { href: string; title: ReactNode; sub: string; badge?: ReactNode }) {
  return (
    <li>
      <Link href={href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-sand/60">
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-forest">{title}</span>
          <span className="block truncate text-xs text-grey">{sub}</span>
        </span>
        {badge}
      </Link>
    </li>
  );
}
