"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = { name: string; slug: string; state: string; country: string; featured: boolean; aliases: string[] };

export function CityDirectory({ items }: { items: Item[] }) {
  const [q, setQ] = useState("");
  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = needle
      ? items.filter((i) => i.name.toLowerCase().includes(needle) || i.state.toLowerCase().includes(needle) || i.aliases.some((a) => a.toLowerCase().includes(needle)))
      : items;
    const map = new Map<string, Item[]>();
    for (const i of filtered) {
      const key = `${i.country}|${i.state}`;
      map.set(key, [...(map.get(key) ?? []), i]);
    }
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [items, q]);

  return (
    <div>
      <div className="relative mx-auto mb-10 max-w-xl">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-grey" aria-hidden />
        <label htmlFor="city-search" className="sr-only">Search cities and destinations</label>
        <input
          id="city-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a city, state or old name (e.g. Allahabad)"
          className="field-input h-14 rounded-2xl pl-12 text-base shadow-[var(--shadow-card)]"
        />
      </div>
      {groups.length === 0 && <p className="text-center text-grey">No match. You can still book any location — just type it into the booking form.</p>}
      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {groups.map(([key, list]) => {
          const [country, state] = key.split("|");
          return (
            <section key={key} className="mb-6 break-inside-avoid rounded-2xl border border-line bg-white p-5">
              <h2 className="flex items-center justify-between font-heading text-base font-semibold text-forest">
                {state}
                <span className="text-xs font-medium text-grey">{country}</span>
              </h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {list.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/taxi-service/${c.slug}`}
                      className={cn(
                        "block rounded-full px-3 py-1.5 text-[13.5px] transition-colors",
                        c.featured ? "bg-forest font-semibold text-white hover:bg-saffron hover:text-forest" : "bg-sand text-forest-700 hover:bg-saffron-100 hover:text-forest",
                      )}
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
