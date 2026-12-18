import { notFound } from "next/navigation";
import { Check, Luggage, Snowflake, Users } from "lucide-react";
import { CtaBand, JsonLd, PageHero, SectionHeading } from "@/components/site/blocks";
import { VehicleCard, VehicleVisual } from "@/components/site/cards";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { PriceTable } from "@/components/site/price-table";
import { Reveal } from "@/components/site/motion";
import { MediaImage } from "@/components/site/media-image";
import { acLabel } from "@/lib/constants";
import { getVehicleCategories, getVehicleCategory, getVerifiedPrices } from "@/lib/data";
import { formatINR, seatsLabel } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, getSettings } from "@/lib/site";

export const revalidate = 300;
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: PageProps<"/fleet/[slug]">) {
  const { slug } = await params;
  const v = await getVehicleCategory(slug);
  if (!v) return {};
  return buildMetadata({
    title: v.seoTitle || `${v.name} on Rent with Driver | ${seatsLabel(v.seatsMin, v.seatsMax)}`,
    description: v.seoDescription || `${v.shortDescription ?? ""} Book a ${v.name} for local, outstation and India–Nepal trips. ${seatsLabel(v.seatsMin, v.seatsMax)}, ${acLabel(v.acType)}.`.trim(),
    path: `/fleet/${v.slug}`,
    image: v.imageUrl,
  });
}

export default async function VehiclePage({ params }: PageProps<"/fleet/[slug]">) {
  const { slug } = await params;
  const v = await getVehicleCategory(slug);
  if (!v) notFound();
  const [all, s, prices] = await Promise.all([
    getVehicleCategories(),
    getSettings(),
    getVerifiedPrices({ vehicleCategory: { slug: v.slug }, routeId: null }),
  ]);
  const related = all.filter((x) => x.group === v.group && x.slug !== v.slug).slice(0, 4);
  const price = formatINR(v.startingPrice);

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `${v.name} rental with driver`,
    name: `${v.name} hire`,
    description: v.description ?? v.shortDescription,
    url: absoluteUrl(`/fleet/${v.slug}`),
    provider: { "@type": "Organization", name: s.businessName },
    areaServed: [{ "@type": "Country", name: "India" }, { "@type": "Country", name: "Nepal" }],
  };

  return (
    <>
      <JsonLd data={productLd} />
      <PageHero
        crumbs={[{ name: "Home", path: "/" }, { name: "Fleet", path: "/fleet" }, { name: v.name, path: `/fleet/${v.slug}` }]}
        eyebrow="Vehicle on rent with driver"
        title={`${v.name} hire`}
        description={v.shortDescription}
        aside={
          <Reveal className="overflow-hidden rounded-3xl bg-white ring-1 ring-white/20">
            <VehicleVisual v={v} priority />
            <ul className="grid grid-cols-3 divide-x divide-line text-center text-forest">
              <li className="p-4"><Users className="mx-auto size-5 text-saffron-700" aria-hidden /><span className="mt-1 block text-sm font-semibold">{seatsLabel(v.seatsMin, v.seatsMax)}</span></li>
              <li className="p-4"><Luggage className="mx-auto size-5 text-saffron-700" aria-hidden /><span className="mt-1 block text-sm font-semibold">{v.luggageBags != null ? `${v.luggageBags} bags` : "Ask us"}</span></li>
              <li className="p-4"><Snowflake className="mx-auto size-5 text-saffron-700" aria-hidden /><span className="mt-1 block text-sm font-semibold">{acLabel(v.acType)}</span></li>
            </ul>
          </Reveal>
        }
      >
        {price && (
          <p className="mt-6 text-white/80">
            Starting from <span className="font-heading text-2xl font-bold text-saffron">{price}</span>
            {v.priceUnit && <span> / {v.priceUnit}</span>}
          </p>
        )}
      </PageHero>

      <section className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-10">
            {v.description && (
              <Reveal>
                <h2 className="text-2xl font-semibold text-forest">About the {v.name}</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-forest-700">{v.description}</p>
              </Reveal>
            )}
            <div className="grid gap-6 sm:grid-cols-2">
              {v.features.length > 0 && (
                <Reveal className="rounded-2xl border border-line p-6">
                  <h3 className="font-heading text-lg font-semibold text-forest">Features</h3>
                  <ul className="mt-3 space-y-2 text-sm text-forest-700">
                    {v.features.map((f) => <li key={f} className="flex gap-2"><Check className="size-4 shrink-0 text-saffron-700" aria-hidden />{f}</li>)}
                  </ul>
                </Reveal>
              )}
              {v.idealFor.length > 0 && (
                <Reveal delay={0.05} className="rounded-2xl border border-line p-6">
                  <h3 className="font-heading text-lg font-semibold text-forest">Ideal for</h3>
                  <ul className="mt-3 space-y-2 text-sm text-forest-700">
                    {v.idealFor.map((f) => <li key={f} className="flex gap-2"><Check className="size-4 shrink-0 text-saffron-700" aria-hidden />{f}</li>)}
                  </ul>
                </Reveal>
              )}
            </div>
            {v.exampleModels.length > 0 && (
              <Reveal>
                <h3 className="font-heading text-lg font-semibold text-forest">Typical models</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {v.exampleModels.map((m) => <li key={m} className="rounded-full bg-sand px-3.5 py-1.5 text-sm text-forest-700">{m}</li>)}
                </ul>
                <p className="mt-2 text-xs text-grey">Models are indicative; the exact vehicle is confirmed with your quotation.</p>
              </Reveal>
            )}
            {v.vehicles.length > 0 && (
              <Reveal>
                <h3 className="font-heading text-lg font-semibold text-forest">In our fleet</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {v.vehicles.map((x) => (
                    <div key={x.id} className="overflow-hidden rounded-2xl border border-line">
                      {x.imageUrl && (
                        <div className="relative aspect-[16/10]"><MediaImage src={x.imageUrl} alt={x.imageAlt || x.name} fill sizes="320px" className="object-cover" /></div>
                      )}
                      <div className="p-4">
                        <p className="font-semibold text-forest">{x.name}{x.modelYear ? ` (${x.modelYear})` : ""}</p>
                        <p className="text-sm text-grey">{x.seats} seats · {acLabel(x.acType)}{x.nepalPermitEligible ? " · Nepal permit eligible" : ""}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}
            <PriceTable prices={prices} title={`${v.name} tariffs`} />
          </div>
          <div id="enquire" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
            <h2 className="mb-4 text-2xl font-semibold text-forest">Enquire for a {v.name}</h2>
            <EnquiryForm
              compact
              vehicles={all.map((x) => ({ slug: x.slug, name: x.name, group: x.group, bodyStyle: x.bodyStyle, seatsMin: x.seatsMin, seatsMax: x.seatsMax, luggageBags: x.luggageBags, imageUrl: x.imageUrl, imageAlt: x.imageAlt }))}
              whatsapp={s.whatsapp}
              phone={s.phone}
              defaults={{ vehicleCategory: v.slug, passengers: String(Math.min(v.seatsMax, Math.max(v.seatsMin ?? 2, 2))) }}
            />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-y bg-sand">
          <div className="container-x">
            <SectionHeading title="Similar vehicles" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => <VehicleCard key={r.slug} v={r} />)}
            </div>
          </div>
        </section>
      )}
      <CtaBand phone={s.phone} whatsapp={s.whatsapp} bookHref={`/book?vehicle=${v.slug}#vehicles`} />
    </>
  );
}
