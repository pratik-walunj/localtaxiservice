import "server-only";
import type { BuilderInitial } from "@/components/admin/quotation-builder";
import { getVehicleCategories } from "@/lib/data";
import { prisma } from "@/lib/db";
import type { VehicleOption } from "@/lib/quotation-math";
import { formatPhone } from "@/lib/format";
import { getQuotationBusiness, type QuotationView } from "@/lib/quotations";

const ymd = (d: Date | null | undefined) => (d ? d.toISOString().slice(0, 10) : "");
const istPlusDays = (days: number) => new Date(Date.now() + 5.5 * 3600 * 1000 + days * 86400000).toISOString().slice(0, 10);

const n = (d: { toString(): string } | null) => (d === null ? null : Number(d.toString()));

/**
 * Vehicles for the builder's picker, each with its verified tariffs: route-specific
 * prices for the matched route (if any) and general tariffs. Unverified prices are never sent.
 */
export async function vehicleOptions(routeId: string | null): Promise<VehicleOption[]> {
  const [cats, prices, route] = await Promise.all([
    getVehicleCategories(),
    prisma.routePrice.findMany({
      where: { isVerified: true, isActive: true, OR: [{ routeId: null }, ...(routeId ? [{ routeId }] : [])] },
      orderBy: [{ routeId: { sort: "asc", nulls: "last" } }, { createdAt: "asc" }],
    }),
    routeId ? prisma.route.findUnique({ where: { id: routeId }, select: { fromCity: { select: { name: true } }, toCity: { select: { name: true } } } }) : null,
  ]);
  const routeName = route ? `${route.fromCity.name} → ${route.toCity.name}` : null;
  return cats.map((c) => ({
    id: c.id,
    name: c.name,
    seatsMax: c.seatsMax,
    acType: c.acType,
    luggageBags: c.luggageBags,
    features: c.features,
    imageUrl: c.imageUrl,
    imageAlt: c.imageAlt,
    imageRepresentative: c.imageRepresentative,
    tariffs: prices
      .filter((p) => p.vehicleCategoryId === c.id)
      .map((p) => ({
        id: p.id,
        label: p.label || (p.routeId ? `${routeName ?? "Route"} fare` : p.pricingType === "PER_KM" ? "Per-km tariff" : "Package fare"),
        scope: p.routeId ? ("route" as const) : ("general" as const),
        journeyType: p.journeyType,
        pricingType: p.pricingType,
        fixedFare: n(p.fixedFare),
        perKmRate: n(p.perKmRate),
        minKmPerDay: p.minKmPerDay,
        driverAllowancePerDay: n(p.driverAllowancePerDay),
        tollIncluded: p.tollIncluded,
        tollCharges: n(p.tollCharges),
        parkingIncluded: p.parkingIncluded,
        parkingCharges: n(p.parkingCharges),
        stateTaxIncluded: p.stateTaxIncluded,
        stateTaxCharges: n(p.stateTaxCharges),
        crossBorderCharges: n(p.crossBorderCharges),
        notes: p.notes,
      })),
  }));
}

/** Starting values for a new quotation, prefilled from an enquiry when given. */
export async function initialFromEnquiry(enquiryId: string | null): Promise<BuilderInitial | null> {
  const biz = await getQuotationBusiness();
  const base: BuilderInitial = {
    customerName: "",
    customerMobile: "",
    customerEmail: "",
    journeyType: "ONE_WAY",
    pickupLocation: "",
    dropLocation: "",
    pickupDate: istPlusDays(1),
    pickupTime: "",
    returnDate: "",
    passengers: 1,
    vehicles: [],
    itinerary: "",
    items: [],
    discount: 0,
    taxLabel: "",
    taxRate: 0,
    advanceAmount: "",
    inclusions: ["Vehicle with experienced driver", "Fuel charges"],
    exclusions: ["Toll charges", "Parking charges", "Interstate permit / state tax"],
    notes: "",
    terms: biz.defaultTerms,
    validUntil: istPlusDays(biz.validityDays),
  };
  if (!enquiryId) return base;
  const e = await prisma.enquiry.findUnique({ where: { id: enquiryId }, include: { vehicleCategory: { select: { name: true, seatsMax: true } } } });
  if (!e) return null;
  return {
    ...base,
    customerName: e.name,
    customerMobile: formatPhone(e.mobile) ?? e.mobile,
    customerEmail: e.email ?? "",
    journeyType: e.journeyType,
    pickupLocation: e.pickupLocation,
    dropLocation: e.dropLocation ?? "",
    pickupDate: ymd(e.pickupDate),
    pickupTime: e.pickupTime ?? "",
    returnDate: ymd(e.returnDate),
    passengers: e.passengers,
    // Enough of the requested vehicle to seat everyone (e.g. 12 people in 7-seaters → 2).
    vehicles: e.vehicleCategory
      ? [{ categoryId: e.vehicleCategoryId, name: e.vehicleCategory.name, quantity: Math.max(1, Math.ceil(e.passengers / Math.max(1, e.vehicleCategory.seatsMax))) }]
      : e.vehiclePreference
        ? [{ categoryId: null, name: e.vehiclePreference, quantity: 1 }]
        : [],
    itinerary: e.specialRequirements ? `Customer request: ${e.specialRequirements}` : "",
    exclusions: e.journeyType === "NEPAL_TRAVEL" ? [...base.exclusions, "Nepal vehicle permit & border charges"] : base.exclusions,
  };
}

/** Builder values for editing an existing quotation. */
export function initialFromQuotation(q: QuotationView): BuilderInitial {
  return {
    customerName: q.customerName,
    customerMobile: formatPhone(q.customerMobile) ?? q.customerMobile,
    customerEmail: q.customerEmail ?? "",
    journeyType: q.journeyType,
    pickupLocation: q.pickupLocation,
    dropLocation: q.dropLocation ?? "",
    pickupDate: ymd(q.pickupDate),
    pickupTime: q.pickupTime ?? "",
    returnDate: ymd(q.returnDate),
    passengers: q.passengers,
    vehicles: q.vehicles.map((v) => ({ categoryId: v.vehicleCategoryId, name: v.name, quantity: v.quantity })),
    itinerary: q.itinerary ?? "",
    items: q.items.map((i) => ({ description: i.description, quantity: i.quantity, unit: i.unit ?? "", rate: i.rate })),
    discount: q.discount,
    taxLabel: q.taxLabel ?? "",
    taxRate: q.taxRate,
    advanceAmount: q.advanceAmount === null ? "" : String(q.advanceAmount),
    inclusions: q.inclusions,
    exclusions: q.exclusions,
    notes: q.notes ?? "",
    terms: q.terms ?? "",
    validUntil: ymd(q.validUntil),
  };
}
