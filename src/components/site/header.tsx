"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { m } from "framer-motion";
import { ArrowRight, Menu, Phone } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CtaAnchor, CtaLink, ctaVariants } from "@/components/site/cta";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { Logo } from "@/components/site/logo";
import { formatPhone, telHref, whatsappHref } from "@/lib/format";
import type { ContactInfo } from "@/lib/site";
import { cn } from "@/lib/utils";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/services/local-taxi", label: "Local Taxi" },
  { href: "/services/outstation-taxi", label: "Outstation" },
  { href: "/nepal-taxi", label: "Nepal Taxi" },
  { href: "/fleet/tempo-traveller", label: "Tempo Traveller" },
  { href: "/fleet/force-urbania", label: "Force Urbania" },
  { href: "/services/bus-rental", label: "Bus Rental" },
  { href: "/fleet", label: "Fleet" },
  { href: "/contact", label: "Contact" },
];

export function Header({ contact }: { contact: ContactInfo }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const tel = telHref(contact.phone);
  const wa = whatsappHref(contact.whatsapp, `Hello ${contact.businessName}, I would like to book a taxi.`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-[background-color,box-shadow,border-color] duration-300",
        scrolled ? "border-line/80 bg-white/90 shadow-[0_6px_24px_-16px_rgb(18_59_53/0.35)] backdrop-blur-xl" : "border-transparent bg-white",
      )}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[76px]">
        <Logo name={contact.businessName} />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {NAV.map((item) => (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  className={cn(
                    "relative block rounded-full px-2.5 py-2 text-[13.5px] whitespace-nowrap 2xl:px-3 font-medium transition-colors",
                    isActive(item.href) ? "text-forest" : "text-grey hover:text-forest",
                  )}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <m.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-saffron"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {tel && (
            <CtaAnchor href={tel} variant="outline" size="sm" className="hidden md:inline-flex xl:px-2.5 2xl:px-3.5" aria-label={`Call ${formatPhone(contact.phone)}`}>
              <Phone />
              <span className="hidden 2xl:inline">{contact.phoneDisplay || formatPhone(contact.phone)}</span>
              <span className="xl:hidden">Call Now</span>
            </CtaAnchor>
          )}
          {wa && (
            <CtaAnchor href={wa} target="_blank" rel="noopener" variant="whatsapp" size="sm" className="hidden px-3 md:inline-flex xl:px-2.5 2xl:px-3.5" aria-label="Chat on WhatsApp">
              <WhatsAppIcon />
              <span className="hidden lg:inline xl:hidden 2xl:inline">WhatsApp</span>
            </CtaAnchor>
          )}
          <CtaLink href="/book" variant="gold" size="sm" className="hidden sm:inline-flex">
            Book Now
            <ArrowRight />
          </CtaLink>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className={cn(ctaVariants({ variant: "ghost", size: "icon" }), "xl:hidden")} aria-label="Open menu">
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="w-[88%] max-w-sm gap-0 border-l-0 bg-forest p-0 text-white">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="flex h-16 items-center border-b border-white/10 px-5">
                <Logo name={contact.businessName} tone="light" />
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
                <ul className="space-y-1">
                  {NAV.map((item, i) => (
                    <m.li
                      key={item.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * i, duration: 0.3 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors",
                          isActive(item.href) ? "bg-white/10 text-saffron" : "text-white/85 hover:bg-white/5 hover:text-white",
                        )}
                      >
                        {item.label}
                        <ArrowRight className="size-4 opacity-40" />
                      </Link>
                    </m.li>
                  ))}
                </ul>
              </nav>
              <div className="space-y-2.5 border-t border-white/10 p-5">
                <CtaLink href="/book" variant="gold" size="md" className="w-full" onClick={() => setOpen(false)}>
                  Book Now <ArrowRight />
                </CtaLink>
                <div className="grid grid-cols-2 gap-2.5">
                  {tel && (
                    <CtaAnchor href={tel} variant="outlineLight" size="md">
                      <Phone /> Call
                    </CtaAnchor>
                  )}
                  {wa && (
                    <CtaAnchor href={wa} target="_blank" rel="noopener" variant="whatsapp" size="md">
                      <WhatsAppIcon /> WhatsApp
                    </CtaAnchor>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
