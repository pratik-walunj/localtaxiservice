/**
 * Question-and-answer pairs for a city page, built only from facts already on
 * that page (its editorial content, airports/stations, the fleet and the
 * booking policy). Clear Q&A helps search snippets and AI answer engines quote
 * the page accurately. Nothing here invents prices, distances or timings.
 */
type Faq = { question: string; answer: string };

const list = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

const sentence = (s: string) => (/[.!?]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`);

export function cityFaqs(opts: {
  city: { name: string; localServices: string | null; travelTips: string[]; attractions: string[] };
  airports: string[];
  stations: string[];
  vehicles: string[];
  hasVerifiedPrices: boolean;
  hasWhatsApp: boolean;
  isNepal: boolean;
}): Faq[] {
  const { city: c } = opts;
  const out: Faq[] = [];

  out.push({
    question: `How do I book a taxi in ${c.name}?`,
    answer: `Send your pickup point, destination, travel date and number of passengers using the booking form on this page${opts.hasWhatsApp ? " or on WhatsApp" : ""}. We check which vehicle is actually available for your date and send a free, itemised quotation. Your booking is confirmed only after you accept that quotation.`,
  });

  if (c.localServices) {
    out.push({ question: `What taxi services are available in ${c.name}?`, answer: sentence(c.localServices) });
  }

  if (opts.vehicles.length) {
    out.push({
      question: `Which vehicles can I book in ${c.name}?`,
      answer: `You can request a ${list(opts.vehicles)}. The exact vehicle depends on availability for your date and is confirmed in your quotation.`,
    });
  }

  if (opts.airports.length || opts.stations.length) {
    const places = [...opts.airports, ...opts.stations];
    out.push({
      question: `Do you provide airport and railway station transfers in ${c.name}?`,
      answer: `Yes. We arrange pickups and drops at ${list(places)}. Share your flight or train number when booking so the pickup can be planned around your arrival.`,
    });
  }

  out.push({
    question: `How much does a taxi cost in ${c.name}?`,
    answer: opts.hasVerifiedPrices
      ? `Verified fares for some routes are listed on this page. For any other journey, the fare depends on the vehicle, distance, tolls, parking and any state or border permits, and we send an itemised quotation before you confirm.`
      : `The fare depends on the vehicle, distance, tolls, parking and any state or border permits. We send an itemised quotation before you confirm, so you know the full price in advance.`,
  });

  if (c.travelTips.length) {
    out.push({
      question: `What should I know before travelling by taxi in ${c.name}?`,
      answer: c.travelTips.map(sentence).join(" "),
    });
  }

  if (c.attractions.length) {
    out.push({
      question: `Which places can I visit by taxi in and around ${c.name}?`,
      answer: `Popular places include ${list(c.attractions)}. We can plan a full-day sightseeing trip or add these stops to an outstation journey.`,
    });
  }

  if (opts.isNepal) {
    out.push({
      question: `Can I travel to ${c.name} from India by taxi?`,
      answer:
        "Yes, subject to confirmation. Cross-border travel requirements, permits, vehicle eligibility and any applicable charges must be confirmed before booking, and we check these for your date and vehicle in your quotation.",
    });
  }

  return out;
}

/** Merge FAQ lists, keeping the first occurrence of each question. */
export function mergeFaqs(...lists: Faq[][]): Faq[] {
  const seen = new Set<string>();
  return lists.flat().filter((f) => {
    const k = f.question.trim().toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
