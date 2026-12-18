import Link from "next/link";
import { FileCheck2, Info, MapPinned, Mountain, ShieldCheck } from "lucide-react";
import { BookingWidget } from "@/components/site/booking-widget";
import { CtaBand, FaqList, JsonLd, PageHero, SectionHeading } from "@/components/site/blocks";
import { DestinationCard, RouteCard, VehicleCard } from "@/components/site/cards";
import { Reveal, Stagger, StaggerItem } from "@/components/site/motion";
import { getAllRoutes, getFaqs, getNepalDestinations, getVehicleCategories } from "@/lib/data";
import { buildMetadata, faqSchema, taxiServiceSchema } from "@/lib/seo";
import { getSettings } from "@/lib/site";

import { STOCK } from "@/lib/stock-images";
export const revalidate = 300;

export async function generateMetadata() {
  return buildMetadata({
    title: "India to Nepal Taxi — Gorakhpur to Kathmandu, Pokhara, Lumbini & Muktinath",
    description: "Road travel from India to Nepal via Sonauli and other crossings. Taxis, SUVs and Tempo Travellers to Kathmandu, Pokhara, Lumbini, Chitwan and Muktinath with document guidance.",
    path: "/nepal-taxi",
  });
}

const STEPS = [
  { icon: MapPinned, title: "Share your plan", text: "Starting city, destinations in Nepal, dates and group size." },
  { icon: FileCheck2, title: "We check requirements", text: "Traveller documents, vehicle permit eligibility and any cross-border charges." },
  { icon: ShieldCheck, title: "Confirm your quotation", text: "Itemised quote; booking confirmed once you accept and the vehicle is verified." },
  { icon: Mountain, title: "Travel with confidence", text: "Drivers familiar with the border crossing and Nepal's hill highways." },
];

export default async function NepalPage() {
  const [s, destinations, routes, vehicles, faqs] = await Promise.all([
    getSettings(),
    getNepalDestinations(),
    getAllRoutes(),
    getVehicleCategories(),
    getFaqs("NEPAL"),
  ]);
  const nepalRoutes = routes.filter((r) => r.isCrossBorder || r.toCity.country.code === "NP");
  const recommended = vehicles.filter((v) => ["suv", "innova-crysta", "tempo-traveller", "force-urbania"].includes(v.slug));
  const serviceLd = await taxiServiceSchema({ name: "India to Nepal taxi service", description: s.nepalIntro ?? "India–Nepal road travel", path: "/nepal-taxi", areaServed: ["India", "Nepal"] });

  return (
    <>
      <JsonLd data={[serviceLd, faqSchema(faqs)]} />
      <PageHero
        image={STOCK.himalaya}
        crumbs={[{ name: "Home", path: "/" }, { name: "Nepal taxi", path: "/nepal-taxi" }]}
        eyebrow="India ↔ Nepal"
        title={s.nepalHeadline}
        description={s.nepalIntro}
        aside={
          <Reveal>
            <BookingWidget variant="card" title="Plan your Nepal trip" vehicles={vehicles.map((v) => ({ slug: v.slug, name: v.name, seatsMax: v.seatsMax }))} defaults={{ pickup: "Gorakhpur", journeyType: "NEPAL_TRAVEL" }} />
          </Reveal>
        }
      />
      {s.nepalAdvisory && (
        <div className="bg-saffron-100/70">
          <div className="container-x flex gap-3 py-5 text-sm leading-relaxed text-forest-700">
            <Info className="mt-0.5 size-5 shrink-0 text-saffron-700" aria-hidden />
            <p><strong className="text-forest">Important: </strong>{s.nepalAdvisory}</p>
          </div>
        </div>
      )}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Destinations" title="Where we travel in Nepal" description="Pilgrimages, lakes, jungles and the capital — all reachable by road from the Indian border." />
          <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {destinations.map((d) => <StaggerItem key={d.slug}><DestinationCard d={d} /></StaggerItem>)}
          </Stagger>
        </div>
      </section>
      <section className="section-y bg-sand">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="Cross-border travel, made simple" />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.05} className="rounded-2xl bg-white p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-forest text-saffron"><Icon className="size-5" aria-hidden /></span>
                <p className="mt-4 text-xs font-semibold text-saffron-700">STEP {i + 1}</p>
                <h3 className="mt-1 font-heading text-lg font-semibold text-forest">{title}</h3>
                <p className="mt-1.5 text-sm text-grey">{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      {nepalRoutes.length > 0 && (
        <section className="section-y bg-white">
          <div className="container-x">
            <SectionHeading eyebrow="Routes" title="Popular India–Nepal routes" description={<>Most journeys from eastern UP start at <Link href="/taxi-service/gorakhpur" className="link-underline">Gorakhpur</Link> and cross at <Link href="/taxi-service/sonauli" className="link-underline">Sonauli</Link>.</>} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{nepalRoutes.map((r) => <RouteCard key={r.slug} r={r} />)}</div>
          </div>
        </section>
      )}
      <section className="section-y bg-sand">
        <div className="container-x">
          <SectionHeading eyebrow="Vehicles" title="Recommended for Nepal roads" description="Higher ground clearance and comfortable seating make a difference on hill highways." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{recommended.map((v) => <VehicleCard key={v.slug} v={v} />)}</div>
        </div>
      </section>
      {faqs.length > 0 && (
        <section className="section-y bg-white">
          <div className="container-x max-w-3xl">
            <SectionHeading eyebrow="FAQ" title="Nepal travel questions" align="center" />
            <FaqList faqs={faqs} />
          </div>
        </section>
      )}
      <CtaBand phone={s.phone} whatsapp={s.whatsapp} bookHref="/book?type=NEPAL_TRAVEL&pickup=Gorakhpur" title="Ready to plan your Nepal journey?" />
    </>
  );
}
