// Popular routes. Distances are approximate road distances and durations are
// indicative — both are always presented as approximate and can be edited by
// an admin. No fares are seeded.

export type RouteSeed = {
  slug?: string;
  from: string;
  to: string;
  distanceKm?: number;
  durationText?: string;
  crossBorder?: boolean;
  borderCrossing?: string;
  summary: string;
  description: string;
  highlights: string[];
  popular?: boolean;
  seoTitle: string;
  seoDescription: string;
  faqs?: { q: string; a: string }[];
};

export const routes: RouteSeed[] = [
  {
    from: "gorakhpur",
    to: "kathmandu",
    distanceKm: 380,
    durationText: "10–12 hours",
    crossBorder: true,
    borderCrossing: "Sonauli–Bhairahawa",
    popular: true,
    summary: "A full-day road journey from eastern UP to Nepal's capital via Sonauli, Butwal and Mugling.",
    description:
      "The road heads north to the Sonauli–Bhairahawa crossing, then east along the hills via Butwal, Narayangarh and Mugling before climbing into the Kathmandu valley. The final hill sections are slow, so most travellers leave Gorakhpur early in the morning. Many families break the journey at Chitwan or add Manakamana on the way.",
    highlights: ["Border crossing at Sonauli", "Optional stop at Chitwan or Manakamana", "Valley sightseeing on arrival"],
    seoTitle: "Gorakhpur to Kathmandu Taxi | Cab via Sonauli Border",
    seoDescription:
      "Book a Gorakhpur to Kathmandu taxi via the Sonauli border. Cars, SUVs and Tempo Travellers with documentation guidance for Nepal travel.",
    faqs: [
      { q: "Can I travel from Gorakhpur to Kathmandu in one day?", a: "Yes, with an early start. Plan for 10–12 hours including the border crossing; road and weather conditions can add time." },
      { q: "Which documents do I need?", a: "Indian citizens generally need a valid passport or Election Commission voter ID. Vehicle permits for Nepal are arranged at the border. We confirm current requirements before your trip." },
    ],
  },
  {
    from: "gorakhpur",
    to: "pokhara",
    distanceKm: 290,
    durationText: "8–10 hours",
    crossBorder: true,
    borderCrossing: "Sonauli–Bhairahawa",
    popular: true,
    summary: "Cross at Sonauli and follow the scenic Siddhartha Highway through Palpa to the lakeside city.",
    description:
      "After crossing the border, the route climbs from Butwal along the Siddhartha Highway through Tansen (Palpa) and Syangja to Pokhara. It is a beautiful but winding drive, so we recommend SUVs or Innova-class cars for families and Tempo Travellers for groups.",
    highlights: ["Siddhartha Highway hill views", "Optional overnight at Tansen", "Gateway to Muktinath"],
    seoTitle: "Gorakhpur to Pokhara Taxi | Cab via Sonauli & Siddhartha Highway",
    seoDescription: "Book a Gorakhpur to Pokhara taxi via the Sonauli border and Siddhartha Highway. Cars, SUVs and Tempo Travellers.",
  },
  {
    from: "gorakhpur",
    to: "lumbini",
    distanceKm: 120,
    durationText: "3–4 hours",
    crossBorder: true,
    borderCrossing: "Sonauli–Bhairahawa",
    popular: true,
    summary: "The easiest Nepal trip from Gorakhpur — visit the birthplace of the Buddha.",
    description:
      "Lumbini is just 25 km beyond the Sonauli border, so it can be visited as a long day trip or as part of a Kushinagar–Lumbini Buddhist circuit. Cars stop outside the sacred garden; within the site visitors walk or use local electric rickshaws.",
    highlights: ["Maya Devi Temple", "International monasteries", "Combine with Kushinagar"],
    seoTitle: "Gorakhpur to Lumbini Taxi | Day Trip & Buddhist Circuit",
    seoDescription: "Book a Gorakhpur to Lumbini taxi via the Sonauli border for a day trip or Kushinagar–Lumbini Buddhist circuit.",
  },
  {
    from: "gorakhpur",
    to: "ayodhya",
    distanceKm: 135,
    durationText: "3 hours",
    popular: true,
    summary: "A comfortable pilgrimage drive to Ayodhya Dham along NH27.",
    description:
      "The drive to Ayodhya follows the NH27 highway via Basti. Most visitors go and return the same day, but an overnight stay lets you attend the evening aarti at Ram ki Paidi without rushing.",
    highlights: ["Ram Mandir darshan", "Same-day return possible", "Groups in Tempo Travellers"],
    seoTitle: "Gorakhpur to Ayodhya Taxi | One-Way & Round-Trip Cabs",
    seoDescription: "Book a Gorakhpur to Ayodhya taxi for Ram Mandir darshan. One-way and same-day return cabs, Innova and Tempo Travellers.",
  },
  {
    from: "gorakhpur",
    to: "lucknow",
    distanceKm: 270,
    durationText: "5–6 hours",
    popular: true,
    summary: "Fast highway travel to the state capital, with Ayodhya on the way.",
    description:
      "The route follows NH27 via Basti and Ayodhya, so a darshan stop is easy to add. We frequently run this route for airport drops at Lucknow and for families travelling for medical appointments.",
    highlights: ["Ayodhya stopover option", "Lucknow airport drops", "One-way available"],
    seoTitle: "Gorakhpur to Lucknow Taxi | One-Way Cab & Airport Drop",
    seoDescription: "Book a Gorakhpur to Lucknow taxi, one-way or round trip, including Lucknow airport drops and Ayodhya stopovers.",
  },
  {
    from: "gorakhpur",
    to: "varanasi",
    distanceKm: 210,
    durationText: "5 hours",
    popular: true,
    summary: "Connect Gorakhpur to Kashi for darshan, the ghats or onward flights.",
    description:
      "The road to Varanasi runs south through eastern UP. Combine Kashi Vishwanath darshan, the Ganga aarti and a visit to Sarnath, or use the route for flights from Varanasi airport.",
    highlights: ["Kashi Vishwanath darshan", "Sarnath add-on", "Varanasi airport drops"],
    seoTitle: "Gorakhpur to Varanasi Taxi | One-Way & Round-Trip Cabs",
    seoDescription: "Book a Gorakhpur to Varanasi taxi for darshan, Sarnath visits and Varanasi airport drops.",
  },
  {
    from: "gorakhpur",
    to: "prayagraj",
    distanceKm: 290,
    durationText: "6–7 hours",
    popular: true,
    summary: "Pilgrimage travel to the Triveni Sangam.",
    description:
      "Popular for Sangam snan and mela visits. During Magh Mela and Kumbh, vehicle movement near the Sangam is restricted and we plan drop points around the official traffic arrangements.",
    highlights: ["Sangam visits", "Mela-season planning", "Combine with Varanasi"],
    seoTitle: "Gorakhpur to Prayagraj Taxi | Sangam & Mela Cabs",
    seoDescription: "Book a Gorakhpur to Prayagraj taxi for Sangam visits and mela travel, with Varanasi add-on options.",
  },
  {
    from: "gorakhpur",
    to: "delhi",
    distanceKm: 780,
    durationText: "12–14 hours",
    popular: true,
    summary: "Long-distance travel to Delhi NCR via the Lucknow and Agra–Lucknow expressways.",
    description:
      "This is a long day on the road, usually via Lucknow and the expressways. We recommend comfortable MUVs or SUVs, an early start and, for larger families, a Tempo Traveller. Two-driver arrangements can be discussed for non-stop travel.",
    highlights: ["Expressway route", "One-way relocations", "Comfortable Innova-class cars"],
    seoTitle: "Gorakhpur to Delhi Taxi | One-Way Cab via Expressway",
    seoDescription: "Book a Gorakhpur to Delhi taxi, one-way or round trip, in comfortable sedans, Innova or Tempo Travellers.",
  },
  {
    from: "gorakhpur",
    to: "kushinagar",
    distanceKm: 53,
    durationText: "1.5 hours",
    popular: true,
    summary: "A short drive to the Mahaparinirvana Temple and Buddhist sites.",
    description:
      "Kushinagar is a half-day trip from Gorakhpur. The temples and stupas are close together, so a single car with a waiting driver is usually all you need.",
    highlights: ["Half-day trip", "Mahaparinirvana Temple", "Combine with Lumbini"],
    seoTitle: "Gorakhpur to Kushinagar Taxi | Half-Day & Buddhist Circuit",
    seoDescription: "Book a Gorakhpur to Kushinagar taxi for a half-day visit or a Buddhist circuit with Lumbini.",
  },
  {
    from: "gorakhpur",
    to: "muktinath",
    durationText: "2–3 days by road",
    crossBorder: true,
    borderCrossing: "Sonauli–Bhairahawa",
    popular: true,
    summary: "A multi-day Himalayan pilgrimage via Pokhara and Jomsom.",
    description:
      "The Muktinath yatra by road usually takes two to three days each way: Gorakhpur to Pokhara on day one, then Pokhara to Jomsom and Muktinath. The upper section beyond Beni is rough and weather-dependent, and local regulations may require a change to a local jeep. We confirm the vehicle plan, permits and itinerary before you book.",
    highlights: ["Via Pokhara and Jomsom", "Mountain-capable vehicles", "Permit and altitude guidance"],
    seoTitle: "Gorakhpur to Muktinath Taxi | Muktinath Yatra by Road",
    seoDescription: "Plan a Gorakhpur to Muktinath yatra by road via Pokhara and Jomsom, with suitable vehicles and permit guidance.",
  },
  {
    from: "lucknow",
    to: "ayodhya",
    distanceKm: 135,
    durationText: "2.5–3 hours",
    popular: true,
    summary: "The most popular pilgrimage day trip from Lucknow.",
    description:
      "Leave Lucknow in the morning, have darshan at the Ram Mandir and Hanuman Garhi, and return the same evening. Groups often choose a Tempo Traveller so the whole family can travel together.",
    highlights: ["Same-day return", "Ram Mandir darshan", "Lucknow airport pickups"],
    seoTitle: "Lucknow to Ayodhya Taxi | Same-Day Darshan Cabs",
    seoDescription: "Book a Lucknow to Ayodhya taxi for Ram Mandir darshan, one-way or same-day return, including airport pickups.",
  },
  {
    from: "lucknow",
    to: "varanasi",
    distanceKm: 310,
    durationText: "5–6 hours",
    popular: true,
    summary: "Intercity travel from Lucknow to Kashi.",
    description:
      "The route via Sultanpur or the Purvanchal Expressway makes Varanasi a comfortable half-day drive from Lucknow. Many travellers combine it with Ayodhya and Prayagraj in a three-city pilgrimage circuit.",
    highlights: ["Expressway option", "Ayodhya–Prayagraj–Varanasi circuit", "One-way available"],
    seoTitle: "Lucknow to Varanasi Taxi | One-Way & Pilgrimage Circuit",
    seoDescription: "Book a Lucknow to Varanasi taxi, one-way or as part of an Ayodhya–Prayagraj–Varanasi pilgrimage circuit.",
  },
  {
    from: "lucknow",
    to: "gorakhpur",
    distanceKm: 270,
    durationText: "5–6 hours",
    popular: true,
    summary: "Home-town travel and onward Nepal journeys from Lucknow.",
    description:
      "Popular with families flying into Lucknow and continuing home to eastern UP, and with travellers heading on to Nepal via Gorakhpur and Sonauli.",
    highlights: ["Lucknow airport pickups", "Ayodhya stopover", "Continue to Nepal"],
    seoTitle: "Lucknow to Gorakhpur Taxi | Airport Pickup & One-Way Cab",
    seoDescription: "Book a Lucknow to Gorakhpur taxi with airport pickup and optional Ayodhya stop, or continue to Nepal.",
  },
  {
    from: "varanasi",
    to: "kathmandu",
    distanceKm: 560,
    durationText: "13–15 hours",
    crossBorder: true,
    borderCrossing: "Sonauli–Bhairahawa",
    popular: true,
    summary: "Connect Kashi and Pashupatinath — a classic pilgrim journey.",
    description:
      "The journey usually goes via Gorakhpur and the Sonauli border, and is best split over two days with an overnight stop in Gorakhpur, Lumbini or Chitwan. It links two of the most important Shiva pilgrimages: Kashi Vishwanath and Pashupatinath.",
    highlights: ["Kashi to Pashupatinath", "Overnight stop recommended", "Tempo Travellers for groups"],
    seoTitle: "Varanasi to Kathmandu Taxi | Kashi–Pashupatinath by Road",
    seoDescription: "Book a Varanasi to Kathmandu taxi via Gorakhpur and Sonauli, linking Kashi Vishwanath and Pashupatinath.",
  },
  {
    slug: "delhi-to-nepal-taxi",
    from: "delhi",
    to: "kathmandu",
    durationText: "2 days by road",
    crossBorder: true,
    borderCrossing: "Sonauli–Bhairahawa or Rupaidiha–Nepalgunj",
    popular: true,
    summary: "Delhi to Nepal by road — a two-day journey with a planned overnight stop.",
    description:
      "Road travel from Delhi to Nepal is a long journey usually split into two days, with an overnight halt in Lucknow or Gorakhpur before crossing the border. We help choose the crossing that best suits your destination in Nepal and confirm permit eligibility for the vehicle.",
    highlights: ["Two-day itinerary", "Choice of border crossing", "Permit-eligible vehicles"],
    seoTitle: "Delhi to Nepal Taxi | Delhi to Kathmandu by Road",
    seoDescription: "Book a Delhi to Nepal taxi for road travel to Kathmandu, Pokhara or Lumbini with an overnight stop and border guidance.",
  },
];
