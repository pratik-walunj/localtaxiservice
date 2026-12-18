import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Info } from "lucide-react";
import { CtaBand, FaqList, JsonLd, PageHero, SectionHeading, ServiceIcon } from "@/components/site/blocks";
import { RouteCard, VehicleCard } from "@/components/site/cards";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { Reveal } from "@/components/site/motion";
import { JOURNEY_TYPE_VALUES, type JourneyTypeValue } from "@/lib/constants";
import { getFaqs, getPopularRoutes, getService, getServices, getVehicleCategories } from "@/lib/data";
import { buildMetadata, faqSchema, taxiServiceSchema } from "@/lib/seo";
import { getSettings } from "@/lib/site";

import { servicePhoto } from "@/lib/stock-images";
export const revalidate = 300;
export const generateStaticParams = async () => [];

/** Which vehicle groups to feature for each service. */
const SERVICE_GROUPS: Record<string, string[]> = {
  "bus-rental": ["BUS"],
  "group-transportation": ["VAN", "BUS"],
  "wedding-transportation": ["PREMIUM", "VAN", "BUS"],
  "luxury-car-rental": ["PREMIUM"],
  "corporate-car-rental": ["CAR", "PREMIUM"],
  "family-tours": ["CAR", "VAN"],
  "india-nepal-taxi": ["CAR", "VAN"],
  "nepal-india-taxi": ["CAR", "VAN"],
};
const ROUTE_SERVICES = ["outstation-taxi", "one-way-taxi", "round-trip-taxi", "india-nepal-taxi", "nepal-india-taxi", "family-tours"];
const NEPAL_SERVICES = ["india-nepal-taxi", "nepal-india-taxi"];

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const svc = await getService(slug);
  if (!svc) return {};
  return buildMetadata({ title: svc.seoTitle || svc.title, description: svc.seoDescription || svc.shortDescription, path: `/services/${svc.slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const svc = await getService(slug);
  if (!svc) notFound();
  const isNepal = NEPAL_SERVICES.includes(svc.slug);
  const [vehicles, routes, others, s, nepalFaqs] = await Promise.all([
    getVehicleCategories(),
    ROUTE_SERVICES.includes(svc.slug) ? getPopularRoutes(24) : Promise.resolve([]),
    getServices(),
    getSettings(),
    isNepal ? getFaqs("NEPAL") : Promise.resolve([]),
  ]);
  const groups = SERVICE_GROUPS[svc.slug];
  const featuredVehicles = (groups ? vehicles.filter((v) => groups.includes(v.group)) : vehicles.filter((v) => v.isFeatured)).slice(0, 4);
  const shownRoutes = (isNepal ? routes.filter((r) => r.isCrossBorder) : routes).slice(0, 6);
  const faqs = [...svc.faqs, ...nepalFaqs];
  const journeyType = svc.journeyType && JOURNEY_TYPE_VALUES.includes(svc.journeyType as JourneyTypeValue) ? (svc.journeyType as JourneyTypeValue) : undefined;
  const serviceLd = await taxiServiceSchema({ name: svc.title, description: svc.shortDescription, path: `/services/${svc.slug}`, areaServed: isNepal ? ["India", "Nepal"] : ["India"] });

  return (
    <>
      <JsonLd data={[serviceLd, faqSchema(faqs)]} />
      <PageHero
        image={servicePhoto(svc.slug)}
        crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: svc.title, path: `/services/${svc.slug}` }]}
        eyebrow="Service"
        title={svc.title}
        description={svc.shortDescription}
      />
      <section className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <Reveal className="flex gap-5">
              <span className="hidden size-14 shrink-0 items-center justify-center rounded-2xl bg-saffron text-forest sm:flex">
                <ServiceIcon name={svc.icon} className="size-6" />
              </span>
              <p className="text-[16.5px] leading-relaxed text-forest-700">{svc.body}</p>
            </Reveal>
            {svc.benefits.length > 0 && (
              <Reveal className="grid gap-3 sm:grid-cols-3">
                {svc.benefits.map((b) => (
                  <div key={b} className="rounded-2xl bg-sand p-5">
                    <Check className="size-5 text-saffron-700" aria-hidden />
                    <p className="mt-2 text-sm font-semibold text-forest">{b}</p>
                  </div>
                ))}
              </Reveal>
            )}
            {isNepal && s.nepalAdvisory && (
              <Reveal className="flex gap-3 rounded-2xl border border-saffron/40 bg-saffron-100/60 p-5 text-sm leading-relaxed text-forest-700">
                <Info className="mt-0.5 size-5 shrink-0 text-saffron-700" aria-hidden />
                <p>{s.nepalAdvisory} <Link href="/nepal-taxi" className="font-semibold link-underline">Read our Nepal travel guide</Link></p>
              </Reveal>
            )}
            {shownRoutes.length > 0 && (
              <div>
                <h2 className="mb-5 text-2xl font-semibold text-forest">Popular routes</h2>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {shownRoutes.map((r) => <RouteCard key={r.slug} r={r} />)}
                </div>
              </div>
            )}
            {faqs.length > 0 && (
              <div>
                <h2 className="mb-5 text-2xl font-semibold text-forest">Frequently asked questions</h2>
                <FaqList faqs={faqs} />
              </div>
            )}
          </div>
          <div id="enquire" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
            <h2 className="mb-4 text-2xl font-semibold text-forest">Get a quotation</h2>
            <EnquiryForm
              compact
              vehicles={vehicles.map((x) => ({ slug: x.slug, name: x.name, group: x.group, bodyStyle: x.bodyStyle, seatsMin: x.seatsMin, seatsMax: x.seatsMax, luggageBags: x.luggageBags, imageUrl: x.imageUrl, imageAlt: x.imageAlt }))}
              whatsapp={s.whatsapp}
              phone={s.phone}
              defaults={journeyType ? { journeyType } : undefined}
            />
          </div>
        </div>
      </section>
      {featuredVehicles.length > 0 && (
        <section className="section-y bg-sand">
          <div className="container-x">
            <SectionHeading title="Recommended vehicles" action={<Link href="/fleet" className="inline-flex items-center gap-1.5 font-semibold text-forest link-underline">Full fleet <ArrowRight className="size-4" /></Link>} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredVehicles.map((v) => <VehicleCard key={v.slug} v={v} />)}
            </div>
          </div>
        </section>
      )}
      <section className="bg-white py-14">
        <div className="container-x">
          <h2 className="mb-5 font-heading text-lg font-semibold text-forest">Other services</h2>
          <ul className="flex flex-wrap gap-2">
            {others.filter((o) => o.slug !== svc.slug).map((o) => (
              <li key={o.slug}><Link href={`/services/${o.slug}`} className="block rounded-full border border-line px-4 py-2 text-sm font-medium text-forest-700 transition hover:border-saffron hover:text-forest">{o.title}</Link></li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand phone={s.phone} whatsapp={s.whatsapp} />
    </>
  );
}
