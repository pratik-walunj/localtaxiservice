"use client";

import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { telHref, whatsappHref } from "@/lib/format";
import type { ContactInfo } from "@/lib/site";

/** Sticky bottom bar on phones: Call · WhatsApp · Book. */
export function MobileCtaBar({ contact }: { contact: ContactInfo }) {
  const tel = telHref(contact.phone);
  const wa = whatsappHref(contact.whatsapp, `Hello ${contact.businessName}, I would like to book a taxi.`);
  const cols = 1 + (tel ? 1 : 0) + (wa ? 1 : 0);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-forest/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg md:hidden">
      <div className="grid h-16 gap-2 px-3 py-2.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {tel && (
          <a href={tel} className="flex items-center justify-center gap-2 rounded-full border border-white/20 text-sm font-semibold text-white active:bg-white/10">
            <Phone className="size-4" /> Call
          </a>
        )}
        {wa && (
          <a href={wa} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-full bg-[#1f9d55] text-sm font-semibold text-white active:bg-[#178a49]">
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
        )}
        <Link href="/book" className="flex items-center justify-center gap-2 rounded-full bg-saffron text-sm font-bold text-forest active:bg-saffron-300">
          <CalendarCheck className="size-4" /> Book Now
        </Link>
      </div>
    </div>
  );
}
