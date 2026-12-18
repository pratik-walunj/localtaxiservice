import { PageHero } from "@/components/site/blocks";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { getVehicleCategories } from "@/lib/data";
import { JOURNEY_TYPE_VALUES, type JourneyTypeValue } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { getSettings } from "@/lib/site";

import { STOCK } from "@/lib/stock-images";
export async function generateMetadata() {
  return buildMetadata({
    title: "Book a Taxi, Tempo Traveller or Bus — Get a Free Quote",
    description: "Request a free quotation for local taxis, outstation cabs, Nepal travel, Tempo Travellers, Force Urbania and buses. Enquiry ID issued instantly.",
    path: "/book",
  });
}

const str = (v: string | string[] | undefined) => (typeof v === "string" ? v.slice(0, 120) : undefined);

export default async function BookPage({ searchParams }: PageProps<"/book">) {
  const sp = await searchParams;
  const [vehicles, s] = await Promise.all([getVehicleCategories(), getSettings()]);
  const type = str(sp.type);
  const journeyType = JOURNEY_TYPE_VALUES.includes(type as JourneyTypeValue) ? (type as JourneyTypeValue) : undefined;
  const vehicle = str(sp.vehicle);

  return (
    <>
      <PageHero
        image={STOCK.hero}
        crumbs={[{ name: "Home", path: "/" }, { name: "Book a ride", path: "/book" }]}
        eyebrow="Free quotation"
        title="Tell us about your journey"
        description="Share your route, date and group size. We will confirm vehicle availability and send an itemised quotation — no payment needed to enquire."
      />
      <section className="bg-sand py-10 sm:py-14">
        <div className="container-x">
          <EnquiryForm
            vehicles={vehicles.map((v) => ({
              slug: v.slug, name: v.name, group: v.group, bodyStyle: v.bodyStyle, seatsMin: v.seatsMin, seatsMax: v.seatsMax,
              luggageBags: v.luggageBags, imageUrl: v.imageUrl, imageAlt: v.imageAlt,
            }))}
            whatsapp={s.whatsapp}
            phone={s.phone}
            defaults={{
              pickupLocation: str(sp.pickup) ?? "",
              dropLocation: str(sp.drop) ?? "",
              journeyType: journeyType ?? "ONE_WAY",
              pickupDate: /^\d{4}-\d{2}-\d{2}$/.test(str(sp.date) ?? "") ? str(sp.date) : "",
              returnDate: /^\d{4}-\d{2}-\d{2}$/.test(str(sp.return) ?? "") ? str(sp.return) : "",
              pickupTime: /^\d{2}:\d{2}$/.test(str(sp.time) ?? "") ? str(sp.time) : "",
              passengers: /^\d{1,3}$/.test(str(sp.pax) ?? "") ? str(sp.pax) : "2",
              vehicleCategory: vehicles.some((v) => v.slug === vehicle) ? vehicle : "",
            }}
          />
        </div>
      </section>
    </>
  );
}
