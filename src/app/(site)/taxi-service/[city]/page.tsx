import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Check, Info, Landmark, Lightbulb, Plane, TrainFront } from "lucide-react";
import { BookingWidget } from "@/components/site/booking-widget";
import { CtaBand, FaqList, JsonLd, PageHero, SectionHeading } from "@/components/site/blocks";
import { RouteCard, VehicleCard } from "@/components/site/cards";
import { CityLinks } from "@/components/site/city-links";
import { PriceTable } from "@/components/site/price-table";
import { Reveal } from "@/components/site/motion";
import { getCity, getCityLinks, getFaqs, getRelatedCities, getRoutesForCity, getVehicleCategories, getVerifiedPrices, isCityIndexable } from "@/lib/data";
import { cityFaqs, mergeFaqs } from "@/lib/city-faqs";
import { buildMetadata, faqSchema, placeSchema, taxiServiceSchema, webPageSchema } from "@/lib/seo";
import { getSettings } from "@/lib/site";

export const revalidate = 300;
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: PageProps<"/taxi-service/[city]">) {
  const { city: slug } = await params;
  const c = await getCity(slug);
  if (!c || c.canonicalCity) return {};
  const region = c.state?.name ? `${c.state.name}, ${c.country.name}` : c.country.name;
  return buildMetadata({
    title: c.seoTitle || `Taxi Service in ${c.name} | Local & Outstation Cabs`,
    description: c.seoDescription || `Book a taxi in ${c.name}, ${region}: local hire, outstation cabs, Tempo Travellers and buses with experienced drivers.`,
    path: `/taxi-service/${c.slug}`,
    image: c.imageUrl,
    noIndex: !isCityIndexable(c),
    absoluteTitle: Boolean(c.seoTitle),
  });
}

export default async function CityPage({ params }: PageProps<"/taxi-service/[city]">) {
  const { city: slug } = await params;
  const c = await getCity(slug);
  if (!c || !c.isActive) notFound();
  if (c.canonicalCity) permanentRedirect(`/taxi-service/${c.canonicalCity.slug}`);

  const isNepal = c.country.code === "NP";
  const [s, vehicles, routes, related, prices, nepalFaqs, cityLinks] = await Promise.all([
    getSettings(),
    getVehicleCategories(),
    getRoutesForCity(c.id),
    getRelatedCities(c.id, c.stateId),
    getVerifiedPrices({ route: { OR: [{ fromCityId: c.id }, { toCityId: c.id }] } }),
    isNepal || c.isNepalGateway ? getFaqs("NEPAL") : Promise.resolve([]),
    getCityLinks(),
  ]);
  const indexable = isCityIndexable(c);
  const featuredNames = vehicles.filter((v) => v.isFeatured).map((v) => v.name);
  const autoFaqs = indexable
    ? cityFaqs({
        city: c,
        airports: c.airports.map((a) => a.name),
        stations: c.railwayStations.map((st) => st.name),
        vehicles: (featuredNames.length ? featuredNames : vehicles.map((v) => v.name)).slice(0, 6),
        hasVerifiedPrices: prices.length > 0,
        hasWhatsApp: Boolean(s.whatsapp),
        isNepal,
      })
    : [];
  const faqs = mergeFaqs(c.faqs, autoFaqs, nepalFaqs);
  const updated = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(c.updatedAt);
  const region = [c.state?.name, c.country.name].filter(Boolean).join(", ");
  const featuredVehicles = vehicles.filter((v) => v.isFeatured).slice(0, 4);
  const serviceLd = await taxiServiceSchema({
    name: `Taxi service in ${c.name}`,
    description: c.seoDescription || c.intro || `Taxi service in ${c.name}`,
    path: `/taxi-service/${c.slug}`,
    areaServed: [c.name],
  });

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: `/taxi-service/${c.slug}`,
            name: `Taxi service in ${c.name}`,
            description: c.seoDescription || c.intro || `Taxi service in ${c.name}`,
            datePublished: c.createdAt,
            dateModified: c.updatedAt,
            image: c.imageUrl,
            about: placeSchema({ name: c.name, region: c.state?.name, country: c.country.name, attractions: c.attractions, latitude: c.latitude, longitude: c.longitude }),
          }),
          serviceLd,
          faqSchema(faqs),
        ]}
      />
      <PageHero
        image={{ url: c.imageUrl, alt: c.imageAlt }}
        crumbs={[{ name: "Home", path: "/" }, { name: "Cities", path: "/taxi-service" }, { name: c.name, path: `/taxi-service/${c.slug}` }]}
        eyebrow={c.tagline || region}
        title={<>Taxi service in <span className="text-saffron">{c.name}</span></>}
        description={
          c.intro
            ? c.intro.split(". ").slice(0, 1).join(". ") + "."
            : `Local hire, airport and station transfers, and outstation travel from ${c.name}, ${region}. Tell us your plan and we will confirm availability.`
        }
        aside={
          <Reveal>
            <BookingWidget
              variant="card"
              title={`Book a ride in ${c.name}`}
              vehicles={vehicles.map((v) => ({ slug: v.slug, name: v.name, seatsMax: v.seatsMax }))}
              defaults={{ pickup: c.name, journeyType: isNepal ? "NEPAL_TRAVEL" : "ONE_WAY" }}
            />
          </Reveal>
        }
      />

      <section className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-10">
            {c.intro && (
              <Reveal>
                <h2 className="text-2xl font-semibold text-forest">Travelling in and around {c.name}</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-forest-700">{c.intro}</p>
                <p className="mt-3 text-xs text-grey">Page updated <time dateTime={c.updatedAt.toISOString()}>{updated}</time></p>
              </Reveal>
            )}
            {indexable && (
              <Reveal className="rounded-2xl border border-line bg-sand/60 p-6">
                <h2 className="text-xl font-semibold text-forest">{c.name} taxi: quick facts</h2>
                <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                  {[
                    ["Location", region],
                    ["Services", "Local hire, airport & railway transfers, one-way and round-trip outstation, group travel"],
                    ["Vehicles", (featuredNames.length ? featuredNames : vehicles.map((v) => v.name)).slice(0, 4).join(", ")],
                    ...(c.airports.length ? [["Airports served", c.airports.map((a) => a.name).join(", ")]] : []),
                    ...(c.railwayStations.length ? [["Stations served", c.railwayStations.map((st) => st.name).join(", ")]] : []),
                    ["Pricing", prices.length ? "Verified fares listed below; other trips quoted in advance" : "Free itemised quotation before you confirm"],
                    ["Booking", s.whatsapp ? "Online form or WhatsApp, confirmed after availability check" : "Online form, confirmed after availability check"],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-semibold text-forest">{k}</dt>
                      <dd className="mt-0.5 text-forest-700">{v}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
            <Reveal>
              <h2 className="text-2xl font-semibold text-forest">Taxi services in {c.name}</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-forest-700">
                {c.localServices ||
                  `We arrange local hire by the hour, point-to-point drops, and one-way or round-trip outstation travel starting from ${c.name}. Cars, SUVs, Tempo Travellers and buses are available subject to confirmation for your date.`}
              </p>
              <ul className="mt-5 grid gap-2 text-sm text-forest-700 sm:grid-cols-2">
                {["Local hourly packages", "One-way & round-trip outstation", "Airport & railway transfers", "Tempo Travellers & buses for groups"].map((x) => (
                  <li key={x} className="flex items-center gap-2"><Check className="size-4 text-saffron-700" aria-hidden />{x}</li>
                ))}
              </ul>
            </Reveal>
            {(c.airports.length > 0 || c.railwayStations.length > 0) && (
              <Reveal className="rounded-2xl bg-sand p-6">
                <h2 className="text-xl font-semibold text-forest">Airport & railway transfers</h2>
                <ul className="mt-4 grid gap-3 text-sm text-forest-700 sm:grid-cols-2">
                  {c.airports.map((a) => (
                    <li key={a.id} className="flex items-start gap-2.5"><Plane className="mt-0.5 size-4 shrink-0 text-saffron-700" aria-hidden />{a.name}{a.iataCode ? ` (${a.iataCode})` : ""}</li>
                  ))}
                  {c.railwayStations.map((st) => (
                    <li key={st.id} className="flex items-start gap-2.5"><TrainFront className="mt-0.5 size-4 shrink-0 text-saffron-700" aria-hidden />{st.name}{st.code ? ` (${st.code})` : ""}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-grey">Share your flight or train number when booking so we can plan the pickup around your arrival.</p>
              </Reveal>
            )}
            {isNepal && s.nepalAdvisory && (
              <Reveal className="flex gap-3 rounded-2xl border border-saffron/40 bg-saffron-100/60 p-5 text-sm leading-relaxed text-forest-700">
                <Info className="mt-0.5 size-5 shrink-0 text-saffron-700" aria-hidden />
                <p><strong className="text-forest">Travelling from India? </strong>{s.nepalAdvisory}</p>
              </Reveal>
            )}
            {(c.travelTips.length > 0 || c.attractions.length > 0) && (
              <div className="grid gap-6 sm:grid-cols-2">
                {c.travelTips.length > 0 && (
                  <Reveal className="rounded-2xl border border-line p-6">
                    <h2 className="flex items-center gap-2 font-heading text-lg font-semibold text-forest"><Lightbulb className="size-5 text-saffron-700" aria-hidden />Local travel tips</h2>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-forest-700">
                      {c.travelTips.map((t) => <li key={t} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-saffron" aria-hidden />{t}</li>)}
                    </ul>
                  </Reveal>
                )}
                {c.attractions.length > 0 && (
                  <Reveal delay={0.05} className="rounded-2xl border border-line p-6">
                    <h2 className="flex items-center gap-2 font-heading text-lg font-semibold text-forest"><Landmark className="size-5 text-saffron-700" aria-hidden />Places to visit</h2>
                    <ul className="mt-3 space-y-2.5 text-sm text-forest-700">
                      {c.attractions.map((t) => <li key={t} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-saffron" aria-hidden />{t}</li>)}
                    </ul>
                  </Reveal>
                )}
              </div>
            )}
            <PriceTable prices={prices} title={`Verified fares for ${c.name} routes`} />
            {faqs.length > 0 && (
              <div>
                <h2 className="mb-5 text-2xl font-semibold text-forest">{c.name} taxi FAQs</h2>
                <FaqList faqs={faqs} />
              </div>
            )}
          </div>
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            {related.length > 0 && (
              <div className="rounded-3xl border border-line p-6">
                <h2 className="font-heading text-lg font-semibold text-forest">Nearby {c.state?.name ? `in ${c.state.name}` : "cities"}</h2>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {related.map((x) => (
                    <li key={x.slug}><Link href={`/taxi-service/${x.slug}`} className="block rounded-full bg-sand px-3 py-1.5 text-[13px] text-forest-700 hover:bg-saffron-100">{x.name}</Link></li>
                  ))}
                </ul>
                <Link href="/taxi-service" className="mt-4 inline-block text-sm font-semibold link-underline">All cities</Link>
              </div>
            )}
          </aside>
        </div>
      </section>

      {routes.from.length > 0 && (
        <section className="section-y bg-sand">
          <div className="container-x">
            <SectionHeading eyebrow="Popular routes" title={`Taxi routes from ${c.name}`} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{routes.from.map((r) => <RouteCard key={r.slug} r={r} />)}</div>
          </div>
        </section>
      )}
      {routes.to.length > 0 && (
        <section className="section-y bg-white">
          <div className="container-x">
            <SectionHeading eyebrow="Getting here" title={`Popular routes to ${c.name}`} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{routes.to.map((r) => <RouteCard key={r.slug} r={r} />)}</div>
          </div>
        </section>
      )}
      <section className="section-y bg-sand">
        <div className="container-x">
          <SectionHeading eyebrow="Vehicles" title={`Vehicles available in ${c.name}`} description="Availability varies by date — we confirm the exact vehicle with your quotation." action={<Link href="/fleet" className="font-semibold link-underline">Full fleet</Link>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{featuredVehicles.map((v) => <VehicleCard key={v.slug} v={v} />)}</div>
        </div>
      </section>
      <CityLinks cities={cityLinks} currentSlug={c.slug} />
      <CtaBand phone={s.phone} whatsapp={s.whatsapp} bookHref={`/book?pickup=${encodeURIComponent(c.name)}`} title={`Need a taxi in ${c.name}?`} />
    </>
  );
}
