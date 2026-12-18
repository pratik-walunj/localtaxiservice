import "server-only";
import { prisma } from "@/lib/db";

/** Find an active city by name or alias (case-insensitive), following canonical aliases. */
async function findCityId(text: string | null | undefined) {
  if (!text) return null;
  const q = text.split(",")[0].trim();
  if (!q) return null;
  const city = await prisma.city.findFirst({
    where: {
      isActive: true,
      OR: [{ name: { equals: q, mode: "insensitive" } }, { aliases: { has: q } }, { slug: q.toLowerCase().replace(/\s+/g, "-") }],
    },
    select: { id: true, canonicalCityId: true },
  });
  return city ? (city.canonicalCityId ?? city.id) : null;
}

/** The listed route between two typed places, if both are known cities and the route exists. */
export async function matchRouteId(pickup: string | null | undefined, drop: string | null | undefined) {
  const [fromCityId, toCityId] = await Promise.all([findCityId(pickup), findCityId(drop)]);
  if (!fromCityId || !toCityId) return null;
  const route = await prisma.route.findFirst({ where: { fromCityId, toCityId }, select: { id: true } });
  return route?.id ?? null;
}
