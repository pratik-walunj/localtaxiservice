import { CtaBand, PageHero, SectionHeading } from "@/components/site/blocks";
import { RouteCard } from "@/components/site/cards";
import { Stagger, StaggerItem } from "@/components/site/motion";
import { getAllRoutes } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { getSettings } from "@/lib/site";

import { STOCK } from "@/lib/stock-images";
export const revalidate = 300;

export async function generateMetadata() {
  return buildMetadata({
    title: "Popular Taxi Routes — Gorakhpur, Lucknow, Varanasi & Nepal",
    description: "One-way and round-trip taxi routes including Gorakhpur to Kathmandu, Pokhara, Lumbini, Ayodhya, Lucknow and Varanasi, plus Delhi to Nepal.",
    path: "/routes",
  });
}

export default async function RoutesPage() {
  const [routes, s] = await Promise.all([getAllRoutes(), getSettings()]);
  const byOrigin = new Map<string, typeof routes>();
  for (const r of routes) byOrigin.set(r.fromCity.name, [...(byOrigin.get(r.fromCity.name) ?? []), r]);
  return (
    <>
      <PageHero
        image={STOCK.heroAlt}
        crumbs={[{ name: "Home", path: "/" }, { name: "Routes", path: "/routes" }]}
        eyebrow="Routes"
        title="Popular taxi routes"
        description="Intercity and cross-border journeys we run regularly. Distances and durations are approximate and depend on road, weather and border conditions."
      />
      {[...byOrigin.entries()].map(([origin, list], i) => (
        <section key={origin} className={`py-14 ${i % 2 ? "bg-white" : "bg-sand"}`}>
          <div className="container-x">
            <SectionHeading title={`From ${origin}`} />
            <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.map((r) => <StaggerItem key={r.slug}><RouteCard r={r} /></StaggerItem>)}
            </Stagger>
          </div>
        </section>
      ))}
      <CtaBand phone={s.phone} whatsapp={s.whatsapp} title="Travelling a different route?" description="We cover hundreds of cities across India and Nepal. Tell us your route and we will quote for it." />
    </>
  );
}
