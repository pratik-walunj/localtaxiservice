import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftRight, Check, Clock, Flag, Info, Navigation, Plane, TrainFront } from "lucide-react";
import { prisma } from "@/lib/db";
import { BookingWidget } from "@/components/site/booking-widget";
import { CtaBand, FaqList, JsonLd, PageHero, SectionHeading } from "@/components/site/blocks";
import { RouteCard, VehicleCard } from "@/components/site/cards";
import { PriceTable } from "@/components/site/price-table";
import { Reveal } from "@/components/site/motion";
import { getFaqs, getRoute, getRoutesForCity, getVehicleCategories, getVerifiedPrices } from "@/lib/data";
import { buildMetadata, faqSchema, taxiServiceSchema } from "@/lib/seo";
import { getSettings } from "@/lib/site";

import { cityPhoto } from "@/lib/stock-images";
export const revalidate = 300;
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: PageProps<"/routes/[slug]">) {
  const { slug } = await params;
  const r = await getRoute(slug);
  if (!r) return {};
  return buildMetadata({
    title: r.seoTitle || `${r.fromCity.name} to ${r.toCity.name} Taxi`,
    description: r.seoDescription || `${r.summary ?? ""} Book a ${r.fromCity.name} to ${r.toCity.name} taxi with Local Taxi Service.`.trim(),
    path: `/routes/${r.slug}`,
  });
}

export default async function RoutePage({ params }: PageProps<"/routes/[slug]">) {
  const { slug } = await params;
  const r = await getRoute(slug);
  if (!r) notFound();
  const [s, vehicles, prices, nepalFaqs, related, reverse] = await Promise.all([
    getSettings(),
    getVehicleCategories(),
    getVerifiedPrices({ routeId: r.id }),
    r.isCrossBorder ? getFaqs("NEPAL") : Promise.resolve([]),
    getRoutesForCity(r.fromCityId),
    prisma.route.findFirst({ where: { fromCityId: r.toCityId, toCityId: r.fromCityId, isActive: true }, select: { slug: true } }),
  ]);
  const faqs = [...r.faqs, ...nepalFaqs];
  const otherRoutes = related.from.filter((x) => x.slug !== r.slug).slice(0, 4);
  const recommended = vehicles.filter((v) => (r.isCrossBorder ? ["suv", "innova-crysta", "tempo-traveller", "force-urbania"] : ["sedan", "innova-crysta", "ertiga", "tempo-traveller"]).includes(v.slug));
  const name = `${r.fromCity.name} to ${r.toCity.name} Taxi`;
  const serviceLd = await taxiServiceSchema({ name, description: r.summary ?? name, path: `/routes/${r.slug}`, areaServed: [r.fromCity.name, r.toCity.name] });

  return (
    <>
      <JsonLd data={[serviceLd, faqSchema(faqs)]} />
      <PageHero
        image={r.toCity.imageUrl ? { url: r.toCity.imageUrl, alt: r.toCity.imageAlt } : cityPhoto(r.toCity.slug, r.toCity.country.code)}
        crumbs={[{ name: "Home", path: "/" }, { name: "Routes", path: "/routes" }, { name: `${r.fromCity.name} to ${r.toCity.name}`, path: `/routes/${r.slug}` }]}
        eyebrow={r.isCrossBorder ? "India → Nepal route" : "Intercity route"}
        title={<>{r.fromCity.name} to <span className="text-saffron">{r.toCity.name}</span> taxi</>}
        description={r.summary}
        aside={
          <Reveal>
            <BookingWidget
              variant="card"
              title={`Book ${r.fromCity.name} → ${r.toCity.name}`}
              vehicles={vehicles.map((v) => ({ slug: v.slug, name: v.name, seatsMax: v.seatsMax }))}
              defaults={{ pickup: r.fromCity.name, drop: r.toCity.name, journeyType: r.isCrossBorder ? "NEPAL_TRAVEL" : "ONE_WAY" }}
            />
          </Reveal>
        }
      >
        <ul className="mt-8 flex flex-wrap gap-3 text-sm">
          {r.distanceKm && <li className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2"><Navigation className="size-4 text-saffron" aria-hidden />~{r.distanceKm} km</li>}
          {r.durationText && <li className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2"><Clock className="size-4 text-saffron" aria-hidden />{r.durationText}</li>}
          {r.borderCrossing && <li className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2"><Flag className="size-4 text-saffron" aria-hidden />Border: {r.borderCrossing}</li>}
        </ul>
      </PageHero>

      <section className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-10">
            {r.description && (
              <Reveal>
                <h2 className="text-2xl font-semibold text-forest">About this journey</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-forest-700">{r.description}</p>
              </Reveal>
            )}
            {r.highlights.length > 0 && (
              <Reveal className="grid gap-3 sm:grid-cols-3">
                {r.highlights.map((h) => (
                  <div key={h} className="rounded-2xl bg-sand p-5">
                    <Check className="size-5 text-saffron-700" aria-hidden />
                    <p className="mt-2 text-sm font-semibold text-forest">{h}</p>
                  </div>
                ))}
              </Reveal>
            )}
            {r.isCrossBorder && s.nepalAdvisory && (
              <Reveal className="flex gap-3 rounded-2xl border border-saffron/40 bg-saffron-100/60 p-5 text-sm leading-relaxed text-forest-700">
                <Info className="mt-0.5 size-5 shrink-0 text-saffron-700" aria-hidden />
                <p><strong className="text-forest">Cross-border travel: </strong>{s.nepalAdvisory}</p>
              </Reveal>
            )}
            {prices.length > 0 ? (
              <PriceTable prices={prices} title={`${r.fromCity.name} to ${r.toCity.name} fares`} />
            ) : (
              <Reveal className="rounded-2xl border border-dashed border-line p-6">
                <h2 className="font-heading text-lg font-semibold text-forest">How the fare is worked out</h2>
                <p className="mt-2 text-sm leading-relaxed text-grey">
                  Fares for this route depend on the vehicle, travel date and whether you need a one-way drop or a round trip. Outstation fares usually include a per-km rate with a daily minimum and driver allowance; tolls, parking, state taxes{r.isCrossBorder ? " and Nepal vehicle entry charges" : ""} are either included or itemised in your quotation.
                </p>
              </Reveal>
            )}
            {(r.fromCity.airports.length > 0 || r.fromCity.railwayStations.length > 0) && (
              <Reveal>
                <h2 className="text-xl font-semibold text-forest">Pickups in {r.fromCity.name}</h2>
                <ul className="mt-3 grid gap-2 text-sm text-forest-700 sm:grid-cols-2">
                  {r.fromCity.airports.map((a) => <li key={a.id} className="flex items-center gap-2"><Plane className="size-4 text-saffron-700" aria-hidden />{a.name}{a.iataCode ? ` (${a.iataCode})` : ""}</li>)}
                  {r.fromCity.railwayStations.map((st) => <li key={st.id} className="flex items-center gap-2"><TrainFront className="size-4 text-saffron-700" aria-hidden />{st.name}{st.code ? ` (${st.code})` : ""}</li>)}
                </ul>
              </Reveal>
            )}
            {faqs.length > 0 && (
              <div>
                <h2 className="mb-5 text-2xl font-semibold text-forest">Questions about this route</h2>
                <FaqList faqs={faqs} />
              </div>
            )}
          </div>
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-line p-6">
              <h2 className="font-heading text-lg font-semibold text-forest">Explore</h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li><Link href={`/taxi-service/${r.fromCity.slug}`} className="link-underline">Taxi service in {r.fromCity.name}</Link></li>
                <li><Link href={`/taxi-service/${r.toCity.slug}`} className="link-underline">Taxi service in {r.toCity.name}</Link></li>
                {reverse && <li><Link href={`/routes/${reverse.slug}`} className="inline-flex items-center gap-1.5 link-underline"><ArrowLeftRight className="size-3.5" />{r.toCity.name} to {r.fromCity.name}</Link></li>}
                {r.isCrossBorder && <li><Link href="/nepal-taxi" className="link-underline">India–Nepal travel guide</Link></li>}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {recommended.length > 0 && (
        <section className="section-y bg-sand">
          <div className="container-x">
            <SectionHeading title="Recommended vehicles for this route" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{recommended.map((v) => <VehicleCard key={v.slug} v={v} />)}</div>
          </div>
        </section>
      )}
      {otherRoutes.length > 0 && (
        <section className="section-y bg-white">
          <div className="container-x">
            <SectionHeading title={`More routes from ${r.fromCity.name}`} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{otherRoutes.map((x) => <RouteCard key={x.slug} r={x} />)}</div>
          </div>
        </section>
      )}
      <CtaBand phone={s.phone} whatsapp={s.whatsapp} bookHref={`/book?pickup=${encodeURIComponent(r.fromCity.name)}&drop=${encodeURIComponent(r.toCity.name)}`} />
    </>
  );
}
