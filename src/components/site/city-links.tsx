import Link from "next/link";

type CityLink = { name: string; slug: string };

/** Map-pin outline (lucide "map-pin"), defined once per grid and referenced by each link to keep the page light. */
const PIN_ID = "city-link-pin";

/** A–Z grid of links to every city page ("Taxi service in other cities"). */
export function CityLinks({
  cities,
  currentSlug,
  title = "Taxi service in other cities",
  className = "",
}: {
  cities: CityLink[];
  currentSlug?: string;
  title?: string;
  className?: string;
}) {
  const list = cities.filter((c) => c.slug !== currentSlug);
  if (!list.length) return null;
  return (
    <section aria-labelledby="city-links-title" className={`section-y ${className}`}>
      <svg aria-hidden width="0" height="0" className="absolute">
        <symbol id={PIN_ID} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
          <circle cx="12" cy="10" r="3" />
        </symbol>
      </svg>
      <div className="container-x">
        <h2 id="city-links-title" className="font-heading text-2xl font-semibold text-forest sm:text-3xl">
          {title}
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {list.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/taxi-service/${c.slug}`}
                className="group flex items-start gap-1.5 rounded-md py-1.5 text-sm text-forest-700 hover:text-saffron-700"
              >
                <svg aria-hidden className="mt-0.5 size-3.5 shrink-0 text-saffron group-hover:text-saffron-700"><use href={`#${PIN_ID}`} /></svg>
                <span>Taxi Service in {c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
