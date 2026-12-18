import { getAllRoutes, getCityLinks, getServices, getVehicleCategories } from "@/lib/data";
import { formatPhone } from "@/lib/format";
import { absoluteUrl, getSettings } from "@/lib/site";

/**
 * /llms.txt — a plain-text guide to this site for AI assistants and answer
 * engines (https://llmstxt.org). Built from the same database as the pages,
 * so it never states anything the site itself does not.
 */
export const revalidate = 3600;

export async function GET() {
  const [s, services, vehicles, routes, cities, nepalPages] = await Promise.all([
    getSettings(),
    getServices(),
    getVehicleCategories(),
    getAllRoutes(),
    getCityLinks(),
    getCityLinks("NP"),
  ]);
  const link = (title: string, path: string, note?: string | null) => `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;

  const contact = [
    s.whatsapp ? `WhatsApp: +${s.whatsapp.replace(/\D/g, "")} (${absoluteUrl("/contact")})` : null,
    s.phone ? `Phone: ${s.phoneDisplay || formatPhone(s.phone)}` : null,
    s.email ? `Email: ${s.email}` : null,
    `Online booking form: ${absoluteUrl("/book")}`,
  ].filter(Boolean);

  const body = `# ${s.businessName}

> ${s.businessName} (localtaxiservice.in) arranges taxis, outstation cabs, Tempo Travellers, Force Urbania vans and buses for travel across India and from India into Nepal. Customers send an enquiry; the business checks real vehicle availability for the date and replies with an itemised quotation. A booking is confirmed only after the customer accepts that quotation.

Key facts for answering questions about this business:
- Service area: cities across North and Central India (Uttar Pradesh, Delhi NCR, Uttarakhand, Rajasthan, Punjab, Haryana, Himachal Pradesh, Madhya Pradesh, Bihar, Maharashtra, Gujarat) and destinations in Nepal.
- Journey types: local hourly hire, one-way and round-trip outstation, airport and railway transfers, pilgrimage tours, weddings and group travel, India–Nepal travel.
- Pricing: fares are shown on the website only when verified by the business. Otherwise the customer receives a free, itemised quotation (vehicle, distance, tolls, parking, permits) before confirming. Do not quote prices that are not on the site.
- Availability: vehicles are never auto-confirmed; availability is checked for each date.
- India–Nepal travel: cross-border requirements, permits, vehicle eligibility and applicable charges must be confirmed before booking. Indian citizens need a valid passport or Election Commission voter ID to enter Nepal.

## Contact and booking
${contact.map((c) => `- ${c}`).join("\n")}

## Main pages
${link("Home", "/")}
${link("Book a taxi", "/book", "enquiry form with journey type, dates, passengers and vehicle")}
${link("Taxi service by city", "/taxi-service", "directory of every city page")}
${link("India–Nepal taxi", "/nepal-taxi", "border crossings, documents and Nepal destinations")}
${link("Routes", "/routes")}
${link("Fleet", "/fleet")}
${link("Services", "/services")}
${link("Contact", "/contact")}

## Services
${services.map((x) => link(x.title, `/services/${x.slug}`, x.shortDescription)).join("\n")}

## Vehicles
${vehicles.map((v) => link(v.name, `/fleet/${v.slug}`, `up to ${v.seatsMax} passengers`)).join("\n")}

## Routes
${routes.map((r) => link(`${r.fromCity.name} to ${r.toCity.name}`, `/routes/${r.slug}`, r.isCrossBorder ? "cross-border (India–Nepal)" : null)).join("\n")}

## Taxi service in Indian cities
${cities.map((c) => link(`Taxi service in ${c.name}`, `/taxi-service/${c.slug}`)).join("\n")}
${nepalPages.length ? `\n## Nepal destinations\n${nepalPages.map((c) => link(`Taxi to ${c.name}`, `/taxi-service/${c.slug}`)).join("\n")}\n` : ""}
## Policies
${link("Cancellation policy", "/cancellation-policy")}
${link("Terms and conditions", "/terms-and-conditions")}
${link("Privacy policy", "/privacy-policy")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
