import { AnalyticsConsent } from "@/components/site/analytics";
import { AnnouncementBar } from "@/components/site/announcement-bar";
import { JsonLd } from "@/components/site/blocks";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { MobileCtaBar } from "@/components/site/mobile-cta-bar";
import { MotionProvider } from "@/components/site/motion";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/seo";
import { getContactInfo, getSettings } from "@/lib/site";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const [contact, settings, org, business, site] = await Promise.all([getContactInfo(), getSettings(), organizationSchema(), localBusinessSchema(), websiteSchema()]);
  return (
    <MotionProvider>
      <a href="#main" className="sr-only z-50 rounded-full bg-saffron px-4 py-2 font-semibold text-forest focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <JsonLd data={[site, org, business]} />
      <AnnouncementBar contact={contact} message={settings.announcement} />
      <Header contact={contact} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileCtaBar contact={contact} />
      <WhatsAppFloat contact={contact} />
      <AnalyticsConsent gaId={process.env.NEXT_PUBLIC_GA_ID || undefined} />
    </MotionProvider>
  );
}
