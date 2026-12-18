"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  BookText, CalendarCheck, Car, CarFront, CircleHelp, Flag, Gauge, Globe, IndianRupee, Inbox, Landmark, Map, MapPin, Menu,
  MessageSquareQuote, Mountain, Plane, Plus, Search, Settings, TrainFront, User, UserRound, Wrench, X, FileText } from "lucide-react";
import { LogoMark } from "@/components/site/logo";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { title: "Operations", items: [
    { href: "/admin", label: "Dashboard", icon: Gauge },
    { href: "/admin/enquiries", label: "Enquiries", icon: Inbox, badgeKey: "newEnquiries" },
    { href: "/admin/quotations", label: "Quotations", icon: FileText, badgeKey: "quotesOpen" },
    { href: "/admin/bookings", label: "Bookings", icon: CalendarCheck, badgeKey: "tripsToday" },
    { href: "/admin/customers", label: "Customers", icon: UserRound },
  ]},
  { title: "Fleet & pricing", items: [
    { href: "/admin/manage/vehicle-categories", label: "Vehicle categories", icon: Car },
    { href: "/admin/manage/vehicles", label: "Vehicle listings", icon: CarFront },
    { href: "/admin/manage/routes", label: "Routes", icon: Map },
    { href: "/admin/manage/route-prices", label: "Route pricing", icon: IndianRupee },
  ]},
  { title: "Locations", items: [
    { href: "/admin/manage/cities", label: "Cities", icon: MapPin },
    { href: "/admin/manage/cities?f_country=NP", label: "Nepal destinations", icon: Mountain },
    { href: "/admin/manage/states", label: "States", icon: Landmark },
    { href: "/admin/manage/countries", label: "Countries", icon: Flag },
    { href: "/admin/manage/airports", label: "Airports", icon: Plane },
    { href: "/admin/manage/railway-stations", label: "Railway stations", icon: TrainFront },
  ]},
  { title: "Content", items: [
    { href: "/admin/manage/services", label: "Services", icon: Wrench },
    { href: "/admin/manage/testimonials", label: "Testimonials", icon: MessageSquareQuote },
    { href: "/admin/manage/faqs", label: "FAQs", icon: CircleHelp },
    { href: "/admin/manage/pages", label: "Pages", icon: BookText },
    { href: "/admin/manage/seo", label: "SEO overrides", icon: Search },
    { href: "/admin/settings", label: "Website settings", icon: Settings },
  ]},
] as const;

const BADGE_TITLES = { newEnquiries: "New enquiries", tripsToday: "Trips today", quotesOpen: "Quotations awaiting a reply" } as const;

export function AdminNav({ user, counts }: { user: { name: string; email: string; role: string }; counts: { newEnquiries: number; tripsToday: number; quotesOpen: number } }) {
  const pathname = usePathname();
  const sp = useSearchParams();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => {
    const [p, q] = href.split("?");
    if (q) return pathname === p && sp.toString() === q;
    if (p === "/admin") return pathname === "/admin";
    return (pathname === p || pathname.startsWith(`${p}/`)) && !(p === "/admin/manage/cities" && sp.get("f_country") === "NP");
  };

  const nav = (
    <nav aria-label="Admin" className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
      {SECTIONS.map((s) => (
        <div key={s.title}>
          <p className="mb-2 px-3 text-[11px] font-semibold tracking-[0.14em] text-white/40 uppercase">{s.title}</p>
          <ul className="space-y-0.5">
            {s.items.map((item) => {
              const Icon = item.icon;
              const badgeKey = "badgeKey" in item ? item.badgeKey : null;
              const badge = badgeKey ? counts[badgeKey] : 0;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors", isActive(item.href) ? "bg-white/10 font-semibold text-white" : "text-white/65 hover:bg-white/5 hover:text-white")}
                  >
                    <Icon className={cn("size-4", isActive(item.href) && "text-saffron")} aria-hidden />
                    <span className="flex-1">{item.label}</span>
                    {badge > 0 && <span title={badgeKey ? BADGE_TITLES[badgeKey] : undefined} className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", badgeKey === "newEnquiries" ? "bg-saffron text-forest" : "bg-white/15 text-white")}>{badge}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  const footer = (
    <div className="border-t border-white/10 p-4">
      <Link href="/admin/account" className="flex items-center gap-3 rounded-lg p-2 hover:bg-white/5">
        <span className="flex size-9 items-center justify-center rounded-full bg-forest-700 text-saffron"><User className="size-4" /></span>
        <span className="min-w-0 text-sm">
          <span className="block truncate font-semibold text-white">{user.name}</span>
          <span className="block truncate text-xs text-white/50">{user.role === "OWNER" ? "Owner" : "Staff"} · {user.email}</span>
        </span>
      </Link>
      <Link href="/" target="_blank" className="mt-2 flex items-center gap-2 px-2 text-xs text-white/50 hover:text-saffron"><Globe className="size-3.5" /> View website</Link>
    </div>
  );

  return (
    <>
      <div className="sticky top-0 z-40 flex h-14 items-center justify-between bg-forest-950 px-4 text-white lg:hidden">
        <Link href="/admin" className="flex items-center gap-2 font-heading font-semibold"><LogoMark className="size-8" /> Admin</Link>
        <span className="flex items-center gap-1">
          <Link href="/admin/search" aria-label="Search" className="rounded-lg p-2 hover:bg-white/10"><Search className="size-5" /></Link>
          <Link href="/admin/enquiries/new" aria-label="Add enquiry" className="rounded-lg p-2 hover:bg-white/10"><Plus className="size-5" /></Link>
          <button onClick={() => setOpen(true)} aria-label="Open navigation" className="rounded-lg p-2 hover:bg-white/10"><Menu className="size-5" /></button>
        </span>
      </div>
      {open && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setOpen(false)} aria-hidden />}
      <aside className={cn("fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-forest-950 transition-transform lg:translate-x-0", open ? "translate-x-0" : "-translate-x-full")}>
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link href="/admin" className="flex items-center gap-2.5 font-heading font-semibold text-white"><LogoMark className="size-8" /> LTS Admin</Link>
          <button onClick={() => setOpen(false)} aria-label="Close navigation" className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 lg:hidden"><X className="size-5" /></button>
        </div>
        {nav}
        {footer}
      </aside>
    </>
  );
}
