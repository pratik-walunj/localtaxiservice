import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, CircleCheck, Copy, MapPin, Phone } from "lucide-react";
import { CtaAnchor, CtaLink } from "@/components/site/cta";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { FadeIn } from "@/components/site/motion";
import { prisma } from "@/lib/db";
import { journeyLabel } from "@/lib/constants";
import { formatDate, formatTime12, telHref, whatsappHref } from "@/lib/format";
import { getSettings } from "@/lib/site";

export const metadata: Metadata = { title: "Enquiry received", robots: { index: false, follow: false } };

const STATUS_COPY: Record<string, string> = {
  NEW: "Received — our team will contact you shortly.",
  CONTACTED: "Our team has been in touch.",
  QUOTATION_SENT: "Quotation sent — please check WhatsApp or your messages.",
  FOLLOW_UP: "Awaiting your confirmation.",
  CONFIRMED: "Confirmed.",
  COMPLETED: "Trip completed. Thank you for travelling with us!",
  CANCELLED: "Cancelled.",
};

export default async function EnquiryPage({ params }: PageProps<"/enquiry/[reference]">) {
  const { reference } = await params;
  if (!/^LTS-\d{6}-[A-Z0-9]{5}$/.test(reference)) notFound();
  // Only non-personal trip details are shown on this page.
  const [e, s] = await Promise.all([
    prisma.enquiry.findUnique({
      where: { reference },
      select: { reference: true, pickupLocation: true, dropLocation: true, journeyType: true, pickupDate: true, pickupTime: true, returnDate: true, passengers: true, status: true, vehiclePreference: true, createdAt: true },
    }),
    getSettings(),
  ]);
  if (!e) notFound();
  const wa = whatsappHref(
    s.whatsapp,
    `Hello, my enquiry ID is ${e.reference}.\n${e.pickupLocation}${e.dropLocation ? ` → ${e.dropLocation}` : ""}\n${formatDate(e.pickupDate)}${e.pickupTime ? ` ${e.pickupTime}` : ""}\nPassengers: ${e.passengers}`,
  );
  const tel = telHref(s.phone);

  return (
    <section className="bg-sand py-14 sm:py-20">
      <div className="container-x max-w-3xl">
        <FadeIn className="overflow-hidden rounded-3xl bg-white shadow-[var(--shadow-lift)]">
          <div className="bg-topo bg-forest px-6 py-10 text-center text-white sm:px-10">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-saffron text-forest">
              <CircleCheck className="size-8" aria-hidden />
            </span>
            <h1 className="mt-5 text-3xl font-semibold sm:text-4xl">Thank you — we have your enquiry</h1>
            <p className="mx-auto mt-3 max-w-lg text-white/70">{STATUS_COPY[e.status]}</p>
            <div className="mx-auto mt-6 inline-flex items-center gap-3 rounded-2xl border border-saffron/40 bg-white/5 px-5 py-3">
              <span className="text-xs tracking-widest text-white/60 uppercase">Enquiry ID</span>
              <span className="font-mono text-lg font-bold tracking-wider text-saffron select-all">{e.reference}</span>
              <Copy className="size-4 text-white/40" aria-hidden />
            </div>
          </div>
          <div className="p-6 sm:p-10">
            <dl className="grid gap-5 sm:grid-cols-2">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 size-5 text-saffron-700" aria-hidden />
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-grey uppercase">Route</dt>
                  <dd className="font-semibold text-forest">{e.pickupLocation}{e.dropLocation ? ` → ${e.dropLocation}` : ""}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <CalendarDays className="mt-0.5 size-5 text-saffron-700" aria-hidden />
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-grey uppercase">When</dt>
                  <dd className="font-semibold text-forest">
                    {formatDate(e.pickupDate)}{e.pickupTime ? `, ${formatTime12(e.pickupTime)}` : ""}
                    {e.returnDate ? ` — return ${formatDate(e.returnDate)}` : ""}
                  </dd>
                </div>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-grey uppercase">Journey</dt>
                <dd className="font-semibold text-forest">{journeyLabel(e.journeyType)} · {e.passengers} passenger{e.passengers > 1 ? "s" : ""}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-grey uppercase">Vehicle preference</dt>
                <dd className="font-semibold text-forest">{e.vehiclePreference ?? "Any suitable vehicle"}</dd>
              </div>
            </dl>
            <div className="mt-8 rounded-2xl bg-sand p-5 text-sm text-forest-700">
              <p className="font-semibold text-forest">What happens next?</p>
              <p className="mt-1">
                We will check vehicle availability for your date and share an itemised quotation. Your booking is confirmed only after you accept the quotation and we confirm the vehicle. Keep your enquiry ID handy when you contact us.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {wa && (
                <CtaAnchor href={wa} target="_blank" rel="noopener" variant="whatsapp" size="lg">
                  <WhatsAppIcon /> Send on WhatsApp
                </CtaAnchor>
              )}
              {tel && (
                <CtaAnchor href={tel} variant="outline" size="lg">
                  <Phone /> Call us
                </CtaAnchor>
              )}
              <CtaLink href="/" variant="ghost" size="lg">
                Back to home <ArrowRight />
              </CtaLink>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
