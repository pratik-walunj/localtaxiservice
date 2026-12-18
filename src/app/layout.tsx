import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Sora({ variable: "--font-display", subsets: ["latin"], weight: ["500", "600", "700"], display: "swap" });
const body = Manrope({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Local Taxi Service | Taxi, Tempo Traveller & Bus Booking in India and Nepal",
    template: "%s | Local Taxi Service",
  },
  applicationName: "Local Taxi Service",
  formatDetection: { telephone: false },
  // Search-console ownership tags; set the tokens in the environment.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#123B35",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        {/* Without JavaScript, scroll-reveal content must still be visible. */}
        <noscript>
          <style>{`.reveal-pending{opacity:1!important}`}</style>
        </noscript>
        {children}
        <Toaster position="top-center" richColors theme="light" />
      </body>
    </html>
  );
}
