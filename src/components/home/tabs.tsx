"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { RouteCard, VehicleCard } from "@/components/site/cards";
import { VEHICLE_GROUPS } from "@/lib/constants";
import type { RouteCardDTO, VehicleCategoryDTO } from "@/lib/data";
import { cn } from "@/lib/utils";

function TabList<T extends string>({
  tabs,
  value,
  onChange,
  label,
  tone = "light",
}: {
  tabs: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  tone?: "light" | "dark";
}) {
  return (
    <div role="tablist" aria-label={label} className="scrollbar-none -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      {tabs.map((t) => {
        const selected = t.value === value;
        return (
          <button
            key={t.value}
            role="tab"
            type="button"
            aria-selected={selected}
            onClick={() => onChange(t.value)}
            className={cn(
              "relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              selected ? "text-forest" : tone === "light" ? "text-grey hover:text-forest" : "text-white/70 hover:text-white",
            )}
          >
            {selected && (
              <m.span layoutId={`tab-${label}`} className="absolute inset-0 rounded-full bg-saffron" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
            )}
            <span className="relative">
              {t.label}
              {t.count !== undefined && <span className={cn("ml-1.5 text-xs", selected ? "text-forest/70" : "opacity-60")}>{t.count}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function VehicleTabs({ vehicles }: { vehicles: VehicleCategoryDTO[] }) {
  const groups = VEHICLE_GROUPS.map((g) => ({ value: g.value as string, label: g.label, count: vehicles.filter((v) => v.group === g.value).length })).filter((g) => g.count);
  const [group, setGroup] = useState<string>("CAR");
  const shown = group === "ALL" ? vehicles : vehicles.filter((v) => v.group === group);
  return (
    <>
      <TabList label="Vehicle categories" tabs={[{ value: "ALL", label: "All vehicles", count: vehicles.length }, ...groups]} value={group} onChange={setGroup} />
      <m.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {shown.map((v) => (
            <m.div key={v.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
              <VehicleCard v={v} />
            </m.div>
          ))}
        </AnimatePresence>
      </m.div>
    </>
  );
}

export function RouteTabs({ routes }: { routes: RouteCardDTO[] }) {
  const isNepal = (r: RouteCardDTO) => r.isCrossBorder || r.toCity.country.code === "NP";
  const [tab, setTab] = useState<"ALL" | "NEPAL" | "INDIA">("ALL");
  const shown = routes.filter((r) => (tab === "ALL" ? true : tab === "NEPAL" ? isNepal(r) : !isNepal(r)));
  return (
    <>
      <TabList
        label="Route type"
        tabs={[
          { value: "ALL", label: "All routes", count: routes.length },
          { value: "NEPAL", label: "India ↔ Nepal", count: routes.filter(isNepal).length },
          { value: "INDIA", label: "Within India", count: routes.filter((r) => !isNepal(r)).length },
        ]}
        value={tab}
        onChange={setTab}
      />
      <m.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <AnimatePresence mode="popLayout">
          {shown.map((r) => (
            <m.div key={r.slug} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <RouteCard r={r} />
            </m.div>
          ))}
        </AnimatePresence>
      </m.div>
    </>
  );
}
