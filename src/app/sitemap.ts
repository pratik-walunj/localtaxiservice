import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";
import { isCityIndexable } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 3600;

/**
 * Only indexable pages are listed: city pages appear once they have unique
 * editorial content, and alias cities (e.g. Gurgaon → Gurugram) are excluded.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cities, routes, vehicles, services, pages, noindex] = await Promise.all([
    prisma.city.findMany({ select: { slug: true, intro: true, canonicalCityId: true, isActive: true, updatedAt: true, isFeatured: true } }),
    prisma.route.findMany({ where: { isActive: true }, select: { slug: true, updatedAt: true } }),
    prisma.vehicleCategory.findMany({ where: { isActive: true }, select: { slug: true, updatedAt: true } }),
    prisma.service.findMany({ where: { isActive: true }, select: { slug: true, updatedAt: true } }),
    prisma.contentPage.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
    prisma.seoEntry.findMany({ where: { noIndex: true }, select: { path: true } }),
  ]);
  const excluded = new Set(noindex.map((n) => n.path));
  const entry = (path: string, lastModified?: Date, priority = 0.6): MetadataRoute.Sitemap[number] => ({ url: absoluteUrl(path), lastModified, priority });

  const all: MetadataRoute.Sitemap = [
    entry("/", undefined, 1),
    entry("/nepal-taxi", undefined, 0.9),
    entry("/book", undefined, 0.8),
    entry("/fleet", undefined, 0.8),
    entry("/services", undefined, 0.8),
    entry("/routes", undefined, 0.8),
    entry("/taxi-service", undefined, 0.7),
    entry("/contact", undefined, 0.6),
    ...services.map((s) => entry(`/services/${s.slug}`, s.updatedAt, 0.8)),
    ...vehicles.map((v) => entry(`/fleet/${v.slug}`, v.updatedAt, 0.7)),
    ...routes.map((r) => entry(`/routes/${r.slug}`, r.updatedAt, 0.8)),
    ...cities.filter(isCityIndexable).map((c) => entry(`/taxi-service/${c.slug}`, c.updatedAt, c.isFeatured ? 0.8 : 0.6)),
    ...pages.map((p) => entry(`/${p.slug}`, p.updatedAt, 0.2)),
  ];
  return all.filter((e) => !excluded.has(new URL(e.url).pathname));
}
