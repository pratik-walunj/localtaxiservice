import type { MetadataRoute } from "next";
import { absoluteUrl, SITE_URL } from "@/lib/site";

const PRIVATE = ["/admin", "/api/", "/enquiry/", "/q/"];

/**
 * Search engines and AI answer engines (ChatGPT, Claude, Perplexity, Gemini,
 * Copilot, Apple) are named explicitly so they may read and cite public pages.
 * Admin, API and personal enquiry pages stay blocked for everyone.
 */
const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_AND_SEARCH_BOTS, allow: "/", disallow: PRIVATE },
      { userAgent: "*", allow: "/", disallow: PRIVATE },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
