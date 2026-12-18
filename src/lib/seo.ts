import "server-only";
import type { Metadata } from "next";
import { getSeoEntry } from "@/lib/data";
import { absoluteUrl, getSettings, SITE_URL } from "@/lib/site";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  noIndex?: boolean;
  /** Use the title exactly, without the brand suffix template. */
  absoluteTitle?: boolean;
};

/**
 * Builds page metadata with canonical URL, Open Graph and Twitter tags.
 * Admin-defined SeoEntry overrides (by path) take precedence.
 */
export async function buildMetadata(input: MetaInput): Promise<Metadata> {
  const [override, settings] = await Promise.all([getSeoEntry(input.path), getSettings()]);
  const title = override?.title || input.title;
  const description = override?.description || input.description;
  const image = override?.ogImageUrl || input.image || settings.ogImageUrl || undefined;
  const noIndex = override?.noIndex || input.noIndex;
  const url = absoluteUrl(input.path);

  return {
    title: input.absoluteTitle || override?.title ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: settings.businessName,
      locale: "en_IN",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

// ───────── JSON-LD ─────────

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** FAQPage schema — only ever pass FAQs that are visibly rendered on the page. */
export function faqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export async function organizationSchema() {
  const s = await getSettings();
  const sameAs = Object.values(s.socials).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: s.businessName,
    url: SITE_URL,
    logo: absoluteUrl("/icon.svg"),
    ...(s.phone ? { telephone: s.phone } : {}),
    ...(s.email ? { email: s.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/**
 * LocalBusiness (TaxiService) schema. Emitted only when the admin has
 * confirmed the address and phone are accurate (showLocalBusinessSchema).
 */
export async function localBusinessSchema() {
  const s = await getSettings();
  if (!s.showLocalBusinessSchema || !s.phone || !s.addressLine) return null;
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "TaxiService"],
    "@id": `${SITE_URL}/#business`,
    name: s.businessName,
    url: SITE_URL,
    telephone: s.phone,
    ...(s.email ? { email: s.email } : {}),
    image: s.ogImageUrl || absoluteUrl("/opengraph-image"),
    address: {
      "@type": "PostalAddress",
      streetAddress: s.addressLine,
      addressLocality: s.city ?? undefined,
      addressRegion: s.state ?? undefined,
      postalCode: s.postalCode ?? undefined,
      addressCountry: s.country,
    },
    ...(s.latitude && s.longitude ? { geo: { "@type": "GeoCoordinates", latitude: s.latitude, longitude: s.longitude } } : {}),
    ...(s.openingHours ? { openingHours: s.openingHours } : {}),
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "Nepal" },
    ],
  };
}

/** Service schema for a taxi service in a city or along a route. */
export async function taxiServiceSchema(opts: { name: string; description: string; path: string; areaServed: string[] }) {
  const s = await getSettings();
  return {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { "@id": `${SITE_URL}/#organization`, "@type": "Organization", name: s.businessName },
    areaServed: opts.areaServed.map((name) => ({ "@type": "Place", name })),
  };
}

/** WebSite entity, emitted once site-wide so search and AI engines can tie every page to one publisher. */
export async function websiteSchema() {
  const s = await getSettings();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: s.businessName,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

/**
 * WebPage entity with freshness (dateModified) and what the page is about.
 * Helps search and AI answer engines judge recency and topic.
 */
export function webPageSchema(opts: {
  path: string;
  name: string;
  description: string;
  dateModified?: Date | null;
  datePublished?: Date | null;
  about?: Record<string, unknown>;
  image?: string | null;
}) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    ...(opts.datePublished ? { datePublished: opts.datePublished.toISOString() } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified.toISOString() } : {}),
    ...(opts.about ? { about: opts.about } : {}),
    ...(opts.image ? { primaryImageOfPage: { "@type": "ImageObject", url: opts.image.startsWith("http") ? opts.image : absoluteUrl(opts.image) } } : {}),
  };
}

/** A city/place entity with its region and notable attractions (only names already shown on the page). */
export function placeSchema(opts: {
  name: string;
  region?: string | null;
  country: string;
  attractions?: string[];
  latitude?: number | null;
  longitude?: number | null;
}) {
  return {
    "@type": opts.attractions?.length ? ["City", "TouristDestination"] : "City",
    name: opts.name,
    containedInPlace: opts.region
      ? { "@type": "AdministrativeArea", name: opts.region, containedInPlace: { "@type": "Country", name: opts.country } }
      : { "@type": "Country", name: opts.country },
    ...(opts.latitude && opts.longitude ? { geo: { "@type": "GeoCoordinates", latitude: opts.latitude, longitude: opts.longitude } } : {}),
    ...(opts.attractions?.length
      ? { includesAttraction: opts.attractions.map((name) => ({ "@type": "TouristAttraction", name })) }
      : {}),
  };
}
