import "server-only";
import { cache } from "react";
import { prisma } from "@/lib/db";
import type { Prisma } from "@/generated/prisma/client";
import { cityPhoto, servicePhoto, vehiclePhoto, withFallback } from "@/lib/stock-images";

/** Decimal → number (for passing to client components). */
export const num = (d: Prisma.Decimal | null | undefined) => (d === null || d === undefined ? null : Number(d));

/** A city page is indexable only when it has substantial unique content. */
export const isCityIndexable = (c: { intro: string | null; canonicalCityId: string | null; isActive: boolean }) =>
  c.isActive && !c.canonicalCityId && (c.intro?.trim().length ?? 0) >= 200;

// ───────── Vehicles ─────────

export const getVehicleCategories = cache(async () => {
  const rows = await prisma.vehicleCategory.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  return rows.map(serializeCategory);
});

export function serializeCategory(c: Prisma.VehicleCategoryGetPayload<object>) {
  const img = withFallback({ imageUrl: c.imageUrl, imageAlt: c.imageAlt }, vehiclePhoto(c));
  return {
    id: c.id,
    name: c.name,
    slug: c.slug,
    group: c.group,
    bodyStyle: c.bodyStyle,
    seatsMin: c.seatsMin,
    seatsMax: c.seatsMax,
    luggageBags: c.luggageBags,
    acType: c.acType,
    features: c.features,
    exampleModels: c.exampleModels,
    shortDescription: c.shortDescription,
    description: c.description,
    idealFor: c.idealFor,
    imageUrl: img.imageUrl,
    imageAlt: img.imageAlt,
    /** True when a stock photo stands in for the business's own vehicle photo. */
    imageRepresentative: img.imageRepresentative,
    // Only expose a price when the business has verified it.
    startingPrice: c.priceVerified ? num(c.startingPrice) : null,
    priceUnit: c.priceVerified ? c.priceUnit : null,
    isFeatured: c.isFeatured,
    seoTitle: c.seoTitle,
    seoDescription: c.seoDescription,
  };
}

export type VehicleCategoryDTO = ReturnType<typeof serializeCategory>;

export const getVehicleCategory = cache(async (slug: string) => {
  const c = await prisma.vehicleCategory.findFirst({
    where: { slug, isActive: true },
    include: {
      vehicles: { where: { isActive: true, showOnWebsite: true }, orderBy: { name: "asc" } },
    },
  });
  if (!c) return null;
  return {
    ...serializeCategory(c),
    vehicles: c.vehicles.map((v) => ({
      id: v.id,
      name: v.name,
      seats: v.seats,
      luggageBags: v.luggageBags,
      acType: v.acType,
      features: v.features,
      imageUrl: v.imageUrl,
      imageAlt: v.imageAlt,
      modelYear: v.modelYear,
      nepalPermitEligible: v.nepalPermitEligible,
    })),
  };
});

// ───────── Prices (verified only) ─────────

const verifiedPrice = { isVerified: true, isActive: true } as const;

export async function getVerifiedPrices(where: Prisma.RoutePriceWhereInput) {
  const rows = await prisma.routePrice.findMany({
    where: { ...where, ...verifiedPrice, vehicleCategory: { isActive: true } },
    include: { vehicleCategory: { select: { name: true, slug: true, seatsMax: true, sortOrder: true } } },
    orderBy: [{ vehicleCategory: { sortOrder: "asc" } }],
  });
  return rows.map((p) => ({
    id: p.id,
    label: p.label,
    vehicle: p.vehicleCategory,
    journeyType: p.journeyType,
    pricingType: p.pricingType,
    fixedFare: num(p.fixedFare),
    perKmRate: num(p.perKmRate),
    minKmPerDay: p.minKmPerDay,
    driverAllowancePerDay: num(p.driverAllowancePerDay),
    tollIncluded: p.tollIncluded,
    tollCharges: num(p.tollCharges),
    parkingIncluded: p.parkingIncluded,
    parkingCharges: num(p.parkingCharges),
    stateTaxIncluded: p.stateTaxIncluded,
    stateTaxCharges: num(p.stateTaxCharges),
    crossBorderCharges: num(p.crossBorderCharges),
    currency: p.currency,
    notes: p.notes,
  }));
}

export type PriceDTO = Awaited<ReturnType<typeof getVerifiedPrices>>[number];

// ───────── Routes ─────────

const routeCard = {
  id: true,
  slug: true,
  distanceKm: true,
  durationText: true,
  isCrossBorder: true,
  summary: true,
  fromCity: { select: { name: true, slug: true } },
  toCity: { select: { name: true, slug: true, country: { select: { code: true } } } },
} satisfies Prisma.RouteSelect;

export type RouteCardDTO = Prisma.RouteGetPayload<{ select: typeof routeCard }>;

export const getPopularRoutes = cache(async (limit = 24) =>
  prisma.route.findMany({
    where: { isActive: true, isPopular: true },
    select: routeCard,
    orderBy: [{ sortOrder: "asc" }],
    take: limit,
  }),
);

export const getAllRoutes = cache(async () =>
  prisma.route.findMany({ where: { isActive: true }, select: routeCard, orderBy: [{ sortOrder: "asc" }] }),
);

export async function getRoutesForCity(cityId: string) {
  const [from, to] = await Promise.all([
    prisma.route.findMany({ where: { isActive: true, fromCityId: cityId }, select: routeCard, orderBy: { sortOrder: "asc" } }),
    prisma.route.findMany({ where: { isActive: true, toCityId: cityId }, select: routeCard, orderBy: { sortOrder: "asc" } }),
  ]);
  return { from, to };
}

export const getRoute = cache(async (slug: string) =>
  prisma.route.findFirst({
    where: { slug, isActive: true },
    include: {
      fromCity: { include: { country: true, state: true, airports: { where: { isActive: true } }, railwayStations: { where: { isActive: true } } } },
      toCity: { include: { country: true, state: true } },
      faqs: { where: { isActive: true }, orderBy: { sortOrder: "asc" } },
    },
  }),
);

// ───────── Cities ─────────

export const getCity = cache(async (slug: string) => {
  const c = await prisma.city.findUnique({
    where: { slug },
    include: {
      country: true,
      state: true,
      canonicalCity: { select: { slug: true } },
      airports: { where: { isActive: true }, orderBy: { name: "asc" } },
      railwayStations: { where: { isActive: true }, orderBy: { name: "asc" } },
      faqs: { where: { isActive: true }, orderBy: { sortOrder: "asc" } },
    },
  });
  return c ? withFallback(c, cityPhoto(c.slug, c.country.code)) : null;
});

export const getCityDirectory = cache(async () =>
  prisma.city.findMany({
    where: { isActive: true, canonicalCityId: null },
    select: {
      id: true,
      name: true,
      slug: true,
      kind: true,
      isFeatured: true,
      intro: true,
      canonicalCityId: true,
      isActive: true,
      tagline: true,
      country: { select: { code: true, name: true } },
      state: { select: { name: true, slug: true, sortOrder: true } },
    },
    orderBy: [{ name: "asc" }],
  }),
);

export const getFeaturedCities = cache(async () =>
  prisma.city.findMany({
    where: { isActive: true, isFeatured: true, canonicalCityId: null, country: { code: "IN" } },
    select: { name: true, slug: true, tagline: true, kind: true, imageUrl: true, imageAlt: true },
    orderBy: [{ sortOrder: "asc" }],
  }).then((rows) => rows.map((c) => withFallback(c, cityPhoto(c.slug, "IN")))),
);

export const NEPAL_DESTINATION_ORDER = [
  "kathmandu",
  "pokhara",
  "muktinath",
  "lumbini",
  "janakpur",
  "chitwan",
  "bhairahawa",
  "butwal",
  "birgunj",
  "manakamana",
  "pashupatinath",
];

export const getNepalDestinations = cache(async () => {
  const rows = await prisma.city.findMany({
    where: { isActive: true, canonicalCityId: null, country: { code: "NP" } },
    select: { name: true, slug: true, tagline: true, kind: true, imageUrl: true, imageAlt: true, isFeatured: true, sortOrder: true },
  });
  const rank = (s: string) => {
    const i = NEPAL_DESTINATION_ORDER.indexOf(s);
    return i === -1 ? 999 : i;
  };
  return rows.sort((a, b) => rank(a.slug) - rank(b.slug) || a.sortOrder - b.sortOrder).map((c) => withFallback(c, cityPhoto(c.slug, "NP")));
});

/** Nearby/related cities in the same state, for internal linking. */
export async function getRelatedCities(cityId: string, stateId: string | null, take = 8) {
  if (!stateId) return [];
  return prisma.city.findMany({
    where: { stateId, id: { not: cityId }, isActive: true, canonicalCityId: null },
    select: { name: true, slug: true },
    orderBy: [{ isFeatured: "desc" }, { name: "asc" }],
    take,
  });
}

/** Every indexable Indian city page, A–Z, for the "Taxi service in other cities" link grid. */
export const getCityLinks = cache(async (countryCode: "IN" | "NP" = "IN") => {
  const rows = await prisma.city.findMany({
    where: { isActive: true, canonicalCityId: null, country: { code: countryCode } },
    select: { name: true, slug: true, intro: true, canonicalCityId: true, isActive: true },
    orderBy: { name: "asc" },
  });
  return rows.filter(isCityIndexable).map(({ name, slug }) => ({ name, slug }));
});

// ───────── Content ─────────

export const getServices = cache(async () =>
  (await prisma.service.findMany({ where: { isActive: true }, orderBy: [{ sortOrder: "asc" }] })).map((s) => ({ ...s, photo: servicePhoto(s.slug) })),
);

export const getService = cache(async (slug: string) =>
  prisma.service.findFirst({
    where: { slug, isActive: true },
    include: { faqs: { where: { isActive: true }, orderBy: { sortOrder: "asc" } } },
  }),
);

export const getFaqs = cache(async (scope: "GLOBAL" | "NEPAL") =>
  prisma.faq.findMany({ where: { scope, isActive: true }, orderBy: { sortOrder: "asc" } }),
);

export const getTestimonials = cache(async () =>
  prisma.testimonial.findMany({ where: { isPublished: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }], take: 9 }),
);

export const getContentPage = cache(async (slug: string) =>
  prisma.contentPage.findFirst({ where: { slug, isPublished: true } }),
);

export const getSeoEntry = cache(async (path: string) => prisma.seoEntry.findUnique({ where: { path } }));

export const getCounts = cache(async () => {
  const [locations, vehicles, routes] = await Promise.all([
    prisma.city.count({ where: { isActive: true, canonicalCityId: null } }),
    prisma.vehicleCategory.count({ where: { isActive: true } }),
    prisma.route.count({ where: { isActive: true } }),
  ]);
  return { locations, vehicles, routes };
});
