"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Cookie } from "lucide-react";

const KEY = "lts-consent";
type Consent = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Fire an analytics event — a no-op unless the visitor has consented and GA is configured. */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  if (localStorage.getItem(KEY) !== "granted") return;
  window.gtag?.("event", name, params);
}

/**
 * Consent banner + Google Analytics 4. GA loads only after explicit consent and
 * only when NEXT_PUBLIC_GA_ID is configured. If GA is not configured, no
 * banner is shown because no non-essential cookies are set.
 */
export function AnalyticsConsent({ gaId }: { gaId?: string }) {
  const [consent, setConsent] = useState<Consent | null | "unknown">("unknown");

  useEffect(() => {
    const stored = localStorage.getItem(KEY) as Consent | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only storage after mount
    setConsent(stored);
  }, []);

  if (!gaId) return null;

  const choose = (c: Consent) => {
    localStorage.setItem(KEY, c);
    setConsent(c);
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      <AnimatePresence>
        {consent === null && (
          <m.div
            role="dialog"
            aria-label="Cookie consent"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-xl rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-lift)] md:bottom-5"
          >
            <div className="flex gap-3">
              <Cookie className="mt-0.5 size-5 shrink-0 text-saffron-700" aria-hidden />
              <div className="text-sm text-forest-700">
                <p>
                  We use analytics cookies to understand how visitors use our site and improve it. No advertising cookies.{" "}
                  <Link href="/privacy-policy" className="link-underline">Privacy policy</Link>
                </p>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => choose("granted")} className="rounded-full bg-forest px-4 py-2 text-xs font-semibold text-white hover:bg-forest-700">
                    Accept analytics
                  </button>
                  <button onClick={() => choose("denied")} className="rounded-full border border-line px-4 py-2 text-xs font-semibold text-forest hover:bg-sand">
                    Decline
                  </button>
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
