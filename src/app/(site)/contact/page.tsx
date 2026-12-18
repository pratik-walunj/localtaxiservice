import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/site/blocks";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { getVehicleCategories } from "@/lib/data";
import { formatPhone, telHref, whatsappHref } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import { getSettings } from "@/lib/site";

import { STOCK } from "@/lib/stock-images";
export const revalidate = 300;

export async function generateMetadata() {
  return buildMetadata({ title: "Contact Us — Call, WhatsApp or Send an Enquiry", description: "Contact Local Taxi Service for taxi, Tempo Traveller, bus and India–Nepal travel bookings by phone, WhatsApp or online enquiry.", path: "/contact" });
}

export default async function ContactPage() {
  const [s, vehicles] = await Promise.all([getSettings(), getVehicleCategories()]);
  const tel = telHref(s.phone);
  const wa = whatsappHref(s.whatsapp, "Hello, I have a question about booking.");
  const address = [s.addressLine, s.city, s.state, s.postalCode].filter(Boolean).join(", ");
  const channels = [
    tel && { icon: Phone, label: "Call us", value: s.phoneDisplay || formatPhone(s.phone), href: tel },
    wa && { icon: WhatsAppIcon, label: "WhatsApp", value: formatPhone(s.whatsapp), href: wa, external: true },
    s.email && { icon: Mail, label: "Email", value: s.email, href: `mailto:${s.email}` },
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; label: string; value: string; href: string; external?: boolean }[];

  return (
    <>
      <PageHero
        image={STOCK.driver} crumbs={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} eyebrow="Contact" title="Talk to our booking team" description="Call or WhatsApp for quick answers, or send an enquiry and we will get back to you with a quotation." />
      <section className="section-y bg-sand">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-4">
            {channels.map((c) => (
              <a key={c.label} href={c.href} target={c.external ? "_blank" : undefined} rel={c.external ? "noopener" : undefined} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-saffron">
                <span className="flex size-12 items-center justify-center rounded-xl bg-forest text-saffron"><c.icon className="size-5" /></span>
                <span>
                  <span className="block text-xs font-semibold tracking-wide text-grey uppercase">{c.label}</span>
                  <span className="font-heading text-lg font-semibold text-forest">{c.value}</span>
                </span>
              </a>
            ))}
            {address && (
              <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-forest text-saffron"><MapPin className="size-5" /></span>
                <span><span className="block text-xs font-semibold tracking-wide text-grey uppercase">Office</span><span className="text-forest">{address}</span></span>
              </div>
            )}
            {s.openingHours && (
              <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-forest text-saffron"><Clock className="size-5" /></span>
                <span><span className="block text-xs font-semibold tracking-wide text-grey uppercase">Hours</span><span className="text-forest">{s.openingHours}</span></span>
              </div>
            )}
            {channels.length === 0 && !address && (
              <p className="rounded-2xl border border-dashed border-line bg-white p-5 text-sm text-grey">Send us an enquiry using the form and our team will contact you.</p>
            )}
          </div>
          <EnquiryForm
            compact
            vehicles={vehicles.map((x) => ({ slug: x.slug, name: x.name, group: x.group, bodyStyle: x.bodyStyle, seatsMin: x.seatsMin, seatsMax: x.seatsMax, luggageBags: x.luggageBags, imageUrl: x.imageUrl, imageAlt: x.imageAlt }))}
            whatsapp={s.whatsapp}
            phone={s.phone}
          />
        </div>
      </section>
    </>
  );
}
