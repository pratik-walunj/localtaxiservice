import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { BOOKING_STATUSES, ENQUIRY_STATUSES, QUOTATION_STATUSES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function PageHeader({ title, description, actions, back }: { title: string; description?: ReactNode; actions?: ReactNode; back?: { href: string; label: string } }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {back && <Link href={back.href} className="mb-2 inline-flex items-center gap-1 text-sm text-grey hover:text-forest"><ChevronLeft className="size-4" />{back.label}</Link>}
        <h1 className="text-2xl font-semibold text-forest sm:text-[28px]">{title}</h1>
        {description && <p className="mt-1 max-w-3xl text-sm text-grey">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ title, children, className, actions }: { title?: string; children: ReactNode; className?: string; actions?: ReactNode }) {
  return (
    <section className={cn("min-w-0 rounded-2xl border border-line bg-white", className)}>
      {title && (
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-line px-5 py-3.5">
          <h2 className="font-heading text-[15px] font-semibold text-forest">{title}</h2>
          {actions}
        </div>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function StatusBadge({ status, kind = "enquiry" }: { status: string; kind?: "enquiry" | "booking" | "quotation" }) {
  const list: readonly { value: string; label: string; tone: string }[] = kind === "enquiry" ? ENQUIRY_STATUSES : kind === "booking" ? BOOKING_STATUSES : QUOTATION_STATUSES;
  const s = list.find((x) => x.value === status);
  return <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ring-1 ring-inset", s?.tone ?? "bg-slate-100 text-slate-700 ring-slate-200")}>{s?.label ?? status}</span>;
}

export function BoolDot({ value }: { value: boolean }) {
  return <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium", value ? "text-emerald-700" : "text-grey")}><span className={cn("size-2 rounded-full", value ? "bg-emerald-500" : "bg-slate-300")} />{value ? "Yes" : "No"}</span>;
}

export const btn = {
  primary: "inline-flex h-10 items-center gap-2 rounded-lg bg-forest px-4 text-sm font-semibold text-white hover:bg-forest-700 disabled:opacity-60",
  gold: "inline-flex h-10 items-center gap-2 rounded-lg bg-saffron px-4 text-sm font-semibold text-forest hover:bg-saffron-300 disabled:opacity-60",
  outline: "inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-semibold text-forest hover:bg-sand disabled:opacity-60",
  danger: "inline-flex h-10 items-center gap-2 rounded-lg border border-rose-200 bg-white px-4 text-sm font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-60",
};

export const input = "h-10 w-full rounded-lg border border-input bg-white px-3 text-sm text-forest outline-none focus:border-saffron focus:ring-3 focus:ring-saffron/25 aria-invalid:border-rose-400";
export const label = "mb-1 block text-xs font-semibold text-forest-700";

export function Pagination({ page, pages, buildHref }: { page: number; pages: number; buildHref: (p: number) => string }) {
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center justify-between text-sm">
      <span className="text-grey">Page {page} of {pages}</span>
      <div className="flex gap-2">
        {page > 1 ? <Link className={btn.outline} href={buildHref(page - 1)}><ChevronLeft className="size-4" />Previous</Link> : null}
        {page < pages ? <Link className={btn.outline} href={buildHref(page + 1)}>Next<ChevronRight className="size-4" /></Link> : null}
      </div>
    </nav>
  );
}

export function Table({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full min-w-[720px] text-left text-sm [&_td]:px-4 [&_td]:py-3 [&_th]:px-4 [&_th]:py-3 [&_th]:text-xs [&_th]:font-semibold [&_th]:tracking-wide [&_th]:text-grey [&_th]:uppercase [&_thead]:border-b [&_thead]:border-line [&_thead]:bg-sand/60 [&_tbody_tr]:border-b [&_tbody_tr]:border-line/70 [&_tbody_tr:last-child]:border-0 [&_tbody_tr:hover]:bg-sand/50">
        {children}
      </table>
    </div>
  );
}

export function Notice({ children, tone = "success" }: { children: ReactNode; tone?: "success" | "error" | "info" }) {
  return <p role="status" className={cn("mb-4 rounded-xl px-4 py-3 text-sm font-medium", tone === "success" && "bg-emerald-50 text-emerald-800", tone === "error" && "bg-rose-50 text-rose-700", tone === "info" && "bg-sky-50 text-sky-800")}>{children}</p>;
}
