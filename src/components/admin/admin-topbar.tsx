"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BellRing, ChevronDown, ExternalLink, FilePlus2, Inbox, Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";

/** Desktop top bar: global search (press / to focus), quick-add menu, reminders and a link to the site. */
export function AdminTopbar({ followUpsDue }: { followUpsDue: number }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !t.isContentEditable) {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  return (
    <div className="sticky top-0 z-30 hidden border-b border-line bg-sand/85 backdrop-blur lg:block">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-8">
        <form
          role="search"
          className="relative max-w-md flex-1"
          onSubmit={(e) => {
            e.preventDefault();
            const q = searchRef.current?.value.trim();
            if (q) router.push(`/admin/search?q=${encodeURIComponent(q)}`);
          }}
        >
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-grey" aria-hidden />
          <input
            ref={searchRef}
            name="q"
            aria-label="Search enquiries, quotations, bookings and customers"
            placeholder="Search name, mobile, reference…"
            className="h-10 w-full rounded-xl border border-line bg-white pr-10 pl-9 text-sm text-forest outline-none focus:border-saffron focus:ring-3 focus:ring-saffron/25"
          />
          <kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded border border-line px-1.5 text-[11px] text-grey">/</kbd>
        </form>

        <div className="ml-auto flex items-center gap-2">
          <Link href="/admin/enquiries?due=1" className={cn("relative flex size-10 items-center justify-center rounded-xl ring-1 ring-line hover:bg-white", followUpsDue ? "bg-white text-saffron-700" : "text-grey")} aria-label={`${followUpsDue} follow-ups due`} title="Follow-ups due">
            <BellRing className="size-4" />
            {followUpsDue > 0 && <span className="absolute -top-1.5 -right-1.5 min-w-5 rounded-full bg-saffron px-1 text-center text-[11px] leading-5 font-bold text-forest">{followUpsDue}</span>}
          </Link>
          <Link href="/" target="_blank" className="flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-forest-700 ring-1 ring-line hover:bg-white">
            <ExternalLink className="size-4" /> Website
          </Link>
          <div ref={menuRef} className="relative">
            <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="menu" className="flex h-10 items-center gap-1.5 rounded-xl bg-forest px-4 text-sm font-semibold text-white hover:bg-forest-700">
              <Plus className="size-4" /> New <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
            </button>
            {open && (
              <div role="menu" className="absolute right-0 mt-2 w-64 overflow-hidden rounded-xl border border-line bg-white p-1.5 shadow-xl">
                <MenuLink onSelect={() => setOpen(false)} href="/admin/enquiries/new" icon={Inbox} title="Enquiry" sub="From a call, WhatsApp or walk-in" />
                <MenuLink onSelect={() => setOpen(false)} href="/admin/quotations/new" icon={FilePlus2} title="Quotation" sub="Priced offer with PDF and link" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuLink({ href, icon: Icon, title, sub, onSelect }: { href: string; icon: typeof Inbox; title: string; sub: string; onSelect: () => void }) {
  return (
    <Link role="menuitem" href={href} onClick={onSelect} className="flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-sand">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-saffron-100 text-saffron-700"><Icon className="size-4" /></span>
      <span className="text-sm"><span className="block font-semibold text-forest">{title}</span><span className="block text-xs text-grey">{sub}</span></span>
    </Link>
  );
}
