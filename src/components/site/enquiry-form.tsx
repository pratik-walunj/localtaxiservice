"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, CalendarDays, Check, CircleCheck, Clock, LoaderCircle, Luggage, Phone, ShieldCheck, Users } from "lucide-react";
import { submitEnquiry } from "@/app/actions/enquiry";
import { trackEvent } from "@/components/site/analytics";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { LocationInput } from "@/components/site/location-input";
import { MediaImage } from "@/components/site/media-image";
import { toneFor, VehicleIllustration } from "@/components/site/vehicle-illustration";
import { DROP_OPTIONAL, JOURNEY_TYPES, journeyLabel } from "@/lib/constants";
import { formatDate, formatTime12, seatsLabel, todayIST, whatsappHref } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { EnquiryInput } from "@/lib/validation";
import { lazyZodResolver } from "@/lib/lazy-resolver";

export type FormVehicle = {
  slug: string;
  name: string;
  group: string;
  bodyStyle: string;
  seatsMin: number | null;
  seatsMax: number;
  luggageBags: number | null;
  imageUrl: string | null;
  imageAlt: string | null;
};

type Props = {
  vehicles: FormVehicle[];
  defaults?: Partial<EnquiryInput>;
  whatsapp?: string;
  phone?: string;
  /** Hide the vehicle chooser and summary (used on contact/route pages). */
  compact?: boolean;
};

function FieldError({ id, msg }: { id: string; msg?: string }) {
  return msg ? (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
      {msg}
    </p>
  ) : null;
}

function Section({ step, title, children, id }: { step: number; title: string; children: React.ReactNode; id?: string }) {
  return (
    <fieldset id={id} className="scroll-mt-28 rounded-3xl border border-line bg-white p-5 shadow-[var(--shadow-card)] sm:p-7">
      <legend className="sr-only">{title}</legend>
      <div className="mb-5 flex items-center gap-3" aria-hidden>
        <span className="flex size-8 items-center justify-center rounded-full bg-forest font-heading text-sm font-semibold text-saffron">{step}</span>
        <span className="font-heading text-lg font-semibold text-forest">{title}</span>
      </div>
      {children}
    </fieldset>
  );
}

export function EnquiryForm({ vehicles, defaults, whatsapp, phone, compact }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);
  const [sameAsMobile, setSameAsMobile] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    setError,
    setValue,
    formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: lazyZodResolver<EnquiryInput>(() => import("@/lib/validation").then((m) => m.enquirySchema)),
    mode: "onTouched",
    defaultValues: {
      name: "",
      mobile: "",
      whatsapp: "",
      email: "",
      pickupLocation: "",
      dropLocation: "",
      journeyType: "ONE_WAY",
      pickupDate: "",
      pickupTime: "",
      returnDate: "",
      passengers: "2",
      vehicleCategory: "",
      specialRequirements: "",
      company: "",
      ...defaults,
    },
  });

  const v = useWatch({ control });
  const today = todayIST();
  const pax = Number(v.passengers) || 1;
  const dropOptional = DROP_OPTIONAL.includes((v.journeyType ?? "ONE_WAY") as never);

  const suitable = useMemo(() => vehicles.filter((x) => x.seatsMax >= pax), [vehicles, pax]);
  const list = showAll ? vehicles : suitable.slice(0, 9);
  const selected = vehicles.find((x) => x.slug === v.vehicleCategory);
  // Keep a pre-selected vehicle visible even if it is outside the default list.
  const visible = selected && !list.includes(selected) ? [selected, ...list] : list;

  const onSubmit = (data: EnquiryInput) => {
    setServerError(null);
    const payload = { ...data, whatsapp: sameAsMobile ? data.mobile : data.whatsapp };
    const params = new URLSearchParams(window.location.search);
    startTransition(async () => {
      const res = await submitEnquiry(payload, {
        sourcePath: window.location.pathname,
        utmSource: params.get("utm_source") ?? undefined,
        utmMedium: params.get("utm_medium") ?? undefined,
        utmCampaign: params.get("utm_campaign") ?? undefined,
      });
      if (res.ok) {
        trackEvent("generate_lead", { journey_type: data.journeyType, vehicle: data.vehicleCategory || "any" });
        router.push(`/enquiry/${res.reference}`);
      } else {
        setServerError(res.error);
        for (const [k, msg] of Object.entries(res.fieldErrors ?? {})) setError(k as keyof EnquiryInput, { message: msg });
      }
    });
  };

  const waMessage = [
    "Hello, I would like a taxi quotation.",
    v.pickupLocation && `From: ${v.pickupLocation}`,
    v.dropLocation && `To: ${v.dropLocation}`,
    v.pickupDate && `Date: ${v.pickupDate}${v.pickupTime ? ` ${v.pickupTime}` : ""}`,
    `Passengers: ${v.passengers}`,
    selected && `Vehicle: ${selected.name}`,
  ]
    .filter(Boolean)
    .join("\n");
  const wa = whatsappHref(whatsapp, waMessage);

  const trip = (
    <Section step={1} title="Trip details">
      <div role="radiogroup" aria-label="Journey type" className="mb-5 flex flex-wrap gap-1.5">
        {JOURNEY_TYPES.map((j) => (
          <label
            key={j.value}
            className={cn(
              "cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-saffron/40",
              v.journeyType === j.value ? "border-forest bg-forest text-white" : "border-line bg-sand text-forest-700 hover:border-forest/30",
            )}
          >
            <input type="radio" value={j.value} {...register("journeyType")} className="sr-only" />
            {j.label}
          </label>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="f-pickup" className="field-label">Pickup location *</label>
          <Controller
            control={control}
            name="pickupLocation"
            render={({ field }) => (
              <LocationInput id="f-pickup" name={field.name} value={field.value} onChange={field.onChange} onBlur={field.onBlur} ref={field.ref}
                placeholder="City, airport, station or address" invalid={!!errors.pickupLocation} describedBy="e-pickup" />
            )}
          />
          <FieldError id="e-pickup" msg={errors.pickupLocation?.message} />
        </div>
        <div>
          <label htmlFor="f-drop" className="field-label">Drop location {dropOptional ? "(optional)" : "*"}</label>
          <Controller
            control={control}
            name="dropLocation"
            render={({ field }) => (
              <LocationInput id="f-drop" name={field.name} value={field.value ?? ""} onChange={field.onChange} onBlur={field.onBlur} ref={field.ref}
                icon="drop" placeholder="Destination" invalid={!!errors.dropLocation} describedBy="e-drop" />
            )}
          />
          <FieldError id="e-drop" msg={errors.dropLocation?.message} />
        </div>
        <div>
          <label htmlFor="f-date" className="field-label">Pickup date *</label>
          <input id="f-date" type="date" min={today} {...register("pickupDate")} aria-invalid={!!errors.pickupDate || undefined} aria-describedby="e-date" className="field-input" />
          <FieldError id="e-date" msg={errors.pickupDate?.message} />
        </div>
        <div>
          <label htmlFor="f-time" className="field-label">Pickup time</label>
          <input id="f-time" type="time" step={900} {...register("pickupTime")} className="field-input" />
        </div>
        <AnimatePresence initial={false}>
          {(v.journeyType === "ROUND_TRIP" || v.journeyType === "OUTSTATION" || v.journeyType === "NEPAL_TRAVEL") && (
            <m.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <label htmlFor="f-return" className="field-label">Return date {v.journeyType === "ROUND_TRIP" ? "*" : "(if returning)"}</label>
              <input id="f-return" type="date" min={v.pickupDate || today} {...register("returnDate")} aria-invalid={!!errors.returnDate || undefined} aria-describedby="e-return" className="field-input" />
              <FieldError id="e-return" msg={errors.returnDate?.message} />
            </m.div>
          )}
        </AnimatePresence>
        <div>
          <label htmlFor="f-pax" className="field-label">Passengers *</label>
          <input id="f-pax" type="number" inputMode="numeric" min={1} max={120} {...register("passengers")} aria-invalid={!!errors.passengers || undefined} aria-describedby="e-pax" className="field-input" />
          <FieldError id="e-pax" msg={errors.passengers?.message} />
        </div>
        {compact && (
          <div>
            <label htmlFor="f-vehicle" className="field-label">Vehicle preference</label>
            <select id="f-vehicle" {...register("vehicleCategory")} className="field-input">
              <option value="">Any suitable vehicle</option>
              {vehicles.map((x) => (
                <option key={x.slug} value={x.slug}>{x.name} (up to {x.seatsMax})</option>
              ))}
            </select>
          </div>
        )}
      </div>
    </Section>
  );

  const vehicleSection = !compact && (
    <Section step={2} title="Choose a vehicle" id="vehicles">
      <p className="-mt-2 mb-5 text-sm text-grey">
        Showing vehicles that seat {pax} {pax === 1 ? "passenger" : "passengers"}. Availability is confirmed by our team with your quotation.
      </p>
      <div role="radiogroup" aria-label="Vehicle" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <label className={cn("flex cursor-pointer flex-col justify-center rounded-2xl border-2 p-4 transition has-focus-visible:ring-3 has-focus-visible:ring-saffron/40", !v.vehicleCategory ? "border-saffron bg-saffron-100/50" : "border-line hover:border-forest/25")}>
          <input type="radio" value="" {...register("vehicleCategory")} className="sr-only" />
          <span className="font-heading font-semibold text-forest">Any suitable vehicle</span>
          <span className="mt-1 text-xs text-grey">We will recommend the best option for your group and budget.</span>
        </label>
        {visible.map((x) => {
          const isSel = v.vehicleCategory === x.slug;
          return (
            <label key={x.slug} className={cn("relative cursor-pointer overflow-hidden rounded-2xl border-2 transition has-focus-visible:ring-3 has-focus-visible:ring-saffron/40", isSel ? "border-saffron shadow-[var(--shadow-card)]" : "border-line hover:border-forest/25")}>
              <input type="radio" value={x.slug} {...register("vehicleCategory")} className="sr-only" />
              <div className="relative flex aspect-[16/8] items-end justify-center bg-sand px-5 pb-2">
                {x.imageUrl ? (
                  <MediaImage src={x.imageUrl} alt={x.imageAlt || x.name} fill sizes="240px" className="object-cover" />
                ) : (
                  <VehicleIllustration bodyStyle={x.bodyStyle} tone={toneFor(x.group)} className="max-w-[80%]" />
                )}
                {isSel && (
                  <span className="absolute top-2.5 right-2.5 flex size-6 items-center justify-center rounded-full bg-saffron text-forest">
                    <Check className="size-4" aria-hidden />
                  </span>
                )}
              </div>
              <div className="p-3.5">
                <p className="font-heading text-[15px] font-semibold text-forest">{x.name}</p>
                <p className="mt-1 flex gap-3 text-xs text-grey">
                  <span className="flex items-center gap-1"><Users className="size-3.5" aria-hidden />{seatsLabel(x.seatsMin, x.seatsMax)}</span>
                  {x.luggageBags != null && <span className="flex items-center gap-1"><Luggage className="size-3.5" aria-hidden />{x.luggageBags} bags</span>}
                </p>
              </div>
            </label>
          );
        })}
      </div>
      {!showAll && vehicles.length > list.length && (
        <button type="button" onClick={() => setShowAll(true)} className="mt-4 text-sm font-semibold text-forest link-underline">
          Show all {vehicles.length} vehicle types
        </button>
      )}
      {suitable.length === 0 && (
        <p className="mt-4 rounded-xl bg-saffron-100 p-3 text-sm text-forest">For groups of {pax}, we will arrange multiple vehicles or a coach. Choose &ldquo;Any suitable vehicle&rdquo;.</p>
      )}
    </Section>
  );

  const details = (
    <Section step={compact ? 2 : 3} title="Your details">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="f-name" className="field-label">Full name *</label>
          <input id="f-name" autoComplete="name" {...register("name")} aria-invalid={!!errors.name || undefined} aria-describedby="e-name" className="field-input" />
          <FieldError id="e-name" msg={errors.name?.message} />
        </div>
        <div>
          <label htmlFor="f-mobile" className="field-label">Mobile number *</label>
          <input id="f-mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" {...register("mobile")} aria-invalid={!!errors.mobile || undefined} aria-describedby="e-mobile" className="field-input" />
          <FieldError id="e-mobile" msg={errors.mobile?.message} />
          <label className="mt-2 flex items-center gap-2 text-[13px] text-forest-700">
            <input type="checkbox" checked={sameAsMobile} onChange={(e) => { setSameAsMobile(e.target.checked); if (e.target.checked) setValue("whatsapp", ""); }} className="size-4 accent-[#123B35]" />
            This number is on WhatsApp
          </label>
        </div>
        <div>
          <label htmlFor="f-email" className="field-label">Email (optional)</label>
          <input id="f-email" type="email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email || undefined} aria-describedby="e-email" className="field-input" />
          <FieldError id="e-email" msg={errors.email?.message} />
        </div>
        <AnimatePresence initial={false}>
          {!sameAsMobile && (
            <m.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden sm:col-span-2">
              <label htmlFor="f-wa" className="field-label">WhatsApp number</label>
              <input id="f-wa" type="tel" inputMode="tel" {...register("whatsapp")} aria-invalid={!!errors.whatsapp || undefined} aria-describedby="e-wa" className="field-input" />
              <FieldError id="e-wa" msg={errors.whatsapp?.message} />
            </m.div>
          )}
        </AnimatePresence>
        <div className="sm:col-span-2">
          <label htmlFor="f-notes" className="field-label">Special requirements</label>
          <textarea id="f-notes" rows={3} {...register("specialRequirements")} placeholder="Flight/train number, luggage, child seat, stops on the way, Nepal documents…" className="field-input h-auto py-3" />
          <FieldError id="e-notes" msg={errors.specialRequirements?.message} />
        </div>
        {/* Honeypot: hidden from people, tempting for bots */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
          <label htmlFor="f-company">Company</label>
          <input id="f-company" tabIndex={-1} autoComplete="off" {...register("company")} />
        </div>
      </div>
    </Section>
  );

  const submit = (
    <div className="space-y-3">
      {serverError && (
        <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-700">{serverError}</p>
      )}
      <button type="submit" disabled={pending} className="flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-saffron text-base font-bold text-forest shadow-[0_14px_30px_-12px_rgb(232_131_58/0.9)] transition hover:bg-saffron-300 disabled:opacity-70">
        {pending ? <LoaderCircle className="size-5 animate-spin" /> : <ArrowRight className="size-5" />}
        {pending ? "Sending your enquiry…" : "Request My Quotation"}
      </button>
      <p className="flex items-start gap-2 text-xs text-grey">
        <ShieldCheck className="size-4 shrink-0 text-saffron-700" aria-hidden />
        No payment now. We use your details only to respond to this enquiry. Your booking is confirmed only after we verify vehicle availability and you accept our quotation.
      </p>
      {wa && (
        <a href={wa} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 text-sm font-semibold text-[#178a49] hover:underline">
          <WhatsAppIcon className="size-4" /> Prefer WhatsApp? Send these details directly
        </a>
      )}
    </div>
  );

  if (compact) {
    return (
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-5">
        {trip}
        {details}
        {submit}
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start xl:grid-cols-[1fr_380px]">
      <div className="space-y-6">
        {trip}
        {vehicleSection}
        {details}
        <div className="lg:hidden">{submit}</div>
      </div>
      <aside className="space-y-4 lg:sticky lg:top-28" aria-label="Trip summary">
        <div className="overflow-hidden rounded-3xl bg-forest text-white shadow-[var(--shadow-lift)]">
          <div className="border-b border-white/10 p-5">
            <p className="eyebrow text-saffron">Your trip</p>
            <p className="mt-2 font-heading text-xl font-semibold">
              {v.pickupLocation || "Pickup"} {v.dropLocation ? <>→ {v.dropLocation}</> : null}
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-4 p-5 text-sm">
            <div><dt className="text-white/50">Journey</dt><dd className="font-semibold">{journeyLabel(v.journeyType)}</dd></div>
            <div><dt className="text-white/50">Passengers</dt><dd className="font-semibold">{v.passengers || "—"}</dd></div>
            <div><dt className="flex items-center gap-1 text-white/50"><CalendarDays className="size-3.5" aria-hidden />Date</dt><dd className="font-semibold">{v.pickupDate ? formatDate(v.pickupDate) : "—"}</dd></div>
            <div><dt className="flex items-center gap-1 text-white/50"><Clock className="size-3.5" aria-hidden />Time</dt><dd className="font-semibold">{v.pickupTime ? formatTime12(v.pickupTime) : "Flexible"}</dd></div>
            {v.returnDate && <div><dt className="text-white/50">Return</dt><dd className="font-semibold">{formatDate(v.returnDate)}</dd></div>}
            <div className="col-span-2"><dt className="text-white/50">Vehicle</dt><dd className="font-semibold">{selected?.name ?? "Any suitable vehicle"}</dd></div>
          </dl>
          <div className="hidden p-5 pt-0 lg:block">{submit}</div>
        </div>
        <div className="rounded-3xl border border-line bg-white p-5">
          <p className="font-heading font-semibold text-forest">What happens next</p>
          <ol className="mt-3 space-y-3 text-sm text-forest-700">
            {["You get an enquiry ID instantly.", "We check vehicle availability for your date.", "We send an itemised quotation by WhatsApp or call.", "Your booking is confirmed once you accept."].map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-sand text-xs font-semibold text-forest">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          {phone && (
            <a href={`tel:+${phone.replace(/\D/g, "")}`} className="mt-4 flex items-center gap-2 text-sm font-semibold text-forest link-underline">
              <Phone className="size-4" /> Rather talk? Call us
            </a>
          )}
          <p className="mt-4 flex items-center gap-2 text-xs text-grey"><CircleCheck className="size-4 text-emerald-600" aria-hidden /> Free, no-obligation quotation</p>
        </div>
      </aside>
    </form>
  );
}
