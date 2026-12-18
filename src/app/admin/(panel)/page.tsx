import Link from "next/link";
import type { ReactNode } from "react";
import {
  AlertTriangle, ArrowDownRight, ArrowRight, ArrowUpRight, BellRing, CalendarCheck, CarFront, CheckCircle2, Circle, Clock,
  Download, Eye, FilePlus2, IndianRupee, Inbox, MessageCircle, Phone, Plus, Send, Wallet,
} from "lucide-react";
import { BarChart } from "@/components/admin/bar-chart";
import { Panel, StatusBadge } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { getDashboardData, RANGES, type RangeDays } from "@/lib/admin/dashboard";
import { ENQUIRY_STATUSES, journeyLabel } from "@/lib/constants";
import { formatDate, formatINR, formatPhone, telHref, whatsappHref } from "@/lib/format";
import { cn } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

const timeFmt = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
const longDate = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
const istDayKey = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(d);

function ago(d: Date, now: Date) {
  const m = Math.max(0, Math.round((now.getTime() - d.getTime()) / 60000));
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const days = Math.round(h / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export default async function Dashboard({ searchParams }: PageProps<"/admin">) {
  const admin = await requireAdmin();
  const sp = await searchParams;
  const range = (RANGES.find((r) => String(r) === sp.range) ?? 30) as RangeDays;
  const d = await getDashboardData(range);
  const { kpis, attention: a, funnel } = d;

  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(d.now));
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const todayKey = istDayKey(d.now);
  const tripsToday = a.agenda.filter((b) => istDayKey(b.pickupAt) === todayKey).length;
  const summary = [
    a.newCount ? plural(a.newCount, "new enquiry waiting", "new enquiries waiting") : null,
    a.followUpCount ? plural(a.followUpCount, "follow-up due", "follow-ups due") : null,
    tripsToday ? plural(tripsToday, "trip today", "trips today") : null,
  ].filter(Boolean);
  const setupLeft = d.setup.filter((s) => !s.done).length;
  const vs = `vs previous ${range} days`;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-forest-950 px-6 py-7 text-white sm:px-8">
        <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-forest-700/60 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-28 left-1/3 size-64 rounded-full bg-saffron/20 blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm text-white/60">{longDate.format(d.now)}</p>
            <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{greeting}, {admin.name.split(" ")[0]}</h1>
            <p className="mt-2 max-w-xl text-sm text-white/75">
              {summary.length ? <>You have {summary.join(", ").replace(/, ([^,]*)$/, " and $1")}.</> : "Nothing is waiting on you right now."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/enquiries/new" className="inline-flex h-10 items-center gap-2 rounded-lg bg-saffron px-4 text-sm font-semibold text-forest hover:bg-saffron-300"><Plus className="size-4" /> Add enquiry</Link>
            <Link href="/admin/quotations/new" className="inline-flex h-10 items-center gap-2 rounded-lg bg-white/10 px-4 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/15"><FilePlus2 className="size-4" /> New quotation</Link>
            <a href="/api/admin/enquiries/export" className="inline-flex h-10 items-center gap-2 rounded-lg bg-white/10 px-4 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/15"><Download className="size-4" /> Export</a>
          </div>
        </div>
      </section>

      {/* Range switcher */}
      <div className="mt-6 mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-lg font-semibold text-forest">Performance</h2>
        <nav aria-label="Date range" className="flex rounded-full bg-white p-1 ring-1 ring-line">
          {RANGES.map((r) => (
            <Link key={r} href={r === 30 ? "/admin" : `/admin?range=${r}`} aria-current={r === range ? "page" : undefined} className={cn("rounded-full px-3.5 py-1 text-sm font-semibold", r === range ? "bg-forest text-white" : "text-forest-700 hover:bg-sand")}>
              {r} days
            </Link>
          ))}
        </nav>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <Kpi icon={Inbox} tone="sky" label="Enquiries received" value={kpis.enquiries.now.toLocaleString("en-IN")} delta={<Delta now={kpis.enquiries.now} prev={kpis.enquiries.prev} />} hint={vs} href="/admin/enquiries" />
        <Kpi icon={Send} tone="amber" label="Quotations sent" value={kpis.quotes.now.toLocaleString("en-IN")} delta={<Delta now={kpis.quotes.now} prev={kpis.quotes.prev} />} hint={kpis.quotes.valueNow ? `Worth ${formatINR(kpis.quotes.valueNow)}` : vs} href="/admin/quotations" />
        <Kpi icon={CalendarCheck} tone="emerald" label="Bookings made" value={kpis.bookings.now.toLocaleString("en-IN")} delta={<Delta now={kpis.bookings.now} prev={kpis.bookings.prev} />} hint={funnel.received ? `${Math.round((funnel.confirmed / funnel.received) * 100)}% of enquiries confirmed` : vs} href="/admin/bookings?view=all" />
        <Kpi icon={IndianRupee} tone="forest" label="Value of bookings" value={formatINR(kpis.bookedValue.now) ?? "₹0"} delta={<Delta now={kpis.bookedValue.now} prev={kpis.bookedValue.prev} />} hint="Agreed fares, excluding cancelled" href="/admin/bookings?view=all" />
        <Kpi icon={Wallet} tone="emerald" label="Advance collected" value={formatINR(kpis.advance.now) ?? "₹0"} delta={<Delta now={kpis.advance.now} prev={kpis.advance.prev} />} hint="On bookings made in this period" href="/admin/bookings?view=all" />
        <Kpi icon={AlertTriangle} tone="saffron" label="Balance to collect" value={formatINR(kpis.balanceDue.now) ?? "₹0"} hint={`On ${plural(kpis.balanceDue.trips, "upcoming trip", "upcoming trips")} with an agreed fare`} href="/admin/bookings" />
      </div>

      {/* Needs attention */}
      <h2 className="mt-8 mb-3 font-heading text-lg font-semibold text-forest">Needs attention</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        <AttentionCard icon={Inbox} title="New enquiries" count={a.newCount} href="/admin/enquiries?status=NEW" empty="All new enquiries have been contacted.">
          {a.newWaiting.map((e) => (
            <PersonRow key={e.id} href={`/admin/enquiries/${e.id}`} name={e.name} mobile={e.mobile} whatsapp={e.whatsapp}
              line={`${e.pickupLocation}${e.dropLocation ? ` → ${e.dropLocation}` : ""} · ${formatDate(e.pickupDate, { year: undefined })}`}
              meta={<span className={cn(d.now.getTime() - e.createdAt.getTime() > 2 * 3600_000 && "font-semibold text-rose-700")}>{ago(e.createdAt, d.now)}</span>} />
          ))}
        </AttentionCard>
        <AttentionCard icon={BellRing} title="Follow-ups due" count={a.followUpCount} href="/admin/enquiries?due=1" empty="No follow-ups due today.">
          {a.followUps.map((e) => {
            const overdue = e.followUpAt! < new Date(`${todayKey}T00:00:00+05:30`);
            return (
              <PersonRow key={e.id} href={`/admin/enquiries/${e.id}`} name={e.name} mobile={e.mobile} whatsapp={e.whatsapp}
                line={`${e.pickupLocation}${e.dropLocation ? ` → ${e.dropLocation}` : ""}`}
                meta={<span className={cn(overdue ? "font-semibold text-rose-700" : "text-saffron-700")}>{overdue ? `Overdue · ${formatDate(e.followUpAt, { timeZone: "Asia/Kolkata", year: undefined })}` : `Today ${timeFmt.format(e.followUpAt!)}`}</span>} />
            );
          })}
        </AttentionCard>
        <AttentionCard icon={CarFront} title="Trips today & tomorrow" count={a.agenda.length} href="/admin/bookings" empty="No trips in the next two days.">
          {a.agenda.map((b) => (
            <PersonRow key={b.id} href={`/admin/bookings/${b.id}`} name={b.customer.name} mobile={b.customer.mobile}
              line={`${b.pickupLocation}${b.dropLocation ? ` → ${b.dropLocation}` : ""}`}
              meta={
                <>
                  <span className="font-semibold text-forest">{istDayKey(b.pickupAt) === todayKey ? "Today" : "Tomorrow"} {timeFmt.format(b.pickupAt)}</span>
                  {!b.driverName && <span className="ml-1.5 inline-flex items-center gap-1 font-semibold text-rose-700"><AlertTriangle className="size-3" />No driver</span>}
                </>
              } />
          ))}
        </AttentionCard>
      </div>

      {/* Charts */}
      <div className="mt-8 grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Panel title={`Enquiries per day, last ${range} days`} actions={<span className="text-xs text-grey">{kpis.enquiries.now.toLocaleString("en-IN")} total</span>}>
          <BarChart data={d.daily} unit={["enquiry", "enquiries"]} caption={`Enquiries received per day over the last ${range} days, ${kpis.enquiries.now} in total.`} />
        </Panel>
        <Panel title={`Conversion, last ${range} days`}>
          <Funnel steps={[
            { label: "Enquiries received", n: funnel.received, href: "/admin/enquiries" },
            { label: "Sent a price", n: funnel.quoted, href: "/admin/quotations" },
            { label: "Confirmed bookings", n: funnel.confirmed, href: "/admin/enquiries?status=CONFIRMED" },
            { label: "Trips completed", n: funnel.completed, href: "/admin/enquiries?status=COMPLETED" },
          ]} />
          {funnel.cancelled > 0 && <p className="mt-4 text-xs text-grey">{plural(funnel.cancelled, "enquiry was", "enquiries were")} cancelled in this period.</p>}
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Panel title="Value of bookings made, last 6 months" actions={<span className="text-xs text-grey">Agreed fares, excluding cancelled</span>}>
          <BarChart data={d.months} kind="inr" caption="Total agreed fare of bookings made in each of the last six months." />
        </Panel>
        <Panel title="Quotations awaiting a reply" actions={<Link href="/admin/quotations?status=SENT" className="text-xs font-semibold text-forest hover:underline">{a.quotesAwaitingCount} open</Link>}>
          {a.quotesAwaiting.length === 0 ? <Empty>No sent quotations are waiting for an answer.</Empty> : (
            <ul className="-my-2 divide-y divide-line">
              {a.quotesAwaiting.map((q) => {
                const days = Math.round((q.validUntil.getTime() - new Date(`${todayKey}T00:00:00Z`).getTime()) / 86_400_000);
                return (
                  <li key={q.id} className="flex items-center gap-3 py-2.5">
                    <Link href={`/admin/quotations/${q.id}`} className="min-w-0 flex-1 text-sm">
                      <p className="truncate font-semibold text-forest hover:underline">{q.customerName} <span className="font-mono text-xs font-normal text-grey">{q.number}</span></p>
                      <p className="flex items-center gap-2 text-xs text-grey">
                        <span className="font-semibold text-forest tabular-nums">{formatINR(Number(q.total))}</span>
                        <span className={cn(days <= 1 && "font-semibold text-rose-700")}>{days === 0 ? "Expires today" : `Valid ${plural(days, "more day", "more days")}`}</span>
                        <span className="inline-flex items-center gap-1">{q.viewedAt ? <><Eye className="size-3" /> Seen</> : "Not opened yet"}</span>
                      </p>
                    </Link>
                    <ContactIcons mobile={q.customerMobile} />
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>
      </div>

      {/* Breakdown */}
      <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <Panel title="Open pipeline (all time)">
          <ul className="space-y-2.5">
            {ENQUIRY_STATUSES.map((s) => {
              const n = d.byStatus[s.value] ?? 0;
              const max = Math.max(1, ...Object.values(d.byStatus));
              return (
                <li key={s.value}>
                  <Link href={`/admin/enquiries?status=${s.value}`} className="grid grid-cols-[112px_1fr_36px] items-center gap-3 text-sm hover:opacity-80">
                    <span className="font-medium text-forest">{s.label}</span>
                    <span className="h-2 overflow-hidden rounded-full bg-sand"><span className="block h-full rounded-full bg-forest-700" style={{ width: `${(n / max) * 100}%` }} /></span>
                    <span className="text-right font-semibold text-forest tabular-nums">{n}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Panel>
        <Panel title={`Where enquiries came from (${range} days)`}>
          <RankList items={d.sources} empty="No enquiries in this period." />
          {d.pages.length > 0 && (
            <>
              <p className="mt-5 mb-2 text-xs font-semibold tracking-wide text-grey uppercase">Top pages they enquired from</p>
              <RankList items={d.pages} mono />
            </>
          )}
        </Panel>
        <Panel title={`Journey types (${range} days)`}>
          <RankList items={d.journeys} empty="No enquiries in this period." />
        </Panel>
        <Panel title={`Top routes (${range} days)`}>
          <RankList items={d.routes} empty="No enquiries matched a listed route yet." />
        </Panel>
        <Panel title={`Vehicles requested (${range} days)`}>
          <RankList items={d.vehicles} empty="No vehicle preferences yet." />
        </Panel>
        <SetupPanel items={d.setup} left={setupLeft} />
      </div>

      {/* Latest */}
      <div className="mt-5">
        <Panel title="Latest enquiries" actions={<Link href="/admin/enquiries" className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:underline">All enquiries <ArrowRight className="size-3.5" /></Link>}>
          {d.recent.length === 0 ? <Empty>No enquiries yet. They appear here as soon as a customer submits the booking form, or you add one.</Empty> : (
            <ul className="-my-2 divide-y divide-line">
              {d.recent.map((e) => (
                <li key={e.id}>
                  <Link href={`/admin/enquiries/${e.id}`} className="flex items-center gap-3 rounded-lg py-2.5 text-sm hover:bg-sand/60">
                    <span className="hidden w-28 shrink-0 font-mono text-xs text-grey sm:block">{e.reference}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-forest">{e.name} <span className="font-normal text-grey">· {formatPhone(e.mobile)}</span></p>
                      <p className="truncate text-xs text-grey">{journeyLabel(e.journeyType)} · {e.pickupLocation}{e.dropLocation ? ` → ${e.dropLocation}` : ""}</p>
                    </div>
                    <span className="hidden text-xs text-grey md:block">{ago(e.createdAt, d.now)}</span>
                    <StatusBadge status={e.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}

/* ───────────── pieces ───────────── */

const TONES = {
  sky: "bg-sky-50 text-sky-700",
  amber: "bg-amber-50 text-amber-700",
  emerald: "bg-emerald-50 text-emerald-700",
  forest: "bg-forest/10 text-forest-700",
  saffron: "bg-saffron-100 text-saffron-700",
} as const;

function Kpi({ icon: Icon, tone, label, value, delta, hint, href }: { icon: typeof Inbox; tone: keyof typeof TONES; label: string; value: string; delta?: ReactNode; hint: string; href: string }) {
  return (
    <Link href={href} className="group flex items-start gap-4 rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-forest/25 hover:shadow-[0_8px_24px_-12px_rgba(18,59,53,0.25)]">
      <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl", TONES[tone])}><Icon className="size-5" aria-hidden /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold tracking-wide text-grey uppercase">{label}</span>
        <span className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-heading text-[26px] leading-tight font-semibold text-forest tabular-nums">{value}</span>
          {delta}
        </span>
        <span className="mt-1 block truncate text-xs text-grey">{hint}</span>
      </span>
    </Link>
  );
}

function Delta({ now, prev }: { now: number; prev: number }) {
  if (now === 0 && prev === 0) return null;
  if (prev === 0) return <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">New</span>;
  const pct = Math.round(((now - prev) / prev) * 100);
  if (pct === 0) return <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">No change</span>;
  const up = pct > 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={cn("inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums", up ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700")}>
      <Icon className="size-3.5" aria-hidden /><span className="sr-only">{up ? "Up" : "Down"} </span>{Math.abs(pct)}%
    </span>
  );
}

function AttentionCard({ icon: Icon, title, count, href, empty, children }: { icon: typeof Inbox; title: string; count: number; href: string; empty: string; children: ReactNode }) {
  return (
    <section className="flex flex-col rounded-2xl border border-line bg-white">
      <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
        <span className={cn("flex size-8 items-center justify-center rounded-lg", count ? "bg-saffron-100 text-saffron-700" : "bg-emerald-50 text-emerald-700")}>
          {count ? <Icon className="size-4" aria-hidden /> : <CheckCircle2 className="size-4" aria-hidden />}
        </span>
        <h3 className="flex-1 font-heading text-[15px] font-semibold text-forest">{title}</h3>
        <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums", count ? "bg-forest text-white" : "bg-sand text-grey")}>{count}</span>
      </div>
      <div className="flex-1 px-5 py-2">
        {count === 0 ? <Empty>{empty}</Empty> : <ul className="divide-y divide-line">{children}</ul>}
      </div>
      {count > 0 && <Link href={href} className="flex items-center justify-center gap-1 border-t border-line py-2.5 text-xs font-semibold text-forest hover:bg-sand/60">View all <ArrowRight className="size-3.5" /></Link>}
    </section>
  );
}

function PersonRow({ href, name, mobile, whatsapp, line, meta }: { href: string; name: string; mobile: string; whatsapp?: string | null; line: string; meta: ReactNode }) {
  return (
    <li className="flex items-center gap-3 py-2.5">
      <Link href={href} className="min-w-0 flex-1 text-sm">
        <p className="truncate font-semibold text-forest hover:underline">{name}</p>
        <p className="truncate text-xs text-grey">{line}</p>
        <p className="mt-0.5 text-xs">{meta}</p>
      </Link>
      <ContactIcons mobile={mobile} whatsapp={whatsapp} />
    </li>
  );
}

function ContactIcons({ mobile, whatsapp }: { mobile: string; whatsapp?: string | null }) {
  const tel = telHref(mobile);
  const wa = whatsappHref(whatsapp || mobile);
  return (
    <span className="flex shrink-0 gap-1">
      {tel && <a href={tel} aria-label={`Call ${formatPhone(mobile)}`} title={`Call ${formatPhone(mobile)}`} className="flex size-8 items-center justify-center rounded-lg text-forest-700 ring-1 ring-line hover:bg-sand"><Phone className="size-3.5" /></a>}
      {wa && <a href={wa} target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp" className="flex size-8 items-center justify-center rounded-lg text-emerald-700 ring-1 ring-line hover:bg-emerald-50"><MessageCircle className="size-3.5" /></a>}
    </span>
  );
}

function Funnel({ steps }: { steps: { label: string; n: number; href: string }[] }) {
  const top = steps[0]?.n ?? 0;
  if (!top) return <Empty>No enquiries in this period yet.</Empty>;
  return (
    <ol className="space-y-3">
      {steps.map((s, i) => {
        const pct = Math.round((s.n / top) * 100);
        return (
          <li key={s.label}>
            <Link href={s.href} className="block hover:opacity-85">
              <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-forest">{s.label}</span>
                <span className="text-grey tabular-nums"><span className="font-semibold text-forest">{s.n.toLocaleString("en-IN")}</span>{i > 0 && ` · ${pct}%`}</span>
              </div>
              <span className="block h-7 overflow-hidden rounded-lg bg-sand">
                <span className="block h-full rounded-lg bg-forest-700" style={{ width: `${Math.max(pct, s.n ? 2 : 0)}%`, opacity: 1 - i * 0.18 }} />
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

function RankList({ items, empty = "No data yet.", mono }: { items: { label: string; n: number }[]; empty?: string; mono?: boolean }) {
  if (!items.length) return <Empty>{empty}</Empty>;
  const max = Math.max(...items.map((i) => i.n));
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i.label} className="text-sm">
          <div className="flex justify-between gap-2"><span className={cn("truncate text-forest", mono && "font-mono text-xs")}>{i.label}</span><span className="font-semibold text-forest tabular-nums">{i.n}</span></div>
          <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-sand"><span className="block h-full rounded-full bg-forest-700" style={{ width: `${(i.n / max) * 100}%` }} /></span>
        </li>
      ))}
    </ul>
  );
}

function SetupPanel({ items, left }: { items: { done: boolean; label: string; hint: string; href: string }[]; left: number }) {
  const done = items.length - left;
  return (
    <Panel title="Business setup" actions={<span className="text-xs font-semibold text-grey">{done} of {items.length} done</span>}>
      <span className="mb-4 block h-1.5 overflow-hidden rounded-full bg-sand"><span className="block h-full rounded-full bg-emerald-600" style={{ width: `${(done / items.length) * 100}%` }} /></span>
      <ul className="space-y-2.5">
        {items.map((s) => (
          <li key={s.label}>
            <Link href={s.href} className="flex gap-2.5 text-sm hover:opacity-80">
              {s.done ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-label="Done" /> : <Circle className="mt-0.5 size-4 shrink-0 text-saffron-700" aria-label="To do" />}
              <span className="min-w-0">
                <span className={cn("block font-medium", s.done ? "text-grey line-through decoration-grey/40" : "text-forest")}>{s.label}</span>
                {!s.done && <span className="block text-xs text-grey">{s.hint}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="flex items-center justify-center gap-2 py-6 text-center text-sm text-grey"><Clock className="size-4 shrink-0 opacity-50" aria-hidden />{children}</p>;
}

