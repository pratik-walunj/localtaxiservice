import "server-only";
import { cache } from "react";
import { prisma } from "@/lib/db";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://localtaxiservice.in").replace(/\/$/, "");

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export type PublicSettings = Awaited<ReturnType<typeof getSettings>>;

/** Site settings singleton. Falls back to safe defaults if not seeded yet. */
export const getSettings = cache(async () => {
  const s = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  return {
    businessName: s?.businessName ?? "Local Taxi Service",
    legalName: s?.legalName ?? null,
    phone: s?.phone ?? "",
    phoneDisplay: s?.phoneDisplay || null,
    whatsapp: s?.whatsapp ?? "",
    email: s?.email ?? null,
    addressLine: s?.addressLine ?? null,
    city: s?.city ?? null,
    state: s?.state ?? null,
    postalCode: s?.postalCode ?? null,
    country: s?.country ?? "IN",
    latitude: s?.latitude ?? null,
    longitude: s?.longitude ?? null,
    openingHours: s?.openingHours ?? null,
    announcement: s?.announcement ?? null,
    heroEyebrow: s?.heroEyebrow ?? null,
    heroHeadline: s?.heroHeadline ?? "Your Journey, Our Responsibility.",
    heroSubtext:
      s?.heroSubtext ??
      "Book reliable local taxis, outstation cabs, luxury cars, Tempo Travellers, Force Urbania and buses across India and Nepal.",
    heroImageUrl: s?.heroImageUrl ?? null,
    heroImageAlt: s?.heroImageAlt ?? null,
    aboutText: s?.aboutText ?? null,
    nepalHeadline: s?.nepalHeadline ?? "Explore Nepal Comfortably. Travel Without Worries.",
    nepalIntro: s?.nepalIntro ?? null,
    nepalAdvisory: s?.nepalAdvisory ?? null,
    socials: {
      facebook: s?.facebookUrl ?? null,
      instagram: s?.instagramUrl ?? null,
      youtube: s?.youtubeUrl ?? null,
      x: s?.xUrl ?? null,
      linkedin: s?.linkedinUrl ?? null,
      google: s?.googleBusinessUrl ?? null,
    },
    defaultSeoTitle: s?.defaultSeoTitle ?? null,
    defaultSeoDescription: s?.defaultSeoDescription ?? null,
    ogImageUrl: s?.ogImageUrl ?? null,
    showLocalBusinessSchema: s?.showLocalBusinessSchema ?? false,
  };
});

/** Contact details needed by client components (header, sticky bar). */
export type ContactInfo = {
  businessName: string;
  phone: string;
  phoneDisplay: string | null;
  whatsapp: string;
  email: string | null;
};

export async function getContactInfo(): Promise<ContactInfo> {
  const s = await getSettings();
  return { businessName: s.businessName, phone: s.phone, phoneDisplay: s.phoneDisplay, whatsapp: s.whatsapp, email: s.email };
}
