import Link from "next/link";
import { ArrowRight, ArrowUpRight, Briefcase, Clock, Landmark, Luggage, MapPin, Mountain, Navigation, Snowflake, Users } from "lucide-react";
import { MediaImage } from "@/components/site/media-image";
import { toneFor, VehicleIllustration } from "@/components/site/vehicle-illustration";
import { acLabel } from "@/lib/constants";
import type { RouteCardDTO, VehicleCategoryDTO } from "@/lib/data";
import { formatINR, seatsLabel } from "@/lib/format";
import { cn } from "@/lib/utils";

// ───────── Vehicle ─────────

export function VehicleVisual({ v, className, priority }: { v: Pick<VehicleCategoryDTO, "name" | "bodyStyle" | "group" | "imageUrl" | "imageAlt"> & { imageRepresentative?: boolean }; className?: string; priority?: boolean }) {
  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden bg-gradient-to-b from-sand to-[#EFE8DC]", className)}>
      {v.imageUrl ? (
        <MediaImage
          src={v.imageUrl}
          alt={v.imageAlt || `${v.name} available for hire`}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          priority={priority}
        />
      ) : (
        <div className="absolute inset-0 flex items-end justify-center px-6 pb-4">
          <svg className="absolute inset-x-0 bottom-6 h-10 w-full" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden>
            <path d="M0 30 H400" stroke="#DDD4C6" strokeWidth="2" />
            <path d="M0 30 H400" stroke="#E8833A" strokeWidth="2" strokeDasharray="14 16" opacity="0.7" />
          </svg>
          <VehicleIllustration bodyStyle={v.bodyStyle} tone={toneFor(v.group)} className="relative max-w-[88%] drop-shadow-sm transition-transform duration-500 group-hover:-translate-x-1.5" title={`${v.name} illustration`} />
        </div>
      )}
      {v.imageUrl && v.imageRepresentative && (
        <span className="absolute bottom-2 left-2 rounded-full bg-forest-950/60 px-2 py-0.5 text-[10.5px] font-medium text-white/90 backdrop-blur-sm">
          Representative photo
        </span>
      )}
    </div>
  );
}

export function VehicleCard({ v, className }: { v: VehicleCategoryDTO; className?: string }) {
  const price = formatINR(v.startingPrice);
  return (
    <article className={cn("group card-surface relative flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]", className)}>
      <Link href={`/fleet/${v.slug}`} className="block" tabIndex={-1} aria-hidden>
        <VehicleVisual v={v} />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-semibold text-forest">
          <Link href={`/fleet/${v.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {v.name}
          </Link>
        </h3>
        {v.shortDescription && <p className="mt-1.5 line-clamp-2 text-sm text-grey">{v.shortDescription}</p>}
        <ul className="mt-4 flex flex-wrap gap-1.5 text-[12.5px] font-medium text-forest-700">
          <li className="flex items-center gap-1.5 rounded-full bg-sand px-2.5 py-1">
            <Users className="size-3.5 text-saffron-700" aria-hidden /> {seatsLabel(v.seatsMin, v.seatsMax)}
          </li>
          {v.luggageBags != null && (
            <li className="flex items-center gap-1.5 rounded-full bg-sand px-2.5 py-1">
              <Luggage className="size-3.5 text-saffron-700" aria-hidden /> {v.luggageBags} bags
            </li>
          )}
          <li className="flex items-center gap-1.5 rounded-full bg-sand px-2.5 py-1">
            <Snowflake className="size-3.5 text-saffron-700" aria-hidden /> {acLabel(v.acType)}
          </li>
        </ul>
        {v.features.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-[13.5px] text-forest-700">
            {v.features.slice(0, 3).map((f) => (
              <li key={f} className="flex gap-2">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-saffron" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div className="text-sm">
            {price ? (
              <>
                <span className="block text-[11px] font-semibold tracking-wide text-grey uppercase">Starting from</span>
                <span className="font-heading text-lg font-bold text-forest">{price}</span>
                {v.priceUnit && <span className="text-grey"> / {v.priceUnit}</span>}
              </>
            ) : (
              <span className="text-[13px] text-grey">Fare on request</span>
            )}
          </div>
          <Link
            href={`/book?vehicle=${v.slug}#vehicles`}
            className="relative z-10 inline-flex h-10 items-center gap-1.5 rounded-full bg-forest px-4 text-sm font-semibold text-white transition-colors hover:bg-saffron hover:text-forest"
          >
            Enquire Now <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

// ───────── Route ─────────

export function RouteCard({ r, className }: { r: RouteCardDTO; className?: string }) {
  const nepal = r.isCrossBorder || r.toCity.country.code === "NP";
  return (
    <article className={cn("group card-surface relative flex h-full flex-col p-5 transition duration-300 hover:-translate-y-1 hover:border-saffron/60 hover:shadow-[var(--shadow-lift)]", className)}>
      <div className="mb-4 flex items-center justify-between">
        <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase", nepal ? "bg-forest text-saffron" : "bg-saffron-100 text-saffron-700")}>
          {nepal ? "India → Nepal" : "Intercity"}
        </span>
        <ArrowUpRight className="size-5 text-grey transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-saffron-700" aria-hidden />
      </div>
      <div className="flex items-stretch gap-3">
        <div className="flex flex-col items-center py-1.5" aria-hidden>
          <span className="size-2.5 rounded-full border-2 border-forest" />
          <span className="my-1 w-px flex-1 border-l-2 border-dashed border-saffron" />
          <MapPin className="size-3.5 text-saffron-700" />
        </div>
        <h3 className="flex flex-col gap-2 font-heading text-[17px] leading-tight font-semibold text-forest">
          <span>{r.fromCity.name}</span>
          <Link href={`/routes/${r.slug}`} className="after:absolute after:inset-0">
            {r.toCity.name}
            <span className="sr-only"> taxi from {r.fromCity.name}</span>
          </Link>
        </h3>
      </div>
      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-4 text-[13px] text-grey">
        {r.distanceKm && (
          <span className="flex items-center gap-1.5">
            <Navigation className="size-3.5" aria-hidden /> ~{r.distanceKm} km
          </span>
        )}
        {r.durationText && (
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden /> {r.durationText}
          </span>
        )}
      </div>
    </article>
  );
}

// ───────── Destination ─────────

const KIND_LABEL: Record<string, string> = {
  PILGRIMAGE: "Pilgrimage",
  HILL_STATION: "Hills & lakes",
  HERITAGE: "Heritage & nature",
  BORDER_TOWN: "Border town",
  CITY: "City",
  TRANSIT_HUB: "Transit hub",
};

export function DestinationCard({
  d,
  className,
}: {
  d: { name: string; slug: string; tagline: string | null; kind: string; imageUrl: string | null; imageAlt: string | null };
  className?: string;
}) {
  const Icon = d.kind === "PILGRIMAGE" ? Landmark : d.kind === "BORDER_TOWN" ? Briefcase : Mountain;
  return (
    <Link
      href={`/taxi-service/${d.slug}`}
      className={cn("group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl bg-forest-800 p-5 text-white ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-saffron/60", className)}
    >
      {d.imageUrl ? (
        <MediaImage src={d.imageUrl} alt={d.imageAlt || `${d.name}, Nepal`} fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 250" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id={`sky-${d.slug}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0E5E52" />
              <stop offset="1" stopColor="#123B35" />
            </linearGradient>
          </defs>
          <rect width="200" height="250" fill={`url(#sky-${d.slug})`} />
          <circle cx="150" cy="60" r="16" fill="#E8833A" opacity="0.85" />
          <path d="M0 170 L40 120 L62 140 L100 90 L130 125 L150 108 L200 150 L200 250 L0 250 Z" fill="#2C7A6C" />
          <path d="M100 90 L112 104 L104 103 L100 98 L94 106 L88 104 Z M40 120 L48 130 L42 129 L36 134 Z" fill="#FBF8F3" opacity="0.8" />
          <path d="M0 200 L50 165 L90 185 L140 150 L200 180 L200 250 L0 250 Z" fill="#18473F" />
        </svg>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent" aria-hidden />
      <div className="relative">
        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-saffron uppercase backdrop-blur">
          <Icon className="size-3" aria-hidden /> {KIND_LABEL[d.kind] ?? "Destination"}
        </span>
        <h3 className="font-heading text-xl font-semibold">{d.name}</h3>
        {d.tagline && <p className="mt-1 line-clamp-2 text-[13px] text-white/70">{d.tagline}</p>}
        <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-saffron opacity-80 transition-opacity group-hover:opacity-100">
          Plan this trip <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
