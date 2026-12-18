import { CtaBand, PageHero, SectionHeading } from "@/components/site/blocks";
import { VehicleCard } from "@/components/site/cards";
import { Stagger, StaggerItem } from "@/components/site/motion";
import { VEHICLE_GROUPS } from "@/lib/constants";
import { getVehicleCategories } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { getSettings } from "@/lib/site";

import { STOCK } from "@/lib/stock-images";
export const revalidate = 300;

export async function generateMetadata() {
  return buildMetadata({
    title: "Our Fleet — Cars, SUVs, Tempo Travellers, Force Urbania & Buses",
    description: "Compare sedans, SUVs, Innova Crysta, Tempo Travellers, Force Urbania, mini buses and coaches. Seating, luggage and features for every group size.",
    path: "/fleet",
  });
}

const GROUP_COPY: Record<string, string> = {
  CAR: "Everyday comfort for individuals, couples and families of up to seven.",
  PREMIUM: "Luxury sedans, premium SUVs and refined vans for special occasions and VIP travel.",
  VAN: "Tempo Travellers, Force Traveller and Force Urbania for groups of 9 to 26.",
  BUS: "Mini buses and coaches for weddings, pilgrimages and large events.",
};

export default async function FleetPage() {
  const [vehicles, s] = await Promise.all([getVehicleCategories(), getSettings()]);
  return (
    <>
      <PageHero
        image={STOCK.jeepRoad}
        crumbs={[{ name: "Home", path: "/" }, { name: "Fleet", path: "/fleet" }]}
        eyebrow="Our fleet"
        title="Vehicles for every group size"
        description="Every vehicle comes with an experienced driver. Seating, luggage space and amenities vary by model and are confirmed with your quotation."
      >
        <nav aria-label="Vehicle groups" className="mt-8 flex flex-wrap gap-2">
          {VEHICLE_GROUPS.map((g) => (
            <a key={g.value} href={`#${g.value.toLowerCase()}`} className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/85 transition hover:border-saffron hover:text-saffron">
              {g.label}
            </a>
          ))}
        </nav>
      </PageHero>
      {VEHICLE_GROUPS.map((g, i) => {
        const list = vehicles.filter((v) => v.group === g.value);
        if (!list.length) return null;
        return (
          <section key={g.value} id={g.value.toLowerCase()} className={`scroll-mt-24 py-16 ${i % 2 ? "bg-white" : "bg-sand"}`}>
            <div className="container-x">
              <SectionHeading title={g.label} description={GROUP_COPY[g.value]} />
              <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {list.map((v) => (
                  <StaggerItem key={v.slug}>
                    <VehicleCard v={v} />
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        );
      })}
      <CtaBand phone={s.phone} whatsapp={s.whatsapp} title="Not sure which vehicle fits?" description="Tell us how many people and bags are travelling, and we will recommend the right vehicle — or combination of vehicles." />
    </>
  );
}
