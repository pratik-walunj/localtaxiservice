"use client";

import { forwardRef, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Building, MapPin, Plane, TrainFront } from "lucide-react";
import type { LocationSuggestion } from "@/app/api/locations/route";
import { cn } from "@/lib/utils";

type Props = {
  id?: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
  icon?: "pickup" | "drop";
  className?: string;
};

const KIND_ICON = { city: Building, airport: Plane, station: TrainFront } as const;

/**
 * Accessible combobox with server-side city/airport/station suggestions.
 * Free text is always allowed — customers can type any address or landmark.
 */
export const LocationInput = forwardRef<HTMLInputElement, Props>(function LocationInput(
  { id, name, value, onChange, onBlur, placeholder, invalid, describedBy, icon = "pickup", className },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? `loc-${autoId}`;
  const listId = `${inputId}-list`;
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<LocationSuggestion[]>([]);
  const [active, setActive] = useState(-1);
  const [loading, setLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const typedRef = useRef(false);

  useEffect(() => {
    if (!typedRef.current) return;
    const q = value.trim();
    if (q.length < 1) {
      setItems([]);
      return;
    }
    const t = setTimeout(async () => {
      abortRef.current?.abort();
      const ac = new AbortController();
      abortRef.current = ac;
      setLoading(true);
      try {
        const res = await fetch(`/api/locations?q=${encodeURIComponent(q)}`, { signal: ac.signal });
        const data = (await res.json()) as { results: LocationSuggestion[] };
        setItems(data.results);
        setActive(-1);
        setOpen(true);
      } catch {
        /* aborted or offline — free text still works */
      } finally {
        setLoading(false);
      }
    }, 160);
    return () => clearTimeout(t);
  }, [value]);

  const select = (s: LocationSuggestion) => {
    typedRef.current = false;
    onChange(s.label);
    setOpen(false);
    setItems([]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open || !items.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a <= 0 ? items.length - 1 : a - 1));
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault();
      select(items[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const showList = open && items.length > 0;

  return (
    <div className={cn("relative", className)}>
      <MapPin
        className={cn("pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2", icon === "pickup" ? "text-saffron-700" : "text-forest-600")}
        aria-hidden
      />
      <input
        ref={ref}
        id={inputId}
        name={name}
        type="text"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          typedRef.current = true;
          onChange(e.target.value);
        }}
        onFocus={() => items.length && setOpen(true)}
        onBlur={() => {
          setTimeout(() => setOpen(false), 120);
          onBlur?.();
        }}
        onKeyDown={onKeyDown}
        className="field-input pl-10"
      />
      {loading && <span className="absolute top-1/2 right-3.5 size-3.5 -translate-y-1/2 animate-spin rounded-full border-2 border-saffron border-t-transparent" aria-hidden />}
      <AnimatePresence>
        {showList && (
          <m.ul
            id={listId}
            role="listbox"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-x-0 top-[calc(100%+6px)] z-30 max-h-72 overflow-y-auto rounded-xl border border-line bg-white p-1.5 shadow-[var(--shadow-lift)]"
          >
            {items.map((s, i) => {
              const Icon = KIND_ICON[s.kind];
              return (
                <li
                  key={`${s.kind}-${s.label}`}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    select(s);
                  }}
                  onMouseEnter={() => setActive(i)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left",
                    i === active ? "bg-sand" : "hover:bg-sand",
                  )}
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-saffron-100 text-saffron-700">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-forest">{s.label}</span>
                    <span className="block truncate text-xs text-grey">{s.sub}</span>
                  </span>
                </li>
              );
            })}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
});
