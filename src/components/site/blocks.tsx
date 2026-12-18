import Link from "next/link";
import { MediaImage } from "@/components/site/media-image";
import {
  ArrowRight,
  BusFront,
  Bus,
  Briefcase,
  Car,
  ChevronDown,
  ChevronRight,
  Clock,
  Flag,
  Gem,
  Heart,
  MapPin,
  Mountain,
  Phone,
  Plane,
  Repeat,
  Route,
  ShieldCheck,
  TrainFront,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { CtaAnchor, CtaLink } from "@/components/site/cta";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { Reveal } from "@/components/site/motion";
import { telHref, whatsappHref } from "@/lib/format";
import { breadcrumbSchema, type Crumb } from "@/lib/seo";
import { cn } from "@/lib/utils";

// ───────── Icons ─────────

const ICONS: Record<string, LucideIcon> = {
  car: Car,
  "map-pin": MapPin,
  route: Route,
  "arrow-right": ArrowRight,
  repeat: Repeat,
  plane: Plane,
  "train-front": TrainFront,
  mountain: Mountain,
  flag: Flag,
  briefcase: Briefcase,
  heart: Heart,
  users: Users,
  bus: Bus,
  "bus-front": BusFront,
  gem: Gem,
  "shield-check": ShieldCheck,
  clock: Clock,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Car;
  return <Icon className={className} aria-hidden />;
}

// ───────── JSON-LD ─────────

export function JsonLd({ data }: { data: object | null | (object | null)[] }) {
  const items = (Array.isArray(data) ? data : [data]).filter(Boolean);
  if (!items.length) return null;
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped is safe to inline.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(items.length === 1 ? items[0] : items).replace(/</g, "\\u003c") }}
    />
  );
}

// ───────── Layout primitives ─────────

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  action,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  action?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-10 flex flex-col gap-6 sm:mb-12",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p className={cn("eyebrow mb-3", tone === "dark" ? "text-saffron-700" : "text-saffron")}>
            <span className="h-px w-6 bg-current" aria-hidden />
            {eyebrow}
          </p>
        )}
        <h2 className={cn("text-3xl leading-[1.12] font-semibold sm:text-4xl lg:text-[44px]", tone === "dark" ? "text-forest" : "text-white")}>{title}</h2>
        {description && (
          <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", tone === "dark" ? "text-grey" : "text-white/70")}>{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className={cn("flex flex-wrap items-center gap-1.5 text-[13px]", tone === "light" ? "text-white/60" : "text-grey")}>
          {items.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
              {i === items.length - 1 ? (
                <span aria-current="page" className={tone === "light" ? "text-white" : "text-forest"}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="inline-block py-0.5 transition-colors hover:text-saffron">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** Navy page header used on inner pages. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  description,
  children,
  aside,
  image,
}: {
  /** Optional background photo; text sits on a dark gradient so it stays readable. */
  image?: { url: string | null; alt?: string | null } | null;
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className={cn("relative isolate overflow-hidden text-white", image?.url ? "bg-forest-950" : "bg-topo bg-forest")}>
      {image?.url ? (
        <>
          <MediaImage src={image.url} alt={image.alt || ""} fill priority sizes="100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/80 via-forest-950/45 to-forest-950/20" aria-hidden />
        </>
      ) : (
        <HeroLines />
      )}
      <div className={cn("container-x relative py-12 sm:py-16 lg:py-20", image?.url && "lg:py-24", aside && "grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start")}>
        <div>
          <Breadcrumbs items={crumbs} />
          {eyebrow && (
            <p className="eyebrow mb-4 text-saffron">
              <span className="h-px w-6 bg-current" aria-hidden />
              {eyebrow}
            </p>
          )}
          <h1 className="max-w-3xl text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-[56px]">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{description}</p>}
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}

/** Decorative gold contour lines (pure SVG, no image request). */
export function HeroLines({ className }: { className?: string }) {
  return (
    <svg className={cn("pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]", className)} viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <g fill="none" stroke="#E8833A" strokeWidth="1">
        <path d="M-50 520 C 200 430, 380 560, 620 470 S 1000 360, 1260 420" />
        <path d="M-50 560 C 220 470, 400 600, 640 510 S 1020 400, 1260 460" opacity="0.6" />
        <path d="M-50 480 C 180 390, 360 520, 600 430 S 980 320, 1260 380" opacity="0.4" />
      </g>
      <path d="M0 600 L140 470 L220 520 L360 380 L470 480 L560 420 L700 300 L820 430 L900 390 L1040 470 L1200 360 L1200 600 Z" fill="#18473F" opacity="0.9" />
      <path d="M700 300 L740 340 L720 338 L700 318 L680 345 L668 335 Z M360 380 L390 410 L372 408 L360 396 L345 412 Z" fill="#FBF8F3" opacity="0.5" />
    </svg>
  );
}

// ───────── FAQ ─────────

export function FaqList({ faqs, className }: { faqs: { id?: string; question: string; answer: string }[]; className?: string }) {
  return (
    <div className={cn("divide-y divide-line rounded-2xl border border-line bg-white", className)}>
      {faqs.map((f, i) => (
        <details key={f.id ?? i} className="group px-5 sm:px-6 [&_summary::-webkit-details-marker]:hidden" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-left font-heading text-[15.5px] font-semibold text-forest outline-none focus-visible:text-saffron-700 sm:text-base">
            {f.question}
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-sand transition-transform duration-300 group-open:rotate-180 group-open:bg-saffron">
              <ChevronDown className="size-4" aria-hidden />
            </span>
          </summary>
          <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-grey">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

// ───────── CTA band ─────────

export function CtaBand({
  title = "Ready when you are.",
  description = "Tell us where you are going. We will check vehicle availability and send you an itemised quotation — usually within the hour during business hours.",
  phone,
  whatsapp,
  bookHref = "/book",
}: {
  title?: string;
  description?: string;
  phone?: string;
  whatsapp?: string;
  bookHref?: string;
}) {
  const tel = telHref(phone);
  const wa = whatsappHref(whatsapp, "Hello, I would like a fare estimate.");
  return (
    <section className="container-x my-16 sm:my-20">
      <Reveal className="bg-topo relative overflow-hidden rounded-[28px] bg-forest px-6 py-12 text-white sm:px-12 sm:py-14">
        <HeroLines className="opacity-10" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
            <p className="mt-3 text-white/70">{description}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CtaLink href={bookHref} variant="gold" size="lg">
              Get Fare Estimate <ArrowRight />
            </CtaLink>
            {tel && (
              <CtaAnchor href={tel} variant="outlineLight" size="lg">
                <Phone /> Call Now
              </CtaAnchor>
            )}
            {wa && (
              <CtaAnchor href={wa} target="_blank" rel="noopener" variant="whatsapp" size="lg">
                <WhatsAppIcon /> WhatsApp
              </CtaAnchor>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

// ───────── Prose (safe, minimal markdown) ─────────

/**
 * Renders admin-authored text with a tiny, safe markdown subset:
 * "## heading", "- bullet", "*italic line*" and paragraphs. No raw HTML.
 */
export function Prose({ text, className }: { text: string; className?: string }) {
  const blocks = text.replace(/\r\n/g, "\n").split(/\n{2,}/);
  return (
    <div className={cn("space-y-5 text-[15.5px] leading-relaxed text-forest-700", className)}>
      {blocks.map((block, i) => {
        const b = block.trim();
        if (!b) return null;
        if (b.startsWith("## ")) return <h2 key={i} className="pt-4 text-2xl font-semibold text-forest">{b.slice(3)}</h2>;
        if (b.startsWith("### ")) return <h3 key={i} className="pt-2 text-xl font-semibold text-forest">{b.slice(4)}</h3>;
        const lines = b.split("\n");
        if (lines.every((l) => l.trim().startsWith("- ")))
          return (
            <ul key={i} className="space-y-2 pl-1">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-saffron" aria-hidden />
                  <span>{l.trim().slice(2)}</span>
                </li>
              ))}
            </ul>
          );
        if (/^\*[^*].*\*$/.test(b)) return <p key={i} className="text-sm text-grey italic">{b.slice(1, -1)}</p>;
        return <p key={i}>{b}</p>;
      })}
    </div>
  );
}
