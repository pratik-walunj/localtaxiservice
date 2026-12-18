import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand, PageHero, ServiceIcon } from "@/components/site/blocks";
import { Stagger, StaggerItem } from "@/components/site/motion";
import { getServices } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { getSettings } from "@/lib/site";

import { STOCK } from "@/lib/stock-images";
export const revalidate = 300;

export async function generateMetadata() {
  return buildMetadata({
    title: "Taxi & Transport Services — Local, Outstation, Nepal, Weddings & Groups",
    description: "Local taxis, outstation and one-way cabs, airport and railway transfers, India–Nepal taxis, corporate, wedding and group transport, and bus rental.",
    path: "/services",
  });
}

export default async function ServicesPage() {
  const [services, s] = await Promise.all([getServices(), getSettings()]);
  return (
    <>
      <PageHero
        image={STOCK.roadTrip}
        crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]}
        eyebrow="What we do"
        title="Transport services, planned properly"
        description="Whatever the journey — a station pickup, a Himalayan pilgrimage or a 300-guest wedding — one team arranges the vehicles, drivers and timing."
      />
      <section className="section-y bg-sand">
        <Stagger className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc) => (
            <StaggerItem key={svc.slug}>
              <Link href={`/services/${svc.slug}`} className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-saffron/60 hover:shadow-[var(--shadow-lift)]">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-forest text-saffron transition-colors group-hover:bg-saffron group-hover:text-forest">
                  <ServiceIcon name={svc.icon} className="size-6" />
                </span>
                <h2 className="mt-5 font-heading text-xl font-semibold text-forest">{svc.title}</h2>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-grey">{svc.shortDescription}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                  Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
      <CtaBand phone={s.phone} whatsapp={s.whatsapp} />
    </>
  );
}
