"use client";

import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import type { SearchValues } from "@/components/site/booking-search-schema";
import { lazyZodResolver } from "@/lib/lazy-resolver";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpDown, CalendarDays, Car, Clock, Search, Users } from "lucide-react";
import { LocationInput } from "@/components/site/location-input";
import { DROP_OPTIONAL, JOURNEY_TYPES, type JourneyTypeValue } from "@/lib/constants";
import { todayIST } from "@/lib/format";
import { cn } from "@/lib/utils";

export type WidgetVehicle = { slug: string; name: string; seatsMax: number };

export function BookingWidget({
  vehicles,
  defaults,
  variant = "hero",
  title = "Plan your ride",
  className,
}: {
  vehicles: WidgetVehicle[];
  defaults?: Partial<{ pickup: string; drop: string; journeyType: JourneyTypeValue; vehicle: string; passengers: string }>;
  /** hero: tall card; bar: wide multi-column layout for overlapping a photo hero; card: inline on pages. */
  variant?: "hero" | "bar" | "card";
  title?: string;
  className?: string;
}) {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<SearchValues>({
    resolver: lazyZodResolver<SearchValues>(() => import("@/components/site/booking-search-schema").then((m) => m.searchSchema)),
    defaultValues: {
      journeyType: defaults?.journeyType ?? "ONE_WAY",
      pickup: defaults?.pickup ?? "",
      drop: defaults?.drop ?? "",
      date: "",
      returnDate: "",
      time: "",
      passengers: defaults?.passengers ?? "2",
      vehicle: defaults?.vehicle ?? "",
    },
  });
  const journeyType = useWatch({ control, name: "journeyType" });
  const date = useWatch({ control, name: "date" });
  const today = todayIST();
  const dropOptional = DROP_OPTIONAL.includes(journeyType);
  const bar = variant === "bar";

  const onSubmit = (v: SearchValues) => {
    const p = new URLSearchParams();
    p.set("type", v.journeyType);
    p.set("pickup", v.pickup);
    if (v.drop) p.set("drop", v.drop);
    p.set("date", v.date);
    if (v.journeyType === "ROUND_TRIP" && v.returnDate) p.set("return", v.returnDate);
    if (v.time) p.set("time", v.time);
    p.set("pax", v.passengers);
    if (v.vehicle) p.set("vehicle", v.vehicle);
    router.push(`/book?${p.toString()}#vehicles`);
  };

  const swap = () => {
    const { pickup, drop } = getValues();
    setValue("pickup", drop ?? "");
    setValue("drop", pickup);
  };

  const err = (msg?: string) =>
    msg ? (
      <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
        {msg}
      </p>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Search vehicles"
      className={cn(
        "relative rounded-3xl bg-white p-5 text-forest sm:p-6",
        bar && "lg:p-7",
        variant !== "card" ? "shadow-[var(--shadow-widget)] ring-1 ring-white/40" : "border border-line shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className={cn("mb-4 flex items-center justify-between gap-3", bar && "lg:mb-0 lg:float-left lg:mr-6 lg:h-9")}>
        <h2 className="font-heading text-lg font-semibold">{title}</h2>
        <span className={cn("rounded-full bg-saffron-100 px-2.5 py-1 text-[11px] font-semibold text-saffron-700", bar && "lg:hidden")}>Free quotation</span>
      </div>

      <fieldset className={cn(bar && "lg:flow-root")}>
        <legend className={cn("field-label", bar && "lg:sr-only")}>Journey type</legend>
        <div className="flex flex-wrap gap-1.5">
          {JOURNEY_TYPES.map((j) => {
            const checked = journeyType === j.value;
            return (
              <label
                key={j.value}
                className={cn(
                  "relative shrink-0 cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors select-none has-focus-visible:ring-3 has-focus-visible:ring-saffron/40",
                  checked ? "border-forest bg-forest text-white" : "border-line bg-sand text-forest-700 hover:border-forest/30",
                )}
              >
                <input type="radio" value={j.value} {...register("journeyType")} className="sr-only" />
                {j.short}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className={cn(bar && "lg:mt-5 lg:grid lg:grid-cols-12 lg:items-start lg:gap-3")}>
      <div className={cn("relative mt-4 space-y-3", bar && "lg:col-span-6 lg:mt-0 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0")}>
        <div>
          <label htmlFor="w-pickup" className="field-label">
            Pickup location
          </label>
          <Controller
            control={control}
            name="pickup"
            render={({ field }) => (
              <LocationInput
                id="w-pickup"
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                ref={field.ref}
                placeholder="City, airport, station or address"
                invalid={!!errors.pickup}
              />
            )}
          />
          {err(errors.pickup?.message)}
        </div>
        <button
          type="button"
          onClick={swap}
          aria-label="Swap pickup and drop"
          className={cn(
            "absolute top-[58px] right-4 z-10 flex size-8 items-center justify-center rounded-full border border-line bg-white text-forest shadow-sm transition hover:rotate-180 hover:border-saffron",
            bar && "lg:top-[33px] lg:right-auto lg:left-1/2 lg:-translate-x-1/2 lg:rotate-90 lg:hover:rotate-[270deg]",
          )}
        >
          <ArrowUpDown className="size-4" />
        </button>
        <div>
          <label htmlFor="w-drop" className="field-label">
            Drop location {dropOptional && <span className="font-normal tracking-normal text-grey normal-case">(optional)</span>}
          </label>
          <Controller
            control={control}
            name="drop"
            render={({ field }) => (
              <LocationInput
                id="w-drop"
                name={field.name}
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                ref={field.ref}
                icon="drop"
                placeholder={dropOptional ? "Where to? (optional for local hire)" : "Destination city or address"}
                invalid={!!errors.drop}
              />
            )}
          />
          {err(errors.drop?.message)}
        </div>
      </div>

      <div className={cn("mt-3 grid grid-cols-2 gap-3", bar && "lg:col-span-6 lg:mt-0")}>
        <div>
          <label htmlFor="w-date" className="field-label">
            Travel date
          </label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-grey" aria-hidden />
            <input id="w-date" type="date" min={today} {...register("date")} aria-invalid={!!errors.date || undefined} className="field-input pl-10" />
          </div>
          {err(errors.date?.message)}
        </div>
        <div>
          <label htmlFor="w-time" className="field-label">
            Pickup time
          </label>
          <div className="relative">
            <Clock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-grey" aria-hidden />
            <input id="w-time" type="time" step={900} {...register("time")} className="field-input pl-10" />
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {journeyType === "ROUND_TRIP" && (
          <m.div
            key="return"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={cn("overflow-hidden", bar && "lg:col-span-3")}
          >
            <div className={cn("pt-3", bar && "lg:pt-0")}>
              <label htmlFor="w-return" className="field-label">
                Return date
              </label>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-grey" aria-hidden />
                <input
                  id="w-return"
                  type="date"
                  min={date || today}
                  {...register("returnDate")}
                  aria-invalid={!!errors.returnDate || undefined}
                  className="field-input pl-10"
                />
              </div>
              {err(errors.returnDate?.message)}
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <div className={cn("mt-3 grid grid-cols-[0.8fr_1.2fr] gap-3", bar && "lg:mt-0", bar && (journeyType === "ROUND_TRIP" ? "lg:col-span-5" : "lg:col-span-7"))}>
        <div>
          <label htmlFor="w-pax" className="field-label">
            Passengers
          </label>
          <div className="relative">
            <Users className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-grey" aria-hidden />
            <input
              id="w-pax"
              type="number"
              inputMode="numeric"
              min={1}
              max={120}
              {...register("passengers")}
              aria-invalid={!!errors.passengers || undefined}
              className="field-input pl-10"
            />
          </div>
          {err(errors.passengers?.message)}
        </div>
        <div>
          <label htmlFor="w-vehicle" className="field-label">
            Vehicle preference
          </label>
          <div className="relative">
            <Car className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-grey" aria-hidden />
            <select id="w-vehicle" {...register("vehicle")} className="field-input appearance-none pl-10">
              <option value="">Any suitable vehicle</option>
              {vehicles.map((v) => (
                <option key={v.slug} value={v.slug}>
                  {v.name} (up to {v.seatsMax})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className={cn(bar && "lg:col-span-4 xl:col-span-5", bar && journeyType === "ROUND_TRIP" && "xl:col-span-4")}>
      {bar && <span className="field-label hidden lg:block" aria-hidden>&nbsp;</span>}
      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "group mt-5 flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-saffron text-[15px] font-bold tracking-[0.08em] text-forest uppercase shadow-[0_14px_30px_-12px_rgb(232_131_58/0.9)] transition hover:bg-saffron-300 active:translate-y-px",
          bar && "lg:mt-0 lg:h-12 lg:rounded-xl",
        )}
      >
        <Search className="size-5 transition-transform group-hover:scale-110" />
        Search Vehicles
      </button>
      </div>
      </div>
      <p className={cn("mt-3 text-center text-xs text-grey", bar && "lg:text-left")}>No payment needed. We confirm availability and send an itemised quote.</p>
    </form>
  );
}
