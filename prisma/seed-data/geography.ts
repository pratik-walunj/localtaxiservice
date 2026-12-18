// Initial geography for Local Taxi Service.
// Source: the business's city directory + Nepal destinations from the brief.
// Duplicate / renamed places are handled with `aliases` (searchable alternate
// names) and `canonical` (an alias record that redirects to the main page).

export type LocationKindSeed =
  | "CITY"
  | "PILGRIMAGE"
  | "HILL_STATION"
  | "HERITAGE"
  | "BORDER_TOWN"
  | "TRANSIT_HUB";

export type CitySeed = {
  name: string;
  slug: string;
  state: string; // state slug
  country: "IN" | "NP";
  kind?: LocationKindSeed;
  aliases?: string[];
  canonical?: string; // slug of the main city this record redirects to
  featured?: boolean;
  nepalGateway?: boolean;
};

export const countries = [
  { name: "India", code: "IN", slug: "india", sortOrder: 1 },
  { name: "Nepal", code: "NP", slug: "nepal", sortOrder: 2 },
];

export const states: { name: string; slug: string; country: "IN" | "NP" }[] = [
  { name: "Uttar Pradesh", slug: "uttar-pradesh", country: "IN" },
  { name: "Delhi", slug: "delhi-nct", country: "IN" },
  { name: "Haryana", slug: "haryana", country: "IN" },
  { name: "Punjab", slug: "punjab", country: "IN" },
  { name: "Chandigarh", slug: "chandigarh-ut", country: "IN" },
  { name: "Rajasthan", slug: "rajasthan", country: "IN" },
  { name: "Uttarakhand", slug: "uttarakhand", country: "IN" },
  { name: "Himachal Pradesh", slug: "himachal-pradesh", country: "IN" },
  { name: "Madhya Pradesh", slug: "madhya-pradesh", country: "IN" },
  { name: "Maharashtra", slug: "maharashtra", country: "IN" },
  { name: "Bihar", slug: "bihar", country: "IN" },
  { name: "Gujarat", slug: "gujarat", country: "IN" },
  { name: "Bagmati Province", slug: "bagmati-province", country: "NP" },
  { name: "Gandaki Province", slug: "gandaki-province", country: "NP" },
  { name: "Lumbini Province", slug: "lumbini-province", country: "NP" },
  { name: "Madhesh Province", slug: "madhesh-province", country: "NP" },
];

const up = (
  name: string,
  slug: string,
  extra: Partial<CitySeed> = {},
): CitySeed => ({ name, slug, state: "uttar-pradesh", country: "IN", ...extra });

export const cities: CitySeed[] = [
  // ── Uttar Pradesh ──
  up("Agra", "agra", { kind: "HERITAGE", featured: true }),
  up("Aligarh", "aligarh"),
  up("Ambedkar Nagar", "ambedkar-nagar", { aliases: ["Akbarpur"] }),
  up("Ayodhya", "ayodhya", { kind: "PILGRIMAGE", featured: true, aliases: ["Faizabad", "Ayodhya Dham"] }),
  up("Azamgarh", "azamgarh"),
  up("Baghpat", "baghpat"),
  up("Bahraich", "bahraich"),
  up("Ballia", "ballia"),
  up("Balrampur", "balrampur"),
  up("Bareilly", "bareilly"),
  up("Basti", "basti"),
  up("Bijnor", "bijnor"),
  up("Bulandshahr", "bulandshahr"),
  up("Chitrakoot", "chitrakoot", { kind: "PILGRIMAGE" }),
  up("Etawah", "etawah"),
  up("Ghaziabad", "ghaziabad"),
  up("Gonda", "gonda"),
  up("Gorakhpur", "gorakhpur", { featured: true, nepalGateway: true }),
  up("Hapur", "hapur"),
  up("Hardoi", "hardoi"),
  up("Jaunpur", "jaunpur"),
  up("Jhansi", "jhansi"),
  up("Kannauj", "kannauj"),
  up("Kanpur", "kanpur"),
  up("Kanpur Dehat", "kanpur-dehat", { aliases: ["Akbarpur Mati"] }),
  up("Kushinagar", "kushinagar", { kind: "PILGRIMAGE", featured: true }),
  up("Lakhimpur", "lakhimpur", { aliases: ["Lakhimpur Kheri"] }),
  up("Lucknow", "lucknow", { featured: true }),
  up("Mainpuri", "mainpuri"),
  up("Mathura", "mathura", { kind: "PILGRIMAGE" }),
  up("Meerut", "meerut"),
  up("Moradabad", "moradabad"),
  up("Muzaffarnagar", "muzaffarnagar"),
  up("Naimisharanya", "naimisharanya", { kind: "PILGRIMAGE", aliases: ["Naimisharanya Dham", "Nimsar"] }),
  up("Noida", "noida", { aliases: ["Gautam Buddh Nagar", "Greater Noida"] }),
  up("Pratapgarh", "pratapgarh"),
  up("Prayagraj", "prayagraj", { kind: "PILGRIMAGE", featured: true, aliases: ["Allahabad"] }),
  up("Allahabad", "allahabad", { canonical: "prayagraj" }),
  up("Raebareli", "raebareli", { aliases: ["Rae Bareli"] }),
  up("Rampur", "rampur"),
  up("Rupaidiha", "rupaidiha", { kind: "BORDER_TOWN", nepalGateway: true }),
  up("Saharanpur", "saharanpur"),
  up("Shahjahanpur", "shahjahanpur"),
  up("Shamli", "shamli"),
  up("Sikandarabad", "sikandarabad"),
  up("Sitapur", "sitapur"),
  up("Sonauli", "sonauli", { kind: "BORDER_TOWN", featured: true, nepalGateway: true, aliases: ["Sunauli"] }),
  up("Sultanpur", "sultanpur"),
  up("Unnao", "unnao"),
  up("Varanasi", "varanasi", { kind: "PILGRIMAGE", featured: true, aliases: ["Banaras", "Benares", "Kashi"] }),
  up("Vrindavan", "vrindavan", { kind: "PILGRIMAGE" }),

  // ── Delhi NCR ──
  { name: "Delhi", slug: "delhi", state: "delhi-nct", country: "IN", featured: true, aliases: ["New Delhi", "Delhi NCR"] },
  { name: "New Delhi", slug: "new-delhi", state: "delhi-nct", country: "IN", canonical: "delhi" },
  { name: "Delhi Airport", slug: "delhi-airport", state: "delhi-nct", country: "IN", kind: "TRANSIT_HUB", canonical: "delhi", aliases: ["IGI Airport", "Indira Gandhi International Airport"] },
  { name: "Delhi Terminal", slug: "delhi-terminal", state: "delhi-nct", country: "IN", kind: "TRANSIT_HUB", canonical: "delhi", aliases: ["New Delhi Railway Station", "Anand Vihar Terminal"] },
  { name: "Dwarka (Delhi)", slug: "dwarka-delhi", state: "delhi-nct", country: "IN", aliases: ["Dwarka"] },

  // ── Haryana ──
  { name: "Ambala", slug: "ambala", state: "haryana", country: "IN" },
  { name: "Faridabad", slug: "faridabad", state: "haryana", country: "IN" },
  { name: "Gurugram", slug: "gurugram", state: "haryana", country: "IN", aliases: ["Gurgaon"] },
  { name: "Gurgaon", slug: "gurgaon", state: "haryana", country: "IN", canonical: "gurugram" },
  { name: "Hisar", slug: "hisar", state: "haryana", country: "IN", aliases: ["Hissar"] },
  { name: "Karnal", slug: "karnal", state: "haryana", country: "IN" },
  { name: "Kurukshetra", slug: "kurukshetra", state: "haryana", country: "IN", kind: "PILGRIMAGE" },
  { name: "Palwal", slug: "palwal", state: "haryana", country: "IN" },
  { name: "Panipat", slug: "panipat", state: "haryana", country: "IN" },
  { name: "Rewari", slug: "rewari", state: "haryana", country: "IN" },
  { name: "Rohtak", slug: "rohtak", state: "haryana", country: "IN" },
  { name: "Sirsa", slug: "sirsa", state: "haryana", country: "IN" },
  { name: "Sonipat", slug: "sonipat", state: "haryana", country: "IN", aliases: ["Sonepat"] },

  // ── Punjab & Chandigarh ──
  { name: "Amritsar", slug: "amritsar", state: "punjab", country: "IN", kind: "PILGRIMAGE" },
  { name: "Bathinda", slug: "bathinda", state: "punjab", country: "IN", aliases: ["Bhatinda"] },
  { name: "Jalandhar", slug: "jalandhar", state: "punjab", country: "IN" },
  { name: "Ludhiana", slug: "ludhiana", state: "punjab", country: "IN" },
  { name: "Pathankot", slug: "pathankot", state: "punjab", country: "IN" },
  { name: "Patiala", slug: "patiala", state: "punjab", country: "IN" },
  { name: "SAS Nagar (Mohali)", slug: "sas-nagar", state: "punjab", country: "IN", aliases: ["Mohali", "Sas Nagar", "Sahibzada Ajit Singh Nagar"] },
  { name: "Chandigarh", slug: "chandigarh", state: "chandigarh-ut", country: "IN" },

  // ── Rajasthan ──
  { name: "Ajmer", slug: "ajmer", state: "rajasthan", country: "IN", kind: "PILGRIMAGE" },
  { name: "Alwar", slug: "alwar", state: "rajasthan", country: "IN" },
  { name: "Barmer", slug: "barmer", state: "rajasthan", country: "IN" },
  { name: "Bharatpur (Rajasthan)", slug: "bharatpur", state: "rajasthan", country: "IN", aliases: ["Bharatpur"] },
  { name: "Bikaner", slug: "bikaner", state: "rajasthan", country: "IN" },
  { name: "Chittorgarh", slug: "chittorgarh", state: "rajasthan", country: "IN", kind: "HERITAGE", aliases: ["Chittor"] },
  { name: "Jaipur", slug: "jaipur", state: "rajasthan", country: "IN", kind: "HERITAGE", featured: true },
  { name: "Jaisalmer", slug: "jaisalmer", state: "rajasthan", country: "IN", kind: "HERITAGE" },
  { name: "Jodhpur", slug: "jodhpur", state: "rajasthan", country: "IN", kind: "HERITAGE" },
  { name: "Kota", slug: "kota", state: "rajasthan", country: "IN" },
  { name: "Mount Abu", slug: "mount-abu", state: "rajasthan", country: "IN", kind: "HILL_STATION" },
  { name: "Nagaur", slug: "nagaur", state: "rajasthan", country: "IN" },
  { name: "Pushkar", slug: "pushkar", state: "rajasthan", country: "IN", kind: "PILGRIMAGE" },
  { name: "Udaipur", slug: "udaipur", state: "rajasthan", country: "IN", kind: "HERITAGE" },

  // ── Uttarakhand ──
  { name: "Auli", slug: "auli", state: "uttarakhand", country: "IN", kind: "HILL_STATION" },
  { name: "Badrinath", slug: "badrinath", state: "uttarakhand", country: "IN", kind: "PILGRIMAGE" },
  { name: "Dehradun", slug: "dehradun", state: "uttarakhand", country: "IN" },
  { name: "Haldwani", slug: "haldwani", state: "uttarakhand", country: "IN" },
  { name: "Haridwar", slug: "haridwar", state: "uttarakhand", country: "IN", kind: "PILGRIMAGE" },
  { name: "Kashipur", slug: "kashipur", state: "uttarakhand", country: "IN" },
  { name: "Kedarnath", slug: "kedarnath", state: "uttarakhand", country: "IN", kind: "PILGRIMAGE" },
  { name: "Mussoorie", slug: "mussoorie", state: "uttarakhand", country: "IN", kind: "HILL_STATION" },
  { name: "Nainital", slug: "nainital", state: "uttarakhand", country: "IN", kind: "HILL_STATION" },
  { name: "Rishikesh", slug: "rishikesh", state: "uttarakhand", country: "IN", kind: "PILGRIMAGE" },
  { name: "Roorkee", slug: "roorkee", state: "uttarakhand", country: "IN" },

  // ── Himachal Pradesh ──
  { name: "Kasauli", slug: "kasauli", state: "himachal-pradesh", country: "IN", kind: "HILL_STATION" },
  { name: "Manali", slug: "manali", state: "himachal-pradesh", country: "IN", kind: "HILL_STATION" },
  { name: "Shimla", slug: "shimla", state: "himachal-pradesh", country: "IN", kind: "HILL_STATION" },

  // ── Madhya Pradesh ──
  { name: "Bhopal", slug: "bhopal", state: "madhya-pradesh", country: "IN" },
  { name: "Chhatarpur", slug: "chhatarpur", state: "madhya-pradesh", country: "IN", aliases: ["Chattarpur", "Chhattarpur"] },
  { name: "Gwalior", slug: "gwalior", state: "madhya-pradesh", country: "IN", kind: "HERITAGE" },
  { name: "Indore", slug: "indore", state: "madhya-pradesh", country: "IN" },
  { name: "Jabalpur", slug: "jabalpur", state: "madhya-pradesh", country: "IN" },
  { name: "Khajuraho", slug: "khajuraho", state: "madhya-pradesh", country: "IN", kind: "HERITAGE" },
  { name: "Orchha", slug: "orchha", state: "madhya-pradesh", country: "IN", kind: "HERITAGE" },
  { name: "Rewa", slug: "rewa", state: "madhya-pradesh", country: "IN" },
  { name: "Ujjain", slug: "ujjain", state: "madhya-pradesh", country: "IN", kind: "PILGRIMAGE" },

  // ── Maharashtra ──
  { name: "Aurangabad", slug: "aurangabad", state: "maharashtra", country: "IN", aliases: ["Chhatrapati Sambhajinagar"] },
  { name: "Mumbai", slug: "mumbai", state: "maharashtra", country: "IN", featured: true, aliases: ["Bombay"] },
  { name: "Nagpur", slug: "nagpur", state: "maharashtra", country: "IN" },
  { name: "Nashik", slug: "nashik", state: "maharashtra", country: "IN", kind: "PILGRIMAGE", aliases: ["Nasik"] },
  { name: "Pune", slug: "pune", state: "maharashtra", country: "IN", featured: true, aliases: ["Poona"] },
  { name: "Trimbakeshwar", slug: "trimbakeshwar", state: "maharashtra", country: "IN", kind: "PILGRIMAGE", aliases: ["Trimbak"] },

  // ── Bihar & Gujarat ──
  { name: "Gaya", slug: "gaya", state: "bihar", country: "IN", kind: "PILGRIMAGE", aliases: ["Bodh Gaya", "Bodhgaya"] },
  { name: "Patna", slug: "patna", state: "bihar", country: "IN" },
  { name: "Dwarka (Gujarat)", slug: "dwarka-gujarat", state: "gujarat", country: "IN", kind: "PILGRIMAGE", aliases: ["Dwarka", "Dwarkadhish"] },

  // ── Nepal ──
  { name: "Kathmandu", slug: "kathmandu", state: "bagmati-province", country: "NP", featured: true },
  { name: "Pashupatinath", slug: "pashupatinath", state: "bagmati-province", country: "NP", kind: "PILGRIMAGE", aliases: ["Pashupatinath Temple"] },
  { name: "Chitwan", slug: "chitwan", state: "bagmati-province", country: "NP", kind: "HERITAGE", aliases: ["Sauraha", "Chitwan National Park"] },
  { name: "Bharatpur (Nepal)", slug: "bharatpur-nepal", state: "bagmati-province", country: "NP", aliases: ["Bharatpur Chitwan", "Narayangarh"] },
  { name: "Pokhara", slug: "pokhara", state: "gandaki-province", country: "NP", kind: "HILL_STATION", featured: true },
  { name: "Muktinath", slug: "muktinath", state: "gandaki-province", country: "NP", kind: "PILGRIMAGE", featured: true },
  { name: "Manakamana", slug: "manakamana", state: "gandaki-province", country: "NP", kind: "PILGRIMAGE" },
  { name: "Lumbini", slug: "lumbini", state: "lumbini-province", country: "NP", kind: "PILGRIMAGE", featured: true },
  { name: "Bhairahawa", slug: "bhairahawa", state: "lumbini-province", country: "NP", kind: "BORDER_TOWN", aliases: ["Siddharthanagar", "Belahiya"] },
  { name: "Butwal", slug: "butwal", state: "lumbini-province", country: "NP" },
  { name: "Janakpur", slug: "janakpur", state: "madhesh-province", country: "NP", kind: "PILGRIMAGE", aliases: ["Janakpurdham"] },
  { name: "Birgunj", slug: "birgunj", state: "madhesh-province", country: "NP", kind: "BORDER_TOWN" },
];

/** Nepal destinations shown on the home page, in display order. */
export const nepalDestinationOrder = [
  "kathmandu",
  "pokhara",
  "muktinath",
  "lumbini",
  "janakpur",
  "chitwan",
  "bhairahawa",
  "butwal",
  "birgunj",
  "manakamana",
  "pashupatinath",
];

export const airports: { name: string; iata: string; city: string }[] = [
  { name: "Gorakhpur Airport", iata: "GOP", city: "gorakhpur" },
  { name: "Chaudhary Charan Singh International Airport", iata: "LKO", city: "lucknow" },
  { name: "Lal Bahadur Shastri International Airport", iata: "VNS", city: "varanasi" },
  { name: "Maharishi Valmiki International Airport", iata: "AYJ", city: "ayodhya" },
  { name: "Prayagraj Airport", iata: "IXD", city: "prayagraj" },
  { name: "Kushinagar International Airport", iata: "KBK", city: "kushinagar" },
  { name: "Agra Airport", iata: "AGR", city: "agra" },
  { name: "Indira Gandhi International Airport", iata: "DEL", city: "delhi" },
  { name: "Jaipur International Airport", iata: "JAI", city: "jaipur" },
  { name: "Chhatrapati Shivaji Maharaj International Airport", iata: "BOM", city: "mumbai" },
  { name: "Pune Airport", iata: "PNQ", city: "pune" },
  { name: "Jolly Grant Airport", iata: "DED", city: "dehradun" },
  { name: "Jay Prakash Narayan International Airport", iata: "PAT", city: "patna" },
  { name: "Tribhuvan International Airport", iata: "KTM", city: "kathmandu" },
  { name: "Pokhara International Airport", iata: "", city: "pokhara" },
  { name: "Gautam Buddha International Airport", iata: "BWA", city: "bhairahawa" },
];

export const railwayStations: { name: string; code: string; city: string }[] = [
  { name: "Gorakhpur Junction", code: "GKP", city: "gorakhpur" },
  { name: "Lucknow Charbagh", code: "LKO", city: "lucknow" },
  { name: "Lucknow Junction", code: "LJN", city: "lucknow" },
  { name: "Varanasi Junction (Cantt)", code: "BSB", city: "varanasi" },
  { name: "Banaras", code: "BSBS", city: "varanasi" },
  { name: "Ayodhya Dham Junction", code: "AY", city: "ayodhya" },
  { name: "Ayodhya Cantt", code: "AYC", city: "ayodhya" },
  { name: "Prayagraj Junction", code: "PRYJ", city: "prayagraj" },
  { name: "Agra Cantt", code: "AGC", city: "agra" },
  { name: "New Delhi", code: "NDLS", city: "delhi" },
  { name: "Anand Vihar Terminal", code: "ANVT", city: "delhi" },
  { name: "Hazrat Nizamuddin", code: "NZM", city: "delhi" },
  { name: "Jaipur Junction", code: "JP", city: "jaipur" },
  { name: "Mumbai CSMT", code: "CSMT", city: "mumbai" },
  { name: "Mumbai Central", code: "MMCT", city: "mumbai" },
  { name: "Pune Junction", code: "PUNE", city: "pune" },
  { name: "Patna Junction", code: "PNBE", city: "patna" },
  { name: "Haridwar Junction", code: "HW", city: "haridwar" },
  { name: "Dehradun", code: "DDN", city: "dehradun" },
];
