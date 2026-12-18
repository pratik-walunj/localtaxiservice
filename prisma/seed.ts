/**
 * Idempotent seed. Safe to run repeatedly: records are matched by slug/code and
 * existing records are NOT overwritten, so edits made in the admin panel are
 * preserved. Run with `npm run db:seed`.
 */
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { airports, cities, countries, railwayStations, states } from "./seed-data/geography";
import { cityContent as coreContent } from "./seed-data/city-content";
import { upContent } from "./seed-data/city-content-up";
import { northwestContent } from "./seed-data/city-content-northwest";
import { moreContent } from "./seed-data/city-content-more";
import { services, vehicleCategories } from "./seed-data/fleet";
import { routes } from "./seed-data/routes";
import { defaultSettings, globalFaqs, legalPages, nepalFaqs } from "./seed-data/content";

const cityContent = { ...upContent, ...northwestContent, ...moreContent, ...coreContent };

const prisma = new PrismaClient({ adapter: new PrismaPg(process.env.DATABASE_URL!) });

async function main() {
  // Countries & states
  const countryIds: Record<string, string> = {};
  for (const c of countries) {
    const row = await prisma.country.upsert({ where: { code: c.code }, update: {}, create: c });
    countryIds[c.code] = row.id;
  }
  const stateIds: Record<string, string> = {};
  for (const [i, s] of states.entries()) {
    const row = await prisma.state.upsert({
      where: { slug: s.slug },
      update: {},
      create: { name: s.name, slug: s.slug, countryId: countryIds[s.country], sortOrder: i },
    });
    stateIds[s.slug] = row.id;
  }

  // Cities — two passes so canonical (alias) records can point at main records
  const cityIds: Record<string, string> = {};
  for (const [i, c] of cities.entries()) {
    const content = cityContent[c.slug];
    const row = await prisma.city.upsert({
      where: { slug: c.slug },
      update: {},
      create: {
        name: c.name,
        slug: c.slug,
        aliases: c.aliases ?? [],
        kind: c.kind ?? "CITY",
        countryId: countryIds[c.country],
        stateId: stateIds[c.state],
        isFeatured: c.featured ?? false,
        isNepalGateway: c.nepalGateway ?? false,
        sortOrder: i,
        ...(content
          ? {
              tagline: content.tagline,
              intro: content.intro,
              localServices: content.localServices,
              travelTips: content.travelTips,
              attractions: content.attractions,
              seoTitle: content.seoTitle,
              seoDescription: content.seoDescription,
            }
          : {}),
      },
    });
    cityIds[c.slug] = row.id;
  }
  for (const c of cities.filter((c) => c.canonical)) {
    await prisma.city.update({
      where: { slug: c.slug },
      data: { canonicalCityId: cityIds[c.canonical!] },
    });
  }

  // Fill content for existing cities that still have none. Never overwrites:
  // only cities whose intro is empty are touched, so admin edits are kept.
  for (const [slug, content] of Object.entries(cityContent)) {
    if (!cityIds[slug]) continue;
    await prisma.city.updateMany({
      where: { slug, OR: [{ intro: null }, { intro: "" }] },
      data: {
        tagline: content.tagline,
        intro: content.intro,
        localServices: content.localServices,
        travelTips: content.travelTips,
        attractions: content.attractions,
        seoTitle: content.seoTitle,
        seoDescription: content.seoDescription,
      },
    });
  }

  // City FAQs (only created alongside fresh city content)
  for (const [slug, content] of Object.entries(cityContent)) {
    if (!content.faqs?.length || !cityIds[slug]) continue;
    const existing = await prisma.faq.count({ where: { cityId: cityIds[slug] } });
    if (existing) continue;
    await prisma.faq.createMany({
      data: content.faqs.map((f, i) => ({
        question: f.q,
        answer: f.a,
        scope: "CITY" as const,
        cityId: cityIds[slug],
        sortOrder: i,
      })),
    });
  }

  for (const a of airports) {
    const existing = await prisma.airport.findFirst({ where: { name: a.name } });
    if (!existing)
      await prisma.airport.create({ data: { name: a.name, iataCode: a.iata || null, cityId: cityIds[a.city] } });
  }
  for (const s of railwayStations) {
    await prisma.railwayStation.upsert({
      where: { code: s.code },
      update: {},
      create: { name: s.name, code: s.code, cityId: cityIds[s.city] },
    });
  }

  // Fleet
  for (const [i, v] of vehicleCategories.entries()) {
    await prisma.vehicleCategory.upsert({
      where: { slug: v.slug },
      update: {},
      create: {
        name: v.name,
        slug: v.slug,
        group: v.group,
        bodyStyle: v.bodyStyle,
        seatsMin: v.seatsMin,
        seatsMax: v.seatsMax,
        luggageBags: v.luggageBags,
        acType: v.acType,
        features: v.features,
        exampleModels: v.exampleModels,
        shortDescription: v.shortDescription,
        description: v.description,
        idealFor: v.idealFor,
        isFeatured: v.featured ?? false,
        sortOrder: i,
      },
    });
  }

  // Services
  for (const [i, s] of services.entries()) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: {
        slug: s.slug,
        title: s.title,
        icon: s.icon,
        shortDescription: s.shortDescription,
        body: s.body,
        benefits: s.benefits,
        journeyType: s.journeyType,
        isFeatured: s.featured ?? false,
        sortOrder: i,
        seoTitle: s.seoTitle,
        seoDescription: s.seoDescription,
      },
    });
  }

  // Routes
  for (const [i, r] of routes.entries()) {
    const slug = r.slug ?? `${r.from}-to-${r.to}-taxi`;
    const exists = await prisma.route.findUnique({ where: { slug } });
    if (exists) continue;
    const route = await prisma.route.create({
      data: {
        slug,
        fromCityId: cityIds[r.from],
        toCityId: cityIds[r.to],
        distanceKm: r.distanceKm,
        durationText: r.durationText,
        isCrossBorder: r.crossBorder ?? false,
        borderCrossing: r.borderCrossing,
        summary: r.summary,
        description: r.description,
        highlights: r.highlights,
        isPopular: r.popular ?? false,
        sortOrder: i,
        seoTitle: r.seoTitle,
        seoDescription: r.seoDescription,
      },
    });
    if (r.faqs?.length) {
      await prisma.faq.createMany({
        data: r.faqs.map((f, j) => ({ question: f.q, answer: f.a, scope: "ROUTE" as const, routeId: route.id, sortOrder: j })),
      });
    }
  }

  // FAQs
  if ((await prisma.faq.count({ where: { scope: "GLOBAL" } })) === 0) {
    await prisma.faq.createMany({
      data: globalFaqs.map((f, i) => ({ question: f.q, answer: f.a, scope: "GLOBAL" as const, sortOrder: i })),
    });
  }
  if ((await prisma.faq.count({ where: { scope: "NEPAL" } })) === 0) {
    await prisma.faq.createMany({
      data: nepalFaqs.map((f, i) => ({ question: f.q, answer: f.a, scope: "NEPAL" as const, sortOrder: i })),
    });
  }

  // Content pages & settings
  for (const p of legalPages) {
    await prisma.contentPage.upsert({ where: { slug: p.slug }, update: {}, create: p });
  }
  await prisma.siteSettings.upsert({ where: { id: "default" }, update: {}, create: { id: "default", ...defaultSettings } });

  // First admin user
  const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    if (password.length < 10) throw new Error("ADMIN_PASSWORD must be at least 10 characters");
    const existing = await prisma.adminUser.findUnique({ where: { email } });
    if (!existing) {
      await prisma.adminUser.create({
        data: { email, name: "Administrator", role: "OWNER", passwordHash: await bcrypt.hash(password, 12) },
      });
      console.log(`Created admin user ${email}`);
    }
  } else {
    console.warn("ADMIN_EMAIL / ADMIN_PASSWORD not set — no admin user created.");
  }

  const counts = await Promise.all([
    prisma.city.count(),
    prisma.vehicleCategory.count(),
    prisma.route.count(),
    prisma.service.count(),
    prisma.faq.count(),
  ]);
  console.log(`Seed complete: ${counts[0]} locations, ${counts[1]} vehicle categories, ${counts[2]} routes, ${counts[3]} services, ${counts[4]} FAQs.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
