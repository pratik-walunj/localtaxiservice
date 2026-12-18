import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Compass,
  Headset,
  Info,
  Layers,
  MapPinned,
  MessageSquareQuote,
  Phone,
  Receipt,
  Route,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Users,
} from "lucide-react";
import { BookingWidget } from "@/components/site/booking-widget";
import { CtaAnchor, CtaLink } from "@/components/site/cta";
import { DestinationCard } from "@/components/site/cards";
import { CityLinks } from "@/components/site/city-links";
import { FaqList, JsonLd, SectionHeading, ServiceIcon } from "@/components/site/blocks";
import { FadeIn, Reveal, Stagger, StaggerItem } from "@/components/site/motion";
import { MediaImage } from "@/components/site/media-image";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { RouteTabs, VehicleTabs } from "@/components/home/tabs";
import {
  getCityLinks,
  getCounts,
  getFaqs,
  getFeaturedCities,
  getNepalDestinations,
  getPopularRoutes,
  getServices,
  getTestimonials,
  getVehicleCategories,
} from "@/lib/data";
import { telHref, whatsappHref } from "@/lib/format";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { getSettings } from "@/lib/site";
import { STOCK } from "@/lib/stock-images";
import { cn } from "@/lib/utils";

export const revalidate = 300;

export async function generateMetadata() {
  const s = await getSettings();
  return buildMetadata({
    title: s.defaultSeoTitle || "Local Taxi Service | Taxi, Tempo Traveller & Bus Booking in India and Nepal",
    description:
      s.defaultSeoDescription ||
      "Book local taxis, outstation cabs, Tempo Travellers, Force Urbania and buses across India and Nepal. Gorakhpur to Kathmandu, Pokhara and Lumbini specialists.",
    path: "/",
    absoluteTitle: true,
  });
}

function Headline({ text }: { text: string }) {
  // Highlight the final word, e.g. "Your Journey, Our Responsibility."
  const words = text.trim().split(" ");
  const last = words.pop();
  return (
    <>
      {words.join(" ")} <span className="whitespace-nowrap text-saffron-300">{last}</span>
    </>
  );
}

const WHY = [
  { icon: Layers, title: "Every group size", text: "Hatchbacks to 50-seat coaches, planned by one team." },
  { icon: ShieldCheck, title: "Experienced drivers", text: "Familiar with highways, hill roads and the Nepal border crossings." },
  { icon: Receipt, title: "Transparent quotations", text: "Tolls, parking, taxes and allowances itemised before you confirm." },
  { icon: SlidersHorizontal, title: "Flexible booking", text: "One-way, round trip, hourly or multi-day, around your schedule." },
  { icon: Route, title: "Local and outstation", text: "City errands, airport and station runs, and long intercity trips." },
  { icon: Compass, title: "India & Nepal coverage", text: "Gorakhpur–Nepal specialists for Lumbini, Pokhara and Kathmandu." },
  { icon: Headset, title: "Real people, real support", text: "Talk to us by phone or WhatsApp before, during and after the trip." },
  { icon: Users, title: "Group travel", text: "Tempo Travellers, Urbania and buses for weddings and pilgrimages." },
];

/** Services shown as photo cards on the homepage; the rest are listed as links. */
const FEATURED_SERVICES = ["outstation-taxi", "india-nepal-taxi", "airport-transfer", "wedding-transportation", "family-tours", "bus-rental"];

/** Places shown in the destination mosaic, in order; the first tile is the large one. */
const MOSAIC = ["kathmandu", "varanasi", "pokhara", "agra", "lumbini"];

export default async function HomePage() {
  const [s, vehicles, routes, services, nepal, featured, testimonials, faqs, counts, cityLinks] = await Promise.all([
    getSettings(),
    getVehicleCategories(),
    getPopularRoutes(15),
    getServices(),
    getNepalDestinations(),
    getFeaturedCities(),
    getTestimonials(),
    getFaqs("GLOBAL"),
    getCounts(),
    getCityLinks(),
  ]);
  const widgetVehicles = vehicles.map((v) => ({ slug: v.slug, name: v.name, seatsMax: v.seatsMax }));
  const tel = telHref(s.phone);
  const wa = whatsappHref(s.whatsapp, "Hello, I would like to book a taxi.");
  const waFeedback = whatsappHref(s.whatsapp, "Hello, I travelled with you and would like to share feedback:");

  const hero = s.heroImageUrl ? { url: s.heroImageUrl, alt: s.heroImageAlt || "", credit: null } : STOCK.hero;
  const places = [...nepal.map((d) => ({ ...d, country: "Nepal" })), ...featured.map((d) => ({ ...d, country: "India" }))];
  const preferred = MOSAIC.map((slug) => places.find((p) => p.slug === slug)).filter((p) => p?.imageUrl) as typeof places;
  // Back-fill from other photographed places if an admin deactivates a preferred one.
  const mosaic = [...preferred, ...places.filter((p) => p.imageUrl && !preferred.includes(p))].slice(0, MOSAIC.length);
  const photoServices = FEATURED_SERVICES.map((slug) => services.find((x) => x.slug === slug && x.photo)).filter((x) => x !== undefined);
  const otherServices = services.filter((x) => !photoServices.includes(x));

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />

      {/* ───────── Hero: full-bleed photo ───────── */}
      <section className="relative isolate overflow-hidden bg-forest-950 text-white">
        <MediaImage src={hero.url} alt={hero.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/85 via-forest-950/55 to-forest-950/10" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-forest-950/70 to-transparent" aria-hidden />
        <div className="container-x pt-16 pb-44 sm:pt-24 lg:pt-28 lg:pb-56">
          <p className="eyebrow animate-in fade-in slide-in-from-bottom-2 mb-5 text-saffron-300 duration-700">
            <span className="h-px w-8 bg-saffron-300" aria-hidden />
            {s.heroEyebrow || "India & Nepal · Local · Outstation · Groups"}
          </p>
          <h1 className="animate-in fade-in slide-in-from-bottom-4 max-w-3xl text-[44px] leading-[1.02] font-semibold duration-700 sm:text-6xl lg:text-7xl">
            <Headline text={s.heroHeadline} />
          </h1>
          <p className="animate-in fade-in slide-in-from-bottom-4 mt-6 max-w-xl text-base leading-relaxed text-white/85 delay-100 duration-700 fill-mode-both sm:text-lg">
            {s.heroSubtext}
          </p>
          <ul className="mt-8 flex max-w-2xl flex-wrap gap-x-6 gap-y-2.5 text-[14.5px] text-white/90">
            {["Itemised, no-surprise quotes", "Highway & hill-road drivers", "India ↔ Nepal border guidance"].map((t, i) => (
              <li key={t} className="animate-in fade-in flex items-center gap-2 duration-700 fill-mode-both" style={{ animationDelay: `${200 + i * 80}ms` }}>
                <Check className="size-4 text-saffron-300" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
        {hero.credit && (
          <p className="absolute top-3 right-4 text-[10.5px] text-white/55">
            Photo: {hero.credit} / <Link href="/photo-credits" className="underline">Unsplash</Link>
          </p>
        )}
      </section>

      {/* ───────── Booking bar, overlapping the photo ───────── */}
      <div className="relative z-10 container-x -mt-36 lg:-mt-40">
        <FadeIn delay={0.1} y={24}>
          <BookingWidget vehicles={widgetVehicles} variant="bar" />
        </FadeIn>
        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
          {[
            { n: counts.locations, l: "Cities & destinations" },
            { n: counts.vehicles, l: "Vehicle categories" },
            { n: counts.routes, l: "Mapped routes" },
            { n: "2", l: "Countries: India & Nepal" },
          ].map((x) => (
            <div key={x.l} className="bg-white px-5 py-4">
              <dt className="text-xs text-grey">{x.l}</dt>
              <dd className="mt-0.5 font-heading text-2xl font-semibold text-forest">{x.n}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ───────── Destinations mosaic ───────── */}
      {mosaic.length === MOSAIC.length && (
        <section className="section-y bg-white" aria-labelledby="dest-heading">
          <div className="container-x">
            <SectionHeading
              eyebrow="Where we drive"
              title={<span id="dest-heading">From the Ganges ghats to the Himalaya</span>}
              description="Pilgrimages, heritage cities and mountain escapes across North India and Nepal, with drivers who know the roads."
              action={
                <CtaLink href="/taxi-service" variant="outline" size="md">
                  All destinations <ArrowRight />
                </CtaLink>
              }
            />
            <Stagger className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[220px] lg:grid-cols-4 lg:gap-4">
              {mosaic.map((d, i) => (
                <StaggerItem key={d.slug} className={cn(i === 0 && "col-span-2 row-span-2")}>
                  <Link href={`/taxi-service/${d.slug}`} className="group relative flex h-full flex-col justify-end overflow-hidden rounded-2xl bg-forest-800 p-5 text-white">
                    <MediaImage
                      src={d.imageUrl!}
                      alt={d.imageAlt || d.name}
                      fill
                      sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/10 to-transparent" aria-hidden />
                    <div className="relative">
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-saffron-300 uppercase">{d.country}</p>
                      <h3 className={cn("font-heading font-semibold", i === 0 ? "text-3xl sm:text-4xl" : "text-xl")}>{d.name}</h3>
                      {i === 0 && d.tagline && <p className="mt-1 max-w-md text-sm text-white/80">{d.tagline}</p>}
                      <span className="mt-2 inline-flex items-center gap-1 text-[13px] font-semibold text-white/90">
                        Taxi to {d.name} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* ───────── Fleet ───────── */}
      <section className="section-y bg-sand" aria-labelledby="fleet-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our fleet"
            title={<span id="fleet-heading">The right vehicle for every journey</span>}
            description="Choose by group size and comfort. Every vehicle comes with a driver; exact model, seating and amenities are confirmed with your quotation."
            action={
              <CtaLink href="/fleet" variant="outline" size="md">
                Explore fleet <ArrowRight />
              </CtaLink>
            }
          />
          <VehicleTabs vehicles={vehicles} />
        </div>
      </section>

      {/* ───────── Nepal: split photo + story ───────── */}
      <section className="relative overflow-hidden bg-forest text-white" aria-labelledby="nepal-heading">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[340px] lg:min-h-[620px]">
            <MediaImage src={STOCK.himalaya.url} alt={STOCK.himalaya.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-forest/40" aria-hidden />
            <Link
              href="/taxi-service/gorakhpur"
              className="group absolute right-4 bottom-4 left-4 rounded-2xl bg-white/95 p-5 text-forest shadow-[var(--shadow-lift)] backdrop-blur transition hover:bg-white sm:right-auto sm:left-6 sm:max-w-sm lg:bottom-8 lg:left-8"
            >
              <p className="eyebrow text-saffron-700">
                <MapPinned className="size-3.5" aria-hidden /> Indian gateway
              </p>
              <p className="mt-1.5 font-heading text-xl font-semibold">Gorakhpur → Sonauli → Nepal</p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-grey">
                About 95 km to the Sonauli–Bhairahawa crossing, with onward roads to Lumbini, Pokhara and Kathmandu.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700">
                Taxi service in Gorakhpur <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </div>
          <div className="flex flex-col justify-center px-4 py-14 sm:px-10 lg:px-14 lg:py-20 xl:px-20">
            <SectionHeading tone="light" eyebrow="India ↔ Nepal" title={<span id="nepal-heading">{s.nepalHeadline}</span>} description={s.nepalIntro} className="mb-8 sm:mb-8" />
            {s.nepalAdvisory && (
              <Reveal className="flex gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-5 text-sm leading-relaxed text-white/80">
                <Info className="mt-0.5 size-5 shrink-0 text-saffron-300" aria-hidden />
                <p>
                  <strong className="font-semibold text-white">Before you book cross-border travel: </strong>
                  {s.nepalAdvisory}
                </p>
              </Reveal>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="/nepal-taxi" variant="gold" size="lg">
                Plan your Nepal trip <ArrowRight />
              </CtaLink>
              <CtaLink href="/book?type=NEPAL_TRAVEL" variant="outlineLight" size="lg">
                Get a Nepal quote
              </CtaLink>
            </div>
          </div>
        </div>
        <div className="container-x pt-4 pb-16 sm:pb-20">
          <h3 className="mb-5 font-heading text-lg font-semibold text-white/90">Popular Nepal destinations</h3>
          <Stagger className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            {nepal.slice(0, 11).map((d) => (
              <StaggerItem key={d.slug} className="w-[210px] shrink-0 snap-start sm:w-[230px]">
                <DestinationCard d={d} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ───────── Popular routes ───────── */}
      <section className="section-y bg-white" aria-labelledby="routes-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Popular routes"
            title={<span id="routes-heading">Where our travellers are heading</span>}
            description="Our most-booked journeys, from short pilgrim drives to full-day Himalayan road trips. Distances and timings are approximate."
            action={
              <CtaLink href="/routes" variant="outline" size="md">
                All routes <ArrowRight />
              </CtaLink>
            }
          />
          <RouteTabs routes={routes} />
        </div>
      </section>

      {/* ───────── Services: photo cards ───────── */}
      <section className="section-y bg-sand" aria-labelledby="services-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Services"
            title={<span id="services-heading">One team for every kind of trip</span>}
            description="From a quick station drop to a 40-guest wedding convoy, we plan the vehicles, drivers and timing."
            action={
              <CtaLink href="/services" variant="outline" size="md">
                All services <ArrowRight />
              </CtaLink>
            }
          />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photoServices.map((svc) => (
              <StaggerItem key={svc.slug}>
                <Link href={`/services/${svc.slug}`} className="group card-surface flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <MediaImage src={svc.photo!.url} alt={svc.photo!.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute top-3 left-3 flex size-10 items-center justify-center rounded-xl bg-white/95 text-forest-700 shadow-sm">
                      <ServiceIcon name={svc.icon} className="size-5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-lg font-semibold text-forest">{svc.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-grey">{svc.shortDescription}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-forest-700">
                      Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          {otherServices.length > 0 && (
            <Reveal className="mt-8 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-semibold text-forest">Also:</span>
              {otherServices.map((svc) => (
                <Link key={svc.slug} href={`/services/${svc.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium text-forest-700 transition hover:border-forest-700">
                  <ServiceIcon name={svc.icon} className="size-4 text-saffron-700" />
                  {svc.title}
                </Link>
              ))}
            </Reveal>
          )}
        </div>
      </section>

      {/* ───────── Why choose us: photo + list ───────── */}
      <section className="section-y bg-white" aria-labelledby="why-heading">
        <div className="container-x grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[5/4] lg:aspect-[4/5]">
              <MediaImage src={STOCK.jeepRoad.url} alt={STOCK.jeepRoad.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -right-2 -bottom-6 max-w-[260px] rounded-2xl bg-forest p-5 text-white shadow-[var(--shadow-lift)] sm:right-6">
              <p className="font-heading text-3xl font-semibold text-saffron-300">{counts.routes}+</p>
              <p className="mt-1 text-sm text-white/80">mapped routes across North India and Nepal, planned by people who drive them.</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Why choose us" title={<span id="why-heading">Travel planned properly, from the first call</span>} description={s.aboutText} className="mb-8" />
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {WHY.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-saffron-100 text-saffron-700">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-heading text-[16px] font-semibold text-forest">{title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-grey">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <CtaLink href="/book" variant="gold" size="lg">
                Book Now <ArrowRight />
              </CtaLink>
              {wa && (
                <CtaAnchor href={wa} target="_blank" rel="noopener" variant="whatsapp" size="lg">
                  <WhatsAppIcon /> WhatsApp Now
                </CtaAnchor>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Testimonials ───────── */}
      <section className="section-y bg-sand" aria-labelledby="reviews-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Traveller feedback"
            title={<span id="reviews-heading">What our customers say</span>}
            description="We publish only genuine feedback from customers who have travelled with us."
            align={testimonials.length ? "left" : "center"}
          />
          {testimonials.length ? (
            <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <StaggerItem key={t.id}>
                  <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                    {t.rating ? (
                      <div className="flex gap-0.5" aria-label={`${t.rating} out of 5`}>
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star key={i} className={i < t.rating! ? "size-4 fill-saffron text-saffron" : "size-4 text-line"} aria-hidden />
                        ))}
                      </div>
                    ) : null}
                    <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-forest-700">“{t.content}”</blockquote>
                    <figcaption className="mt-5 border-t border-line pt-4">
                      <p className="font-semibold text-forest">{t.name}</p>
                      <p className="text-xs text-grey">
                        {[t.location, t.travelRoute].filter(Boolean).join(" · ")}
                        {t.source && (
                          <>
                            {" · "}
                            {t.sourceUrl ? (
                              <a href={t.sourceUrl} target="_blank" rel="noopener nofollow" className="underline">
                                {t.source}
                              </a>
                            ) : (
                              t.source
                            )}
                          </>
                        )}
                      </p>
                    </figcaption>
                  </figure>
                </StaggerItem>
              ))}
            </Stagger>
          ) : (
            <Reveal className="mx-auto max-w-2xl rounded-3xl border border-dashed border-line bg-white p-8 text-center sm:p-10">
              <MessageSquareQuote className="mx-auto size-10 text-saffron-700" aria-hidden />
              <p className="mt-4 font-heading text-xl font-semibold text-forest">Travelled with us recently?</p>
              <p className="mt-2 text-grey">
                Your experience helps other families choose with confidence. Share your feedback and, with your permission, we will feature it here.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {waFeedback && (
                  <CtaAnchor href={waFeedback} target="_blank" rel="noopener" variant="whatsapp">
                    <WhatsAppIcon /> Share feedback on WhatsApp
                  </CtaAnchor>
                )}
                {s.socials.google && (
                  <CtaAnchor href={s.socials.google} target="_blank" rel="noopener" variant="outline">
                    <BadgeCheck /> Review us on Google
                  </CtaAnchor>
                )}
                {!waFeedback && !s.socials.google && (
                  <CtaLink href="/contact" variant="outline">
                    Contact us
                  </CtaLink>
                )}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="section-y bg-white" aria-labelledby="faq-heading">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title={<span id="faq-heading">Questions, answered</span>}
              description="Everything you need to know about booking, fares and Nepal travel. Can't find your answer? Talk to us."
              className="mb-8"
            />
            <Reveal className="rounded-2xl bg-forest p-6 text-white">
              <p className="font-heading text-lg font-semibold">Speak to our booking team</p>
              <p className="mt-1 text-sm text-white/75">Quick answers on availability, vehicles and Nepal documents.</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {tel && (
                  <CtaAnchor href={tel} variant="gold" size="sm">
                    <Phone /> Call Now
                  </CtaAnchor>
                )}
                {wa && (
                  <CtaAnchor href={wa} target="_blank" rel="noopener" variant="whatsapp" size="sm">
                    <WhatsAppIcon /> WhatsApp
                  </CtaAnchor>
                )}
                <CtaLink href="/contact" variant="outlineLight" size="sm">
                  Contact page
                </CtaLink>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.05}>
            <FaqList faqs={faqs} />
          </Reveal>
        </div>
      </section>

      <CityLinks cities={cityLinks} className="border-t border-line" />

      {/* ───────── Final CTA over a photo ───────── */}
      <section className="relative isolate overflow-hidden bg-forest-950 py-20 text-white sm:py-28">
        <MediaImage src={STOCK.heroAlt.url} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/90 via-forest-950/60 to-forest-950/20" aria-hidden />
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-semibold sm:text-5xl">Get your fare estimate in minutes.</h2>
            <p className="mt-4 text-lg text-white/80">Share your route and dates. We confirm availability and send an itemised quotation. No payment is needed to enquire.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="/book" variant="gold" size="lg">
                Get Fare Estimate <ArrowRight />
              </CtaLink>
              {tel && (
                <CtaAnchor href={tel} variant="outlineLight" size="lg">
                  <Phone /> Call Now
                </CtaAnchor>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
