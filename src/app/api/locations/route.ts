import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export type LocationSuggestion = {
  label: string; // value placed in the input
  sub: string; // secondary line (state, country, type)
  kind: "city" | "airport" | "station";
  slug?: string;
};

/**
 * Location autocomplete for the booking widget.
 * Matches city names and aliases (e.g. "Allahabad" → Prayagraj), airports
 * (name or IATA code) and railway stations (name or station code).
 */
export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 60);
  if (q.length < 1) return NextResponse.json({ results: [] });

  const prefix = `${q}%`;
  const word = `% ${q}%`;

  const [cities, airports, stations] = await Promise.all([
    prisma.$queryRaw<{ name: string; slug: string; state: string | null; country: string; matched_alias: string | null; canonical_name: string | null; canonical_slug: string | null }[]>`
      SELECT c.name, c.slug, s.name AS state, co.name AS country,
             (SELECT a FROM unnest(c.aliases) a WHERE a ILIKE ${prefix} LIMIT 1) AS matched_alias,
             cc.name AS canonical_name, cc.slug AS canonical_slug
      FROM "City" c
      JOIN "Country" co ON co.id = c."countryId"
      LEFT JOIN "State" s ON s.id = c."stateId"
      LEFT JOIN "City" cc ON cc.id = c."canonicalCityId"
      WHERE c."isActive" = true
        AND (c.name ILIKE ${prefix} OR c.name ILIKE ${word}
             OR EXISTS (SELECT 1 FROM unnest(c.aliases) a WHERE a ILIKE ${prefix}))
      ORDER BY (c.name ILIKE ${prefix}) DESC, c."isFeatured" DESC, c.name ASC
      LIMIT 8`,
    prisma.airport.findMany({
      where: {
        isActive: true,
        OR: [{ name: { contains: q, mode: "insensitive" } }, { iataCode: { equals: q.toUpperCase() } }, { city: { name: { startsWith: q, mode: "insensitive" } } }],
      },
      select: { name: true, iataCode: true, city: { select: { name: true } } },
      take: 3,
    }),
    prisma.railwayStation.findMany({
      where: {
        isActive: true,
        OR: [{ name: { contains: q, mode: "insensitive" } }, { code: { equals: q.toUpperCase() } }],
      },
      select: { name: true, code: true, city: { select: { name: true } } },
      take: 3,
    }),
  ]);

  const seen = new Set<string>();
  const results: LocationSuggestion[] = [];
  for (const c of cities) {
    // Alias records (e.g. "Gurgaon") resolve to their main city.
    const name = c.canonical_name ?? c.name;
    if (seen.has(name)) continue;
    seen.add(name);
    const alias = c.matched_alias && !c.name.toLowerCase().startsWith(q.toLowerCase()) ? ` · also “${c.matched_alias}”` : "";
    results.push({
      label: name,
      sub: [c.state, c.country].filter(Boolean).join(", ") + alias,
      kind: "city",
      slug: c.canonical_slug ?? c.slug,
    });
  }
  for (const a of airports) {
    results.push({ label: `${a.name}${a.iataCode ? ` (${a.iataCode})` : ""}`, sub: `Airport · ${a.city.name}`, kind: "airport" });
  }
  for (const s of stations) {
    results.push({ label: `${s.name}${s.code ? ` (${s.code})` : ""}`, sub: `Railway station · ${s.city.name}`, kind: "station" });
  }

  return NextResponse.json(
    { results: results.slice(0, 10) },
    { headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=3600" } },
  );
}
