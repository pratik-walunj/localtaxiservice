import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { FacebookIcon, GoogleIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon, XIcon, YoutubeIcon } from "@/components/site/brand-icons";
import { getFeaturedCities, getNepalDestinations, getPopularRoutes, getVehicleCategories } from "@/lib/data";
import { formatPhone, telHref, whatsappHref } from "@/lib/format";
import { getSettings } from "@/lib/site";

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-heading text-sm font-semibold tracking-wide text-white">{title}</h2>
      <ul className="space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

function FLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="inline-block py-0.5 text-white/60 transition-colors hover:text-saffron">
        {children}
      </Link>
    </li>
  );
}

export async function Footer() {
  const [s, cities, routes, nepal, vehicles] = await Promise.all([
    getSettings(),
    getFeaturedCities(),
    getPopularRoutes(8),
    getNepalDestinations(),
    getVehicleCategories(),
  ]);
  const tel = telHref(s.phone);
  const wa = whatsappHref(s.whatsapp);
  const socials = [
    { href: s.socials.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: s.socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: s.socials.youtube, label: "YouTube", Icon: YoutubeIcon },
    { href: s.socials.x, label: "X", Icon: XIcon },
    { href: s.socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: s.socials.google, label: "Google Business Profile", Icon: GoogleIcon },
  ].filter((x) => x.href);
  const address = [s.addressLine, s.city, s.state, s.postalCode].filter(Boolean).join(", ");

  return (
    <footer className="bg-forest-950 pb-24 text-white md:pb-0">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_2.7fr] lg:gap-16">
        <div>
          <Logo name={s.businessName} tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            {s.aboutText ||
              "Private cars, Tempo Travellers, Force Urbania and buses with experienced drivers for local, outstation and India–Nepal journeys."}
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {tel && (
              <li>
                <a href={tel} className="flex items-center gap-3 text-white/80 hover:text-saffron">
                  <Phone className="size-4 text-saffron" /> {s.phoneDisplay || formatPhone(s.phone)}
                </a>
              </li>
            )}
            {wa && (
              <li>
                <a href={wa} target="_blank" rel="noopener" className="flex items-center gap-3 text-white/80 hover:text-saffron">
                  <WhatsAppIcon className="size-4 text-saffron" /> WhatsApp {formatPhone(s.whatsapp)}
                </a>
              </li>
            )}
            {s.email && (
              <li>
                <a href={`mailto:${s.email}`} className="flex items-center gap-3 text-white/80 hover:text-saffron">
                  <Mail className="size-4 text-saffron" /> {s.email}
                </a>
              </li>
            )}
            {address && (
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="mt-0.5 size-4 shrink-0 text-saffron" /> {address}
              </li>
            )}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href!}
                    target="_blank"
                    rel="noopener"
                    aria-label={label}
                    className="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-saffron hover:text-saffron"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">
          <Col title="Quick links">
            <FLink href="/book">Book a taxi</FLink>
            <FLink href="/services">All services</FLink>
            <FLink href="/fleet">Our fleet</FLink>
            <FLink href="/routes">Popular routes</FLink>
            <FLink href="/taxi-service">City directory</FLink>
            <FLink href="/nepal-taxi">Nepal taxi</FLink>
            <FLink href="/contact">Contact</FLink>
          </Col>
          <Col title="Vehicles">
            {vehicles
              .filter((v) => v.isFeatured)
              .slice(0, 8)
              .map((v) => (
                <FLink key={v.slug} href={`/fleet/${v.slug}`}>
                  {v.name}
                </FLink>
              ))}
            <FLink href="/fleet">View all vehicles</FLink>
          </Col>
          <Col title="Popular routes">
            {routes.map((r) => (
              <FLink key={r.slug} href={`/routes/${r.slug}`}>
                {r.fromCity.name} to {r.toCity.name}
              </FLink>
            ))}
          </Col>
          <Col title="Popular cities">
            {cities.slice(0, 9).map((c) => (
              <FLink key={c.slug} href={`/taxi-service/${c.slug}`}>
                Taxi in {c.name}
              </FLink>
            ))}
          </Col>
          <Col title="Nepal destinations">
            {nepal.slice(0, 9).map((c) => (
              <FLink key={c.slug} href={`/taxi-service/${c.slug}`}>
                {c.name}
              </FLink>
            ))}
          </Col>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {s.legalName || s.businessName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/privacy-policy" className="inline-block py-0.5 hover:text-saffron">Privacy Policy</Link></li>
            <li><Link href="/photo-credits" className="inline-block py-0.5 hover:text-saffron">Photo credits</Link></li>
            <li><Link href="/terms-and-conditions" className="inline-block py-0.5 hover:text-saffron">Terms &amp; Conditions</Link></li>
            <li><Link href="/cancellation-policy" className="inline-block py-0.5 hover:text-saffron">Cancellation Policy</Link></li>
            <li><Link href="/sitemap.xml" className="inline-block py-0.5 hover:text-saffron">Sitemap</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
