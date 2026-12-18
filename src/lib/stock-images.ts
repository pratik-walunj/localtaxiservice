/**
 * Free-licence stock photography (Unsplash License: free for commercial use, no permission needed).
 * These are FALLBACKS only: any image uploaded in admin (City / Vehicle category / Settings → hero)
 * replaces them automatically. Vehicle photos are representative, not the business's own fleet,
 * and are labelled as such on the site. Credits are listed on /photo-credits.
 */

export type StockPhoto = { url: string; alt: string; credit: string; representative?: boolean };

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const STOCK = {
  hero: { url: u("1760007471922-2aac8483348c"), alt: "Winding mountain road past terraced hillsides and a village in Nepal", credit: "Milan Kumar Rai" },
  heroAlt: { url: u("1734699762001-ea94ad09800c"), alt: "Mountain road seen from a high viewpoint", credit: "Rowan Heuvel" },
  jeepRoad: { url: u("1758701320879-83b3c93e3b73"), alt: "Vehicle driving along a scenic Himalayan road", credit: "ashok acharya" },
  himalaya: { url: u("1764140608148-80e010804af8"), alt: "Snow-capped Himalayan peaks rising above the clouds at sunrise", credit: "Yves Alarie" },
  valley: { url: u("1636513988093-126e51dee32d"), alt: "Green valley with mountains in the background, Nepal", credit: "Nirajan Dhakal" },
  driver: { url: u("1524114051012-0a2aa8dae4e1"), alt: "Driver's hands on the steering wheel during a journey", credit: "Erik Witsoe" },
  roadTrip: { url: u("1761047321481-abbdcfb7ff00"), alt: "Child waving from a car window on a family road trip", credit: "Arthur Tseng" },
  airport: { url: u("1580285198593-af9f402c676a"), alt: "Aircraft at an airport terminal", credit: "Doug Bagg" },
  railway: { url: u("1637995735729-c43250f1ef47"), alt: "Passenger train on the tracks in India", credit: "Kishore V" },
  wedding: { url: u("1561100966-f6aa0145e8e6"), alt: "Vintage car decorated with flowers for a wedding", credit: "Filiz Mehmed" },
} satisfies Record<string, StockPhoto>;

/** By city slug. Only places with a genuinely matching photo are listed. */
const CITY: Record<string, StockPhoto> = {
  kathmandu: { url: u("1529733905113-027ed85d7e33"), alt: "Swayambhunath stupa with prayer flags, Kathmandu", credit: "Bikalpa Pokhrel" },
  pokhara: { url: u("1771692573327-a354fb9607dd"), alt: "Boats on Phewa Lake with mountains behind, Pokhara", credit: "Kritesh Bhandari" },
  muktinath: { url: u("1586614024747-d5e88bc4b02e"), alt: "Village houses on snowy mountain slopes in the Mustang region", credit: "Pritush Munankarmi" },
  lumbini: { url: u("1553243173-a022fcf96e44"), alt: "Golden temple against a clear sky in Lumbini", credit: "Meghraj Neupane" },
  chitwan: { url: u("1647679147029-508c62f35c33"), alt: "One-horned rhino on a forest track in Chitwan", credit: "Shreyashka Maharjan" },
  pashupatinath: { url: u("1655827660902-fd200443d7b9"), alt: "Pashupatinath Temple with its golden roof, Kathmandu", credit: "Abinash Bhatta" },
  manakamana: { url: u("1617469165786-8007eda3caa7"), alt: "Temple roof overlooking misty mountain ridges at dawn", credit: "Raimond Klavins" },
  agra: { url: u("1587135941948-670b381f08ce"), alt: "Taj Mahal in warm evening light, Agra", credit: "Rowan Heuvel" },
  varanasi: { url: u("1561359313-0639aad49ca6"), alt: "Boats on the Ganges in front of the ghats, Varanasi", credit: "Srivatsan Balaji" },
  ayodhya: { url: u("1652059468417-3b44ff25afdf"), alt: "Temple courtyard and water tank in Ayodhya", credit: "Shivam Tiwari" },
  prayagraj: { url: u("1645344273898-7fd1e33803c2"), alt: "Boats on the river beside a bridge, Prayagraj", credit: "Faisal Qureshi" },
  lucknow: { url: u("1770915252472-71c8b2c16d10"), alt: "Historic domed monument in Lucknow", credit: "Divyank V" },
  delhi: { url: u("1587474260584-136574528ed5"), alt: "India Gate under a pink evening sky, New Delhi", credit: "shalender kumar" },
  gaya: { url: u("1724303740927-bbb568013fd1"), alt: "Great Buddha statue at Bodh Gaya, near Gaya", credit: "Rishu Bhosale" },
};

/** Generic scenery for places without a specific photo, by country. */
const COUNTRY_FALLBACK: Record<string, StockPhoto> = { NP: STOCK.valley, IN: STOCK.heroAlt };

/** Representative vehicle photos by body style (not the exact model or the business's own vehicle). */
const BODY: Record<string, StockPhoto> = {
  HATCHBACK: { url: u("1692970056104-6487775297e8"), alt: "White hatchback on a country road", credit: "Václav Pechar", representative: true },
  SEDAN: { url: u("1722088354375-3c64b4d994b6"), alt: "White sedan driving on an open road", credit: "Hongwei FAN", representative: true },
  SUV: { url: u("1684849311625-b66671fb66d5"), alt: "White SUV parked outdoors", credit: "J Z", representative: true },
  MUV: { url: u("1684849311625-b66671fb66d5"), alt: "White people-carrier parked outdoors", credit: "J Z", representative: true },
  VAN: { url: u("1549194898-60fd030ecc0f"), alt: "White passenger van parked near mountains", credit: "Johannes Andersson", representative: true },
  MINIBUS: { url: u("1534011056808-50c1c6082fe7"), alt: "White minibus for group travel", credit: "Mulberry Digital", representative: true },
  BUS: { url: u("1544620347-c4fd4a3d5957"), alt: "Coach bus driving on a mountain road", credit: "Juan Encalada", representative: true },
};
const LUXURY: StockPhoto = { url: u("1792813045699-7b75386f8410"), alt: "Black luxury sedan", credit: "Rana Singh", representative: true };

/** Alternates so neighbouring cards in the same group do not repeat a photo. */
const ALT = {
  sedan: { url: u("1722088354359-e8ed1060725a"), alt: "White car on a tree-lined road", credit: "Hongwei FAN", representative: true },
  suv: { url: u("1786405454372-3fe75969c6b9"), alt: "White SUV with dark alloy wheels", credit: "Eduard Galitskiy", representative: true },
  luxury: { url: u("1764605206511-7a649d9df63b"), alt: "Black luxury sedan on a city street at night", credit: "Ilya Godze", representative: true },
  van: { url: u("1694802180731-1ee2ea37692a"), alt: "White van on a road beside green fields", credit: "Artem Balashevsky", representative: true },
  minibus: { url: u("1776521906834-45551a2004ac"), alt: "White minibus on a city street", credit: "proudlyswazi", representative: true },
  coach: { url: u("1759882608768-168d4c3a91c2"), alt: "Tour coach parked on a road", credit: "Felicia Montenegro", representative: true },
} satisfies Record<string, StockPhoto>;

const VEHICLE_BY_SLUG: Record<string, StockPhoto> = {
  "premium-sedan": ALT.luxury,
  "luxury-cars": LUXURY,
  muv: ALT.suv,
  "innova-hycross": ALT.suv,
  ertiga: ALT.sedan,
  "tempo-traveller": ALT.van,
  "maharaja-tempo-traveller": ALT.van,
  "force-urbania": ALT.minibus,
  "ac-coach": ALT.coach,
  "non-ac-coach": ALT.minibus,
};

/** Service photos by service slug. */
const SERVICE: Record<string, StockPhoto> = {
  "local-taxi": BODY.SEDAN,
  "outstation-taxi": STOCK.heroAlt,
  "one-way-taxi": STOCK.jeepRoad,
  "round-trip-taxi": STOCK.valley,
  "airport-transfer": STOCK.airport,
  "railway-station-transfer": STOCK.railway,
  "india-nepal-taxi": STOCK.hero,
  "nepal-india-taxi": CITY.kathmandu,
  "corporate-car-rental": LUXURY,
  "wedding-transportation": STOCK.wedding,
  "family-tours": STOCK.roadTrip,
  "group-transportation": BODY.VAN,
  "bus-rental": BODY.BUS,
  "luxury-car-rental": LUXURY,
};

export function cityPhoto(slug: string, countryCode?: string | null): StockPhoto | null {
  return CITY[slug] ?? (countryCode ? COUNTRY_FALLBACK[countryCode] ?? null : null);
}

export function vehiclePhoto(v: { slug: string; bodyStyle: string; group?: string }): StockPhoto | null {
  return VEHICLE_BY_SLUG[v.slug] ?? BODY[v.bodyStyle] ?? null;
}

export function servicePhoto(slug: string): StockPhoto | null {
  return SERVICE[slug] ?? null;
}

/** Every stock photo in use, de-duplicated, for the credits page. */
export function allStockPhotos(): StockPhoto[] {
  const all = [...Object.values(STOCK), ...Object.values(CITY), ...Object.values(BODY), LUXURY, ...Object.values(ALT)];
  return [...new Map(all.map((p) => [p.url, p])).values()];
}

/** Apply a fallback only when the record has no image of its own. */
export function withFallback<T extends { imageUrl: string | null; imageAlt: string | null }>(
  rec: T,
  photo: StockPhoto | null,
): T & { imageCredit: string | null; imageRepresentative: boolean } {
  if (rec.imageUrl || !photo) return { ...rec, imageCredit: null, imageRepresentative: false };
  return { ...rec, imageUrl: photo.url, imageAlt: rec.imageAlt || photo.alt, imageCredit: photo.credit, imageRepresentative: !!photo.representative };
}
