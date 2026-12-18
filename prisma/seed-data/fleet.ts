// Vehicle categories. Capacities are typical passenger seats (excluding the
// driver); exact seating and luggage depend on the specific vehicle and are
// confirmed with the quotation. No prices are seeded — the business adds and
// verifies tariffs from the admin panel.

type Group = "CAR" | "PREMIUM" | "VAN" | "BUS";
type Body = "HATCHBACK" | "SEDAN" | "SUV" | "MUV" | "VAN" | "MINIBUS" | "BUS";
type Ac = "AC" | "NON_AC" | "BOTH";

export type CategorySeed = {
  name: string;
  slug: string;
  group: Group;
  bodyStyle: Body;
  seatsMin?: number;
  seatsMax: number;
  luggageBags?: number;
  acType: Ac;
  features: string[];
  exampleModels: string[];
  shortDescription: string;
  description: string;
  idealFor: string[];
  featured?: boolean;
};

export const vehicleCategories: CategorySeed[] = [
  {
    name: "Hatchback",
    slug: "hatchback",
    group: "CAR",
    bodyStyle: "HATCHBACK",
    seatsMax: 4,
    luggageBags: 1,
    acType: "AC",
    features: ["Air conditioning", "Compact for city lanes", "Fuel efficient"],
    exampleModels: ["Maruti Suzuki Swift", "Hyundai Grand i10", "Maruti Suzuki WagonR"],
    shortDescription: "Economical cars for short city trips and couples travelling light.",
    description:
      "Hatchbacks are the most economical way to get around town. They are easy to park, handle narrow old-city lanes well and suit one or two travellers with light luggage.",
    idealFor: ["City errands", "Station drops", "Solo or couple travel"],
  },
  {
    name: "Sedan",
    slug: "sedan",
    group: "CAR",
    bodyStyle: "SEDAN",
    seatsMax: 4,
    luggageBags: 2,
    acType: "AC",
    features: ["Air conditioning", "Separate boot space", "Comfortable highway ride"],
    exampleModels: ["Maruti Suzuki Dzire", "Hyundai Aura", "Honda Amaze"],
    shortDescription: "The everyday choice for airport runs and outstation trips for up to four.",
    description:
      "A sedan offers a quieter ride and a proper boot for two medium suitcases. It is our most popular choice for one-way and round-trip outstation journeys for small families.",
    idealFor: ["Airport transfers", "One-way outstation", "Business travel"],
    featured: true,
  },
  {
    name: "Premium Sedan",
    slug: "premium-sedan",
    group: "PREMIUM",
    bodyStyle: "SEDAN",
    seatsMax: 4,
    luggageBags: 2,
    acType: "AC",
    features: ["Spacious rear seat", "Larger boot", "Refined cabin"],
    exampleModels: ["Honda City", "Hyundai Verna", "Skoda Slavia"],
    shortDescription: "More legroom and a smoother ride for corporate and long-distance travel.",
    description:
      "Premium sedans add rear legroom, better seats and a quieter cabin — well suited to executives, senior citizens and long highway days.",
    idealFor: ["Corporate guests", "Long highway trips", "Senior citizens"],
  },
  {
    name: "SUV",
    slug: "suv",
    group: "CAR",
    bodyStyle: "SUV",
    seatsMin: 6,
    seatsMax: 7,
    luggageBags: 3,
    acType: "AC",
    features: ["Higher ground clearance", "Seats for six to seven", "Handles rough roads"],
    exampleModels: ["Mahindra Scorpio-N", "Mahindra XUV700", "Tata Safari"],
    shortDescription: "Rugged and roomy — ideal for hill roads, Nepal trips and larger families.",
    description:
      "SUVs combine seating for larger families with the ground clearance needed for hill roads and rural routes. They are a popular choice for India–Nepal journeys.",
    idealFor: ["Hill stations", "Nepal road trips", "Families of six"],
    featured: true,
  },
  {
    name: "MUV",
    slug: "muv",
    group: "CAR",
    bodyStyle: "MUV",
    seatsMin: 6,
    seatsMax: 7,
    luggageBags: 3,
    acType: "AC",
    features: ["Three rows of seating", "Rear AC vents", "Easy entry and exit"],
    exampleModels: ["Maruti Suzuki XL6", "Kia Carens", "Mahindra Marazzo"],
    shortDescription: "Practical three-row seating for families on pilgrimages and outstation tours.",
    description:
      "Multi-utility vehicles are designed for people first: three rows, easy access and good rear air-conditioning. A practical family choice for temple circuits.",
    idealFor: ["Family pilgrimages", "Airport runs with luggage", "Group of six"],
  },
  {
    name: "Premium SUV",
    slug: "premium-suv",
    group: "PREMIUM",
    bodyStyle: "SUV",
    seatsMin: 6,
    seatsMax: 7,
    luggageBags: 4,
    acType: "AC",
    features: ["Leather upholstery", "Powerful engine", "Commanding road presence"],
    exampleModels: ["Toyota Fortuner", "MG Gloster", "Skoda Kodiaq"],
    shortDescription: "Full-size luxury SUVs for VIP guests, weddings and mountain journeys.",
    description:
      "Premium SUVs offer luxury, space and confidence on difficult roads. They are frequently requested for wedding couples, VIP movement and premium Nepal tours.",
    idealFor: ["VIP and corporate movement", "Weddings", "Premium tours"],
  },
  {
    name: "Luxury Cars",
    slug: "luxury-cars",
    group: "PREMIUM",
    bodyStyle: "SEDAN",
    seatsMax: 3,
    luggageBags: 2,
    acType: "AC",
    features: ["Chauffeur driven", "Executive rear seating", "Premium interiors"],
    exampleModels: ["Mercedes-Benz E-Class", "BMW 5 Series", "Audi A6"],
    shortDescription: "Chauffeur-driven luxury sedans for weddings, events and executive travel.",
    description:
      "Our luxury car service provides chauffeur-driven executive sedans for wedding entries, corporate guests and special occasions. Availability varies by city and must be reserved in advance.",
    idealFor: ["Wedding car", "Executive transfers", "Special occasions"],
    featured: true,
  },
  {
    name: "Toyota Innova Crysta",
    slug: "innova-crysta",
    group: "CAR",
    bodyStyle: "MUV",
    seatsMin: 6,
    seatsMax: 7,
    luggageBags: 3,
    acType: "AC",
    features: ["Captain seats (select vehicles)", "Excellent long-distance comfort", "Rear AC"],
    exampleModels: ["Toyota Innova Crysta"],
    shortDescription: "India's favourite long-distance family car — reliable, roomy and comfortable.",
    description:
      "The Innova Crysta is the benchmark for comfortable outstation travel in India. Ask for the captain-seat configuration if you want more space in the middle row.",
    idealFor: ["Outstation family trips", "Pilgrimages", "Nepal tours"],
    featured: true,
  },
  {
    name: "Toyota Innova Hycross",
    slug: "innova-hycross",
    group: "PREMIUM",
    bodyStyle: "MUV",
    seatsMin: 6,
    seatsMax: 7,
    luggageBags: 3,
    acType: "AC",
    features: ["Hybrid powertrain (select variants)", "Quiet, smooth cabin", "Modern safety features"],
    exampleModels: ["Toyota Innova Hycross"],
    shortDescription: "The newer, quieter Innova with a refined ride for premium family travel.",
    description:
      "The Innova Hycross brings a smoother, quieter cabin and modern features to the Innova formula — a premium choice for families and corporate groups.",
    idealFor: ["Premium family travel", "Corporate groups", "Airport transfers"],
  },
  {
    name: "Maruti Suzuki Ertiga",
    slug: "ertiga",
    group: "CAR",
    bodyStyle: "MUV",
    seatsMin: 6,
    seatsMax: 6,
    luggageBags: 2,
    acType: "AC",
    features: ["Seven-seat layout", "Economical to run", "Rear AC vents"],
    exampleModels: ["Maruti Suzuki Ertiga"],
    shortDescription: "An economical seven-seater for families on a budget.",
    description:
      "The Ertiga offers three-row seating at a lower running cost than larger MUVs. Luggage space is limited when all seats are in use, so tell us how many bags you are carrying.",
    idealFor: ["Budget family trips", "Short outstation", "Temple visits"],
  },
  {
    name: "Force Traveller",
    slug: "force-traveller",
    group: "VAN",
    bodyStyle: "VAN",
    seatsMin: 20,
    seatsMax: 26,
    luggageBags: 15,
    acType: "BOTH",
    features: ["Large group capacity", "Roof carrier on select vehicles", "AC and non-AC options"],
    exampleModels: ["Force Traveller 26-seater", "Force Traveller 3700 (long wheelbase)"],
    shortDescription: "Larger Traveller vans for groups of 20 or more.",
    description:
      "Long-wheelbase Force Traveller vans carry large groups in one vehicle — practical for school trips, office outings and pilgrim groups who want to stay together.",
    idealFor: ["Large pilgrim groups", "Office outings", "School and college trips"],
  },
  {
    name: "Tempo Traveller",
    slug: "tempo-traveller",
    group: "VAN",
    bodyStyle: "VAN",
    seatsMin: 9,
    seatsMax: 17,
    luggageBags: 10,
    acType: "BOTH",
    features: ["Push-back seats", "Ample headroom", "Luggage carrier", "AC and non-AC options"],
    exampleModels: ["Force Traveller 12-seater", "Force Traveller 17-seater"],
    shortDescription: "The go-to vehicle for family groups, pilgrimages and Nepal tours.",
    description:
      "Tempo Travellers let a group of 9 to 17 travel together with room for luggage. They are the most requested vehicle for India–Nepal pilgrim tours, weddings and family holidays. Seat layout and amenities vary by vehicle and are confirmed with your quotation.",
    idealFor: ["Family groups", "Nepal pilgrim tours", "Wedding guests"],
    featured: true,
  },
  {
    name: "Maharaja Tempo Traveller",
    slug: "maharaja-tempo-traveller",
    group: "PREMIUM",
    bodyStyle: "VAN",
    seatsMin: 9,
    seatsMax: 12,
    luggageBags: 8,
    acType: "AC",
    features: ["Luxury recliner seats", "Ambient lighting", "Entertainment system (select vehicles)", "Extra legroom"],
    exampleModels: ["Maharaja-configured Force Traveller"],
    shortDescription: "Luxury Traveller with recliner seats for premium group travel.",
    description:
      "Maharaja Tempo Travellers are refitted with fewer, wider recliner seats and premium interiors, giving groups a lounge-like ride on long journeys.",
    idealFor: ["Premium group tours", "Wedding families", "Long-distance comfort"],
  },
  {
    name: "Force Urbania",
    slug: "force-urbania",
    group: "VAN",
    bodyStyle: "VAN",
    seatsMin: 10,
    seatsMax: 17,
    luggageBags: 10,
    acType: "AC",
    features: ["Modern monocoque van", "Individual reclining seats", "Large windows", "Roof AC ducts"],
    exampleModels: ["Force Urbania 10+1", "Force Urbania 13+1", "Force Urbania 17+1"],
    shortDescription: "A modern premium van with a car-like ride for group travel.",
    description:
      "Force Urbania is a newer generation of passenger van with a smoother, quieter ride, individual reclining seats and large windows. A premium alternative to the classic Tempo Traveller.",
    idealFor: ["Corporate groups", "Premium family tours", "Airport group transfers"],
    featured: true,
  },
  {
    name: "Mini Bus",
    slug: "mini-bus",
    group: "BUS",
    bodyStyle: "MINIBUS",
    seatsMin: 20,
    seatsMax: 32,
    luggageBags: 20,
    acType: "BOTH",
    features: ["Coach-style seating", "Under-floor or rear luggage space", "AC and non-AC options"],
    exampleModels: ["Tata Starbus", "Eicher Skyline"],
    shortDescription: "Compact buses for mid-sized groups and wedding parties.",
    description:
      "Mini buses suit groups of 20 to 32 — wedding baraat movement, staff transport and pilgrim groups visiting several temples in a day.",
    idealFor: ["Wedding baraat", "Staff transport", "Mid-size pilgrim groups"],
  },
  {
    name: "Luxury Bus",
    slug: "luxury-bus",
    group: "BUS",
    bodyStyle: "BUS",
    seatsMin: 35,
    seatsMax: 45,
    luggageBags: 40,
    acType: "AC",
    features: ["Push-back seats", "Large luggage bays", "Air suspension (select vehicles)"],
    exampleModels: ["Volvo 9600-class coach", "Scania/Bharat Benz luxury coach"],
    shortDescription: "Premium coaches for long-distance group tours and events.",
    description:
      "Luxury buses offer a premium experience for large groups — air-conditioned cabins, reclining seats and generous luggage bays for multi-day tours.",
    idealFor: ["Conference and event groups", "Long tours", "Large weddings"],
  },
  {
    name: "AC Coach",
    slug: "ac-coach",
    group: "BUS",
    bodyStyle: "BUS",
    seatsMin: 35,
    seatsMax: 50,
    luggageBags: 35,
    acType: "AC",
    features: ["Air conditioning", "Two-by-two seating", "Luggage hold"],
    exampleModels: ["35-, 41- and 49-seater AC coaches"],
    shortDescription: "Air-conditioned coaches for large groups on a sensible budget.",
    description:
      "Standard AC coaches move large groups comfortably at a lower cost than luxury buses — ideal for pilgrimages, school trips and corporate offsites.",
    idealFor: ["School trips", "Pilgrim groups", "Corporate offsites"],
  },
  {
    name: "Non-AC Coach",
    slug: "non-ac-coach",
    group: "BUS",
    bodyStyle: "BUS",
    seatsMin: 35,
    seatsMax: 55,
    luggageBags: 35,
    acType: "NON_AC",
    features: ["Economical group travel", "High seating capacity", "Luggage hold"],
    exampleModels: ["35- to 55-seater coaches"],
    shortDescription: "The most economical way to move a large group.",
    description:
      "Non-AC coaches are the budget option for large groups travelling in cooler months or over shorter distances.",
    idealFor: ["Budget group travel", "Village and rural routes", "Short-distance events"],
  },
];

export type ServiceSeed = {
  slug: string;
  title: string;
  icon: string;
  shortDescription: string;
  body: string;
  benefits: string[];
  journeyType?: "LOCAL" | "ONE_WAY" | "ROUND_TRIP" | "AIRPORT_TRANSFER" | "RAILWAY_TRANSFER" | "OUTSTATION" | "NEPAL_TRAVEL";
  featured?: boolean;
  seoTitle: string;
  seoDescription: string;
};

export const services: ServiceSeed[] = [
  {
    slug: "local-taxi",
    title: "Local City Taxi",
    icon: "map-pin",
    journeyType: "LOCAL",
    featured: true,
    shortDescription: "Hourly packages and point-to-point rides within the city.",
    body:
      "Hire a car with a driver for shopping, family visits, hospital appointments or a day of sightseeing. Local packages are usually booked by hours and kilometres (for example 4 hours / 40 km or 8 hours / 80 km), with extra time and distance charged as agreed in your quotation.",
    benefits: ["Hourly and full-day packages", "Driver waits between stops", "Cars, SUVs and vans available"],
    seoTitle: "Local Taxi Service | Hourly Car Rental with Driver",
    seoDescription: "Book a local taxi with driver for city errands, family visits and sightseeing. Hourly and full-day packages in your city.",
  },
  {
    slug: "outstation-taxi",
    title: "Outstation Taxi",
    icon: "route",
    journeyType: "OUTSTATION",
    featured: true,
    shortDescription: "Comfortable intercity travel with experienced highway drivers.",
    body:
      "Travel between cities in a private car with a driver who knows the highways. Outstation trips are typically priced per kilometre with a minimum daily distance, plus driver allowance, tolls, parking and state taxes where applicable — all itemised in your quotation before you confirm.",
    benefits: ["Door-to-door travel", "Stops on your schedule", "Transparent itemised quotes"],
    seoTitle: "Outstation Taxi Booking | Intercity Cabs with Driver",
    seoDescription: "Book an outstation taxi for intercity travel across India and Nepal. Sedans, SUVs, Innova and Tempo Travellers with experienced drivers.",
  },
  {
    slug: "one-way-taxi",
    title: "One-Way Taxi",
    icon: "arrow-right",
    journeyType: "ONE_WAY",
    featured: true,
    shortDescription: "Pay for a single drop instead of a full round trip.",
    body:
      "Going one way? A one-way cab takes you from your doorstep to your destination without committing to a return journey. Availability and pricing depend on the route, so tell us your cities and date and we will quote accordingly.",
    benefits: ["No return fare on eligible routes", "Ideal for relocations and airport drops", "Popular intercity routes covered"],
    seoTitle: "One-Way Taxi Service | Intercity One-Way Cab Booking",
    seoDescription: "Book a one-way taxi for intercity drops. Pay for the journey you take on eligible routes across Uttar Pradesh, Delhi and Nepal.",
  },
  {
    slug: "round-trip-taxi",
    title: "Round-Trip Taxi",
    icon: "repeat",
    journeyType: "ROUND_TRIP",
    shortDescription: "Keep the same car and driver for your whole trip.",
    body:
      "For multi-day journeys, keep one car and driver from departure to return. Your driver stays with you, so you can change plans, add sightseeing stops and travel at your own pace.",
    benefits: ["Same driver throughout", "Flexible daily itinerary", "Best for multi-city tours"],
    seoTitle: "Round-Trip Taxi | Multi-Day Car Rental with Driver",
    seoDescription: "Book a round-trip taxi with the same car and driver for multi-day tours, pilgrimages and family holidays.",
  },
  {
    slug: "airport-transfer",
    title: "Airport Transfers",
    icon: "plane",
    journeyType: "AIRPORT_TRANSFER",
    featured: true,
    shortDescription: "Punctual pickups and drops with flight tracking on request.",
    body:
      "Share your flight number and we will plan the pickup around your arrival time. For departures, we schedule pickups with a comfortable buffer for check-in and traffic.",
    benefits: ["Flight-time based pickups", "Meet and greet on request", "Cars and vans for groups"],
    seoTitle: "Airport Taxi Service | Airport Pickup & Drop Cabs",
    seoDescription: "Book an airport taxi for pickup or drop at Gorakhpur, Lucknow, Varanasi, Ayodhya, Delhi and other airports.",
  },
  {
    slug: "railway-station-transfer",
    title: "Railway Station Transfers",
    icon: "train-front",
    journeyType: "RAILWAY_TRANSFER",
    shortDescription: "Station pickups planned around your train number.",
    body:
      "Trains run late; our drivers plan for it. Share your train number and coach details and your driver will be ready when you arrive — useful for families with luggage and elderly travellers.",
    benefits: ["Pickups planned to train timings", "Help with luggage on request", "All major stations covered"],
    seoTitle: "Railway Station Taxi | Station Pickup & Drop Cabs",
    seoDescription: "Book a taxi from Gorakhpur Junction, Lucknow Charbagh, Varanasi Junction, New Delhi and other stations.",
  },
  {
    slug: "india-nepal-taxi",
    title: "India to Nepal Taxi",
    icon: "mountain",
    journeyType: "NEPAL_TRAVEL",
    featured: true,
    shortDescription: "Road journeys from India to Lumbini, Pokhara, Kathmandu and beyond.",
    body:
      "We specialise in road travel from Gorakhpur, Varanasi, Lucknow and Delhi into Nepal via border crossings such as Sonauli–Bhairahawa. Before you book we confirm traveller documents, vehicle permit eligibility and any cross-border charges, so there are no surprises at the border.",
    benefits: ["Border documentation guidance", "Permit-eligible vehicles", "Pilgrimage and holiday itineraries"],
    seoTitle: "India to Nepal Taxi | Gorakhpur to Kathmandu, Pokhara & Lumbini",
    seoDescription: "Book an India to Nepal taxi from Gorakhpur, Varanasi or Delhi to Kathmandu, Pokhara, Lumbini and Muktinath with border guidance.",
  },
  {
    slug: "nepal-india-taxi",
    title: "Nepal to India Taxi",
    icon: "flag",
    journeyType: "NEPAL_TRAVEL",
    shortDescription: "Return and one-way trips from Nepal to Indian cities.",
    body:
      "Travelling from Nepal into India? We arrange vehicles from Kathmandu, Pokhara, Lumbini and border towns to Gorakhpur, Varanasi, Lucknow, Ayodhya and Delhi, including station and airport drops on the Indian side.",
    benefits: ["Pickups from Nepal cities and border towns", "Drops at Indian stations and airports", "Help with crossing formalities"],
    seoTitle: "Nepal to India Taxi | Kathmandu & Pokhara to Gorakhpur Cabs",
    seoDescription: "Book a taxi from Kathmandu, Pokhara or Lumbini to Gorakhpur, Varanasi, Lucknow, Ayodhya and Delhi.",
  },
  {
    slug: "corporate-car-rental",
    title: "Corporate Car Rental",
    icon: "briefcase",
    shortDescription: "Reliable transport for employees, guests and events.",
    body:
      "From daily executive travel to airport movement for visiting teams and event transport, we provide professional drivers and well-presented vehicles. Monthly arrangements and consolidated billing can be discussed for regular business needs.",
    benefits: ["Professional chauffeurs", "Consolidated invoicing on request", "Event and conference logistics"],
    seoTitle: "Corporate Car Rental | Business Taxi & Employee Transport",
    seoDescription: "Corporate car rental with professional chauffeurs for executives, visiting guests and events.",
  },
  {
    slug: "wedding-transportation",
    title: "Wedding Transportation",
    icon: "heart",
    shortDescription: "Decorated cars, guest shuttles and baraat buses.",
    body:
      "Coordinate every vehicle for your wedding with one team — a luxury car for the couple, Tempo Travellers and buses for guests, and station and airport pickups for relatives arriving from out of town.",
    benefits: ["Luxury wedding cars", "Guest shuttles and buses", "Single point of coordination"],
    seoTitle: "Wedding Car Rental & Guest Transport | Luxury Cars and Buses",
    seoDescription: "Book luxury wedding cars, Tempo Travellers and buses for guest transport and baraat movement.",
  },
  {
    slug: "family-tours",
    title: "Family Tours",
    icon: "users",
    shortDescription: "Relaxed multi-day trips planned around your family.",
    body:
      "Plan holidays and pilgrimages with a car or van sized for your family, a patient driver and an itinerary that leaves time for rest stops and meals.",
    benefits: ["Vehicles sized to your group", "Child and senior friendly pacing", "Pilgrimage and holiday circuits"],
    seoTitle: "Family Tour Taxi Packages | Car & Tempo Traveller Hire",
    seoDescription: "Family tour taxis and Tempo Travellers for holidays and pilgrimages across North India and Nepal.",
  },
  {
    slug: "group-transportation",
    title: "Group Transportation",
    icon: "bus",
    shortDescription: "Tempo Travellers, Urbanias and buses for groups of any size.",
    body:
      "Schools, offices, religious groups and travel agents rely on us to move groups safely. We match the vehicle — or combination of vehicles — to your headcount and luggage.",
    benefits: ["9 to 50+ seat options", "Multiple vehicles coordinated", "Experienced group drivers"],
    seoTitle: "Group Transportation | Tempo Traveller, Urbania & Bus Hire",
    seoDescription: "Group transport with Tempo Travellers, Force Urbania and buses for schools, offices and pilgrim groups.",
  },
  {
    slug: "bus-rental",
    title: "Bus Rental",
    icon: "bus-front",
    featured: true,
    shortDescription: "Mini buses, AC and luxury coaches for large groups.",
    body:
      "Hire a mini bus, AC coach or luxury bus with an experienced driver for weddings, pilgrimages, school trips and corporate events. Bus availability is limited during the wedding season, so early enquiries are recommended.",
    benefits: ["20 to 50+ seat buses", "AC and non-AC options", "Local and outstation hire"],
    seoTitle: "Bus Rental Service | Mini Bus, AC Coach & Luxury Bus Hire",
    seoDescription: "Bus rental for weddings, pilgrimages, school and corporate trips. Mini buses, AC coaches and luxury buses with drivers.",
  },
  {
    slug: "luxury-car-rental",
    title: "Luxury Transportation",
    icon: "gem",
    shortDescription: "Chauffeur-driven luxury sedans and premium SUVs.",
    body:
      "For VIP guests, weddings and special occasions, we arrange chauffeur-driven luxury sedans and premium SUVs. Availability varies by city, so please enquire early.",
    benefits: ["Executive sedans and premium SUVs", "Uniformed chauffeurs on request", "Weddings and VIP movement"],
    seoTitle: "Luxury Car Rental with Chauffeur | Mercedes, BMW, Fortuner",
    seoDescription: "Chauffeur-driven luxury car rental for weddings, VIP guests and corporate events.",
  },
];
