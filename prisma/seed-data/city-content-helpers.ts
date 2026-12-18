// Compact authoring format for city content, expanded into CityContent.
import type { CityContent } from "./city-content";
import { cities } from "./geography";

export type CompactContent = {
  /** Short tagline shown under the city name. */
  tag: string;
  /** Second half of the SEO title, after "Taxi Service in {City} | ". */
  hook: string;
  intro: string;
  local: string;
  tips: string[];
  see: string[];
  desc: string;
};

const nameOf = (slug: string) => {
  const c = cities.find((x) => x.slug === slug);
  if (!c) throw new Error(`city-content: unknown city slug "${slug}"`);
  // "Dwarka (Delhi)" → "Dwarka, Delhi" reads better in a title
  return c.name.replace(/\s*\((.+)\)$/, ", $1");
};

export function compact(map: Record<string, CompactContent>): Record<string, CityContent> {
  return Object.fromEntries(
    Object.entries(map).map(([slug, c]) => {
      if (c.intro.length < 200) throw new Error(`city-content: intro for "${slug}" is under 200 characters`);
      return [
        slug,
        {
          tagline: c.tag,
          intro: c.intro,
          localServices: c.local,
          travelTips: c.tips,
          attractions: c.see,
          seoTitle: `Taxi Service in ${nameOf(slug)} | ${c.hook}`,
          seoDescription: c.desc,
        },
      ];
    }),
  );
}
