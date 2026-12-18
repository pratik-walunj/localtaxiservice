"use client";

import { useState } from "react";

export type BarPoint = { key: string; label: string; value: number };

const inrFull = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const inrShort = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", notation: "compact", maximumFractionDigits: 1 });

/** Smallest 1/2/5 × 10ⁿ step so that `steps` steps cover max. */
function niceMax(max: number, steps: number) {
  if (max <= steps) return steps;
  const raw = max / steps;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? 10 * mag;
  return step * steps;
}

/**
 * Single-series bar chart: one hue, 4px rounded data ends, 2px gaps, recessive grid,
 * a hover/focus tooltip per bar and a screen-reader table.
 */
export function BarChart({
  data,
  kind = "count",
  unit = ["item", "items"],
  height = 170,
  caption,
}: {
  data: BarPoint[];
  kind?: "count" | "inr";
  unit?: [string, string];
  height?: number;
  caption: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const top = niceMax(Math.max(0, ...data.map((d) => d.value)), kind === "inr" ? 4 : 4);
  const ticks = [0, top / 2, top];
  const fmtTick = (n: number) => (kind === "inr" ? (n === 0 ? "0" : inrShort.format(n)) : String(n));
  const fmtValue = (n: number) => (kind === "inr" ? inrFull.format(n) : `${n} ${n === 1 ? unit[0] : unit[1]}`);
  const showAllLabels = data.length <= 12;
  const H = height;

  return (
    <figure>
      <figcaption className="sr-only">{caption}</figcaption>
      <div className="relative flex gap-3" aria-hidden="true">
        <div className="relative w-10 shrink-0 text-right text-[11px] text-grey tabular-nums" style={{ height: H }}>
          {ticks.map((t) => (
            <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: H - (t / top) * H }}>{fmtTick(t)}</span>
          ))}
        </div>
        <div className="relative min-w-0 flex-1">
          {ticks.map((t) => (
            <div key={t} className={`absolute inset-x-0 border-t ${t === 0 ? "border-forest/25" : "border-dashed border-line"}`} style={{ top: H - (t / top) * H }} />
          ))}
          <div className={`relative flex items-end ${data.length > 40 ? "gap-px" : "gap-[2px]"}`} style={{ height: H }} onMouseLeave={() => setActive(null)}>
            {data.map((d, i) => {
              const h = d.value ? Math.max(3, (d.value / top) * H) : 0;
              return (
                <div key={d.key} className="relative flex h-full flex-1 items-end justify-center" onMouseEnter={() => setActive(i)}>
                  <div
                    className={`w-full rounded-t-[4px] transition-colors ${showAllLabels ? "max-w-14" : ""} ${active === i ? "bg-saffron" : "bg-forest-700"}`}
                    style={{ height: h }}
                  />
                  {active === i && (
                    <div className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 rounded-lg bg-forest-950 px-2.5 py-1.5 text-xs whitespace-nowrap text-white shadow-lg" style={{ bottom: Math.min(H - 8, h) + 8 }}>
                      <span className="font-semibold tabular-nums">{fmtValue(d.value)}</span>
                      <span className="block text-[11px] text-white/70">{d.label}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {showAllLabels ? (
            <div className="mt-2 flex gap-[2px] text-[11px] text-grey">
              {data.map((d) => <span key={d.key} className="flex-1 truncate text-center">{d.label}</span>)}
            </div>
          ) : (
            <div className="mt-2 flex justify-between text-[11px] text-grey">
              <span>{data[0]?.label}</span>
              <span>{data[Math.floor(data.length / 2)]?.label}</span>
              <span>{data.at(-1)?.label}</span>
            </div>
          )}
        </div>
      </div>
      <table className="sr-only">
        <thead><tr><th>Period</th><th>Value</th></tr></thead>
        <tbody>{data.map((d) => <tr key={d.key}><td>{d.label}</td><td>{fmtValue(d.value)}</td></tr>)}</tbody>
      </table>
    </figure>
  );
}
