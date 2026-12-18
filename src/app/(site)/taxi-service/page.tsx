import { prisma } from "@/lib/db";
import { CtaBand, PageHero } from "@/components/site/blocks";
import { CityDirectory } from "@/components/site/city-directory";
import { buildMetadata } from "@/lib/seo";
import { getSettings } from "@/lib/site";

import { STOCK } from "@/lib/stock-images";
export const revalidate = 300;

export async function generateMetadata() {
  return buildMetadata({
    title: "Taxi Service Cities — India & Nepal Directory",
    description: "Find taxi, Tempo Traveller and bus services in cities across Uttar Pradesh, Delhi NCR, Rajasthan, Uttarakhand, Maharashtra and Nepal.",
    path: "/taxi-service",
  });
}

export default async function DirectoryPage() {
  const [cities, s] = await Promise.all([
    prisma.city.findMany({
      where: { isActive: true, canonicalCityId: null },
      select: { name: true, slug: true, aliases: true, isFeatured: true, state: { select: { name: true } }, country: { select: { name: true } } },
      orderBy: { name: "asc" },
    }),
    getSettings(),
  ]);
  return (
    <>
      <PageHero
        image={STOCK.valley}
        crumbs={[{ name: "Home", path: "/" }, { name: "Taxi service cities", path: "/taxi-service" }]}
        eyebrow="City directory"
        title="Taxi service across India and Nepal"
        description={`${cities.length} cities and destinations, from Gorakhpur and Lucknow to Kathmandu and Pokhara. Don't see your town? We cover many more — just ask.`}
      />
      <section className="section-y bg-sand">
        <div className="container-x">
          <CityDirectory
            items={cities.map((c) => ({ name: c.name, slug: c.slug, aliases: c.aliases, featured: c.isFeatured, state: c.state?.name ?? "Other", country: c.country.name }))}
          />
        </div>
      </section>
      <CtaBand phone={s.phone} whatsapp={s.whatsapp} />
    </>
  );
}
