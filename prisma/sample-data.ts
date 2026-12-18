/**
 * SAMPLE DATA for trying out the admin dashboard on a development database.
 *
 *   npm run sample:add      → removes any old sample data, then adds a fresh set
 *   npm run sample:remove   → removes all sample data, leaves real records alone
 *
 * Everything created here is marked so it can never be mistaken for a real lead:
 *   enquiry/booking references start with "DEMO-", quotation numbers with "QT-DEMO-",
 *   customer names end with "(sample)", and customer notes hold SAMPLE_MARK.
 * Fares are illustrative only; nothing here touches tariffs, settings or website content.
 */
import "dotenv/config";
import { randomBytes } from "node:crypto";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, type EnquiryStatus, type JourneyType } from "../src/generated/prisma/client";
import { vehicleFeatureList, vehicleSummary } from "../src/lib/quotation-math";
import { vehiclePhoto } from "../src/lib/stock-images";

const SAMPLE_MARK = "SAMPLE DATA – created by prisma/sample-data.ts. Safe to delete.";
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

// Deterministic pseudo-random numbers so every run produces the same shape of data.
let seed = 20261217;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
const pick = <T,>(a: readonly T[]) => a[Math.floor(rnd() * a.length)];
const int = (min: number, max: number) => min + Math.floor(rnd() * (max - min + 1));
const chance = (p: number) => rnd() < p;

const DAY = 86_400_000;
const todayIst = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
const startToday = new Date(`${todayIst}T00:00:00+05:30`);
const dateOnly = (d: Date) => new Date(`${new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(d)}T00:00:00Z`);
const ymd = (d: Date) => dateOnly(d).toISOString().slice(2, 10).replace(/-/g, "");
const round100 = (n: number) => Math.round(n / 100) * 100;

const NAMES = [
  "Aarav Sharma", "Priya Verma", "Rohit Gupta", "Sneha Yadav", "Vikram Singh", "Anjali Mishra", "Rahul Tiwari", "Pooja Srivastava",
  "Amit Pandey", "Neha Agarwal", "Suresh Chaudhary", "Kavita Joshi", "Manish Dubey", "Ritu Saxena", "Deepak Maurya", "Sunita Patel",
  "Arjun Thapa", "Sita Shrestha", "Karan Malhotra", "Meena Kushwaha", "Nitin Rawat", "Shalini Bajpai", "Gaurav Shukla", "Anita Rai",
];
const DRIVERS = ["Ramesh Kumar", "Sanjay Yadav", "Mohd. Irfan", "Rajesh Paswan", "Dinesh Nishad", "Bal Bahadur Gurung"];
const TIMES = ["05:30", "06:00", "07:00", "08:30", "10:00", "13:00", "16:30", "21:00"];
const REQUESTS = ["Need luggage carrier on roof", "Child seat please", "Senior citizen travelling, drive slowly", "Stop at temple on the way", "Early morning pickup from railway station", "Need receipt for office claim"];
const SOURCES: { utmSource: string | null; utmMedium: string | null; weight: number }[] = [
  { utmSource: null, utmMedium: null, weight: 45 },
  { utmSource: "google", utmMedium: "cpc", weight: 10 },
  { utmSource: "facebook", utmMedium: "social", weight: 5 },
  { utmSource: "phone", utmMedium: "offline", weight: 18 },
  { utmSource: "whatsapp", utmMedium: "offline", weight: 14 },
  { utmSource: "walk-in", utmMedium: "offline", weight: 4 },
  { utmSource: "referral", utmMedium: "offline", weight: 4 },
];
const pickSource = () => {
  let r = rnd() * SOURCES.reduce((s, x) => s + x.weight, 0);
  for (const s of SOURCES) if ((r -= s.weight) < 0) return s;
  return SOURCES[0];
};
const SOURCE_LABEL: Record<string, string> = { phone: "Phone call", whatsapp: "WhatsApp", "walk-in": "Walk-in", referral: "Referral" };

/** Per-km rate by vehicle size (illustrative). */
const rateFor = (seats: number) => (seats <= 4 ? 12 : seats <= 7 ? 16 : seats <= 17 ? 24 : 45);

async function removeSample() {
  const q = await prisma.quotation.deleteMany({ where: { number: { startsWith: "QT-DEMO-" } } });
  const b = await prisma.booking.deleteMany({ where: { reference: { startsWith: "DEMO-" } } });
  const e = await prisma.enquiry.deleteMany({ where: { reference: { startsWith: "DEMO-" } } });
  // Only customers created by this script that have nothing real attached.
  const c = await prisma.customer.deleteMany({ where: { notes: SAMPLE_MARK, enquiries: { none: {} }, bookings: { none: {} }, quotations: { none: {} } } });
  console.log(`Removed sample data: ${e.count} enquiries, ${q.count} quotations, ${b.count} bookings, ${c.count} customers.`);
}

async function addSample() {
  const [routes, categories, admin] = await Promise.all([
    prisma.route.findMany({ where: { isActive: true }, select: { id: true, slug: true, distanceKm: true, isCrossBorder: true, fromCity: { select: { name: true, slug: true } }, toCity: { select: { name: true } } } }),
    prisma.vehicleCategory.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }).then((cs) =>
      cs.map((c) => {
        const stock = c.imageUrl ? null : vehiclePhoto({ slug: c.slug, bodyStyle: c.bodyStyle, group: c.group });
        return { id: c.id, name: c.name, seatsMax: c.seatsMax, imageUrl: c.imageUrl ?? stock?.url ?? null, imageRepresentative: !c.imageUrl && !!stock, features: vehicleFeatureList(c) };
      }),
    ),
    prisma.adminUser.findFirst({ where: { isActive: true }, orderBy: { createdAt: "asc" }, select: { name: true } }),
  ]);
  if (!routes.length || !categories.length) throw new Error("Run the main seed first (routes and vehicle categories are needed).");
  const staff = admin?.name ?? "Admin";
  const cars = categories.filter((c) => c.seatsMax <= 7);
  const localCities = [...new Set(routes.map((r) => r.fromCity.name))];

  // Customers (a few come back for a second trip).
  const customers = await Promise.all(
    NAMES.map((n, i) =>
      // Upsert: a sample customer you used for a real quotation is kept on removal, so reuse it.
      prisma.customer.upsert({
        where: { mobile: `+9190000${String(10001 + i).padStart(5, "0")}` },
        update: {},
        create: { name: `${n} (sample)`, mobile: `+9190000${String(10001 + i).padStart(5, "0")}`, email: chance(0.5) ? `${n.split(" ")[0].toLowerCase()}.sample@example.com` : null, notes: SAMPLE_MARK },
      }),
    ),
  );

  const COUNT = 72;
  let quoteNo = 0;
  let bookingNo = 0;
  const forcedTrips = [0, 0, 1]; // make sure the agenda shows trips today (2) and tomorrow (1)

  for (let i = 0; i < COUNT; i++) {
    // More recent days get more enquiries.
    const ageDays = Math.floor(Math.pow(rnd(), 1.6) * 150);
    const createdAt = new Date(startToday.getTime() - ageDays * DAY + int(7, 22) * 3600_000 + int(0, 59) * 60_000);
    if (createdAt > new Date()) createdAt.setTime(Date.now() - int(10, 300) * 60_000);
    const customer = customers[i < NAMES.length ? i : int(0, customers.length - 1)];
    const source = pickSource();

    // Trip
    const useRoute = chance(0.75);
    const route = useRoute ? pick(routes) : null;
    const nepal = !!route?.isCrossBorder;
    let journeyType: JourneyType = route ? (nepal ? "NEPAL_TRAVEL" : pick(["ONE_WAY", "ROUND_TRIP", "OUTSTATION"] as const)) : pick(["LOCAL", "AIRPORT_TRANSFER", "RAILWAY_TRANSFER"] as const);
    const city = route?.fromCity.name ?? pick(localCities);
    const pickupLocation = route ? route.fromCity.name : journeyType === "RAILWAY_TRANSFER" ? `${city} Railway Station` : journeyType === "AIRPORT_TRANSFER" ? `${city} Airport` : `${city} city`;
    const dropLocation = route ? route.toCity.name : journeyType === "LOCAL" ? null : `Hotel in ${city}`;
    if (journeyType === "AIRPORT_TRANSFER" && !dropLocation) journeyType = "LOCAL";
    let pickupDate = new Date(createdAt.getTime() + int(1, 18) * DAY);
    const tripDays = journeyType === "ROUND_TRIP" || nepal ? int(2, 6) : 1;
    const passengers = nepal ? int(3, 12) : int(1, 7);
    // Groups bigger than one car sometimes travel in several cars instead of one van.
    const category = passengers > 7 && chance(0.6) ? pick(categories.filter((c) => c.seatsMax >= passengers)) ?? pick(categories) : chance(0.85) ? pick(cars) : pick(categories);

    // Status follows the age of the enquiry.
    let status: EnquiryStatus;
    if (ageDays <= 1) status = chance(0.75) ? "NEW" : "CONTACTED";
    else {
      const r = rnd();
      status = r < 0.12 ? "CONTACTED" : r < 0.3 ? "QUOTATION_SENT" : r < 0.4 ? "FOLLOW_UP" : r < 0.62 ? "CONFIRMED" : r < 0.86 ? "COMPLETED" : "CANCELLED";
    }
    if (status === "COMPLETED" && pickupDate >= startToday) status = "CONFIRMED";
    if (status === "CONFIRMED" && pickupDate < startToday) status = "COMPLETED";
    const forced = status === "CONFIRMED" && forcedTrips.length > 0;
    if (forced) pickupDate = new Date(startToday.getTime() + forcedTrips.shift()! * DAY);
    const noDriver = forced && forcedTrips.length === 2; // first trip today shows the "no driver" warning
    const returnDate = tripDays > 1 ? new Date(pickupDate.getTime() + (tripDays - 1) * DAY) : null;
    const pickupTime = pick(TIMES);

    // Big groups get several vehicles: e.g. 2 × SUV, or a Tempo Traveller plus a car.
    const mainCount = Math.max(1, Math.ceil(passengers / category.seatsMax));
    const fleet = [{ ...category, quantity: mainCount }];
    if (passengers >= 8 && chance(0.4)) {
      const extra = pick(cars);
      if (extra.id !== category.id) fleet.push({ ...extra, quantity: 1 });
    }

    // Price (illustrative): distance × rate per vehicle, or a local package.
    const km = route?.distanceKm ?? int(40, 90);
    const localBase = int(1200, 3200);
    const fareOf = (c: { seatsMax: number }) => (route ? round100(Math.max(2000, km * (journeyType === "ROUND_TRIP" ? 2 : 1) * rateFor(c.seatsMax))) : round100(localBase * (c.seatsMax > 7 ? 2.2 : 1)));
    const vehicleCount = fleet.reduce((n, f) => n + f.quantity, 0);
    const fare = fleet.reduce((n, f) => n + fareOf(f) * f.quantity, 0);
    const allowance = tripDays > 1 ? tripDays * 350 * vehicleCount : 0;
    const permit = nepal ? 2500 * vehicleCount : 0;
    const discount = chance(0.3) ? pick([200, 300, 500]) : 0;
    const subtotal = fare + allowance + permit;
    const total = subtotal - discount;
    const quoted = ["QUOTATION_SENT", "FOLLOW_UP", "CONFIRMED", "COMPLETED"].includes(status) || (status === "CANCELLED" && chance(0.6));

    const followUpAt = (status === "FOLLOW_UP" || status === "QUOTATION_SENT") && ageDays <= 12 ? new Date(startToday.getTime() + int(-3, 2) * DAY + int(10, 18) * 3600_000) : null;
    const offline = source.utmMedium === "offline";
    const reference = `DEMO-${ymd(createdAt)}-${String(i + 1).padStart(3, "0")}`;
    const logs: { fromStatus: EnquiryStatus | null; toStatus: EnquiryStatus; note: string; changedBy: string; createdAt: Date }[] = [
      { fromStatus: null, toStatus: offline ? "CONTACTED" : "NEW", note: offline ? `Added by staff · ${SOURCE_LABEL[source.utmSource!]}` : "Enquiry submitted on website", changedBy: offline ? staff : "website", createdAt },
    ];
    if (status !== logs[0].toStatus) logs.push({ fromStatus: logs[0].toStatus, toStatus: status, note: "Sample status change", changedBy: staff, createdAt: new Date(createdAt.getTime() + int(1, 30) * 3600_000) });

    const enquiry = await prisma.enquiry.create({
      data: {
        reference,
        customerId: customer.id,
        name: customer.name,
        mobile: customer.mobile,
        email: customer.email,
        pickupLocation,
        dropLocation,
        journeyType,
        pickupDate: dateOnly(pickupDate),
        pickupTime,
        returnDate: returnDate ? dateOnly(returnDate) : null,
        passengers,
        vehicleCategoryId: chance(0.8) ? category.id : null,
        vehiclePreference: category.name,
        routeId: route?.id ?? null,
        specialRequirements: chance(0.35) ? pick(REQUESTS) : null,
        status,
        quotedAmount: quoted ? total : null,
        followUpAt,
        adminNotes: SAMPLE_MARK,
        sourcePath: offline ? null : route ? pick([`/routes/${route.slug}`, `/taxi-service/${route.fromCity.slug}`, "/"]) : pick(["/", "/services/local-taxi", "/services/airport-transfer"]),
        utmSource: source.utmSource,
        utmMedium: source.utmMedium,
        utmCampaign: source.utmMedium === "cpc" ? "taxi-search" : null,
        createdAt,
        statusLogs: { create: logs },
      },
    });

    if (quoted) {
      const sentAt = new Date(createdAt.getTime() + int(1, 20) * 3600_000);
      const qStatus = status === "CONFIRMED" || status === "COMPLETED" ? "ACCEPTED" : status === "CANCELLED" ? "DECLINED" : "SENT";
      const items = [
        ...fleet.map((f, n) => ({ description: `${f.name}: ${route ? `${pickupLocation} → ${dropLocation} fare` : "Local package fare"}`, quantity: f.quantity, unit: "vehicle", rate: fareOf(f), amount: fareOf(f) * f.quantity, sortOrder: n })),
        ...(allowance ? [{ description: `Driver allowance (bata)${vehicleCount > 1 ? `, ${vehicleCount} drivers` : ""}`, quantity: tripDays * vehicleCount, unit: "day", rate: 350, amount: allowance, sortOrder: 10 }] : []),
        ...(permit ? [{ description: "Nepal vehicle permit & border charges", quantity: vehicleCount, unit: "vehicle", rate: 2500, amount: permit, sortOrder: 11 }] : []),
      ];
      await prisma.quotation.create({
        data: {
          number: `QT-DEMO-${String(++quoteNo).padStart(4, "0")}`,
          token: randomBytes(16).toString("base64url"),
          status: qStatus,
          enquiryId: enquiry.id,
          customerId: customer.id,
          customerName: customer.name,
          customerMobile: customer.mobile,
          customerEmail: customer.email,
          journeyType,
          pickupLocation,
          dropLocation,
          pickupDate: dateOnly(pickupDate),
          pickupTime,
          returnDate: returnDate ? dateOnly(returnDate) : null,
          passengers,
          vehicleName: vehicleSummary(fleet),
          vehicles: { create: fleet.map((f, n) => ({ vehicleCategoryId: f.id, name: f.name, quantity: f.quantity, imageUrl: f.imageUrl, imageRepresentative: f.imageRepresentative, features: f.features, sortOrder: n })) },
          subtotal,
          discount,
          total,
          advanceAmount: round100(total * 0.25),
          inclusions: ["Vehicle with experienced driver", "Fuel charges"],
          exclusions: ["Toll charges", "Parking charges", "Interstate permit / state tax"],
          notes: SAMPLE_MARK,
          // Open ones stay valid long enough to show on the dashboard.
          validUntil: dateOnly(qStatus === "SENT" && ageDays <= 10 ? new Date(startToday.getTime() + int(0, 6) * DAY) : new Date(sentAt.getTime() + 7 * DAY)),
          sentAt,
          viewedAt: chance(0.7) ? new Date(sentAt.getTime() + int(1, 12) * 3600_000) : null,
          respondedAt: qStatus === "SENT" ? null : new Date(sentAt.getTime() + int(4, 48) * 3600_000),
          createdBy: staff,
          createdAt: sentAt,
          items: { create: items },
        },
      });
    }

    if (status === "CONFIRMED" || status === "COMPLETED") {
      const pickupAt = new Date(`${dateOnly(pickupDate).toISOString().slice(0, 10)}T${pickupTime}:00+05:30`);
      const hasDriver = !noDriver && (status === "COMPLETED" || chance(0.7));
      await prisma.booking.create({
        data: {
          reference: `DEMO-BKG-${String(++bookingNo).padStart(3, "0")}`,
          enquiryId: enquiry.id,
          customerId: customer.id,
          pickupLocation,
          dropLocation,
          pickupAt,
          returnDate: returnDate ? dateOnly(returnDate) : null,
          driverName: hasDriver ? pick(DRIVERS) : null,
          driverPhone: null,
          agreedFare: total,
          advancePaid: chance(0.85) ? round100(total * pick([0.2, 0.25, 0.3])) : null,
          status: status === "COMPLETED" ? "COMPLETED" : "SCHEDULED",
          notes: SAMPLE_MARK,
          createdAt: new Date(createdAt.getTime() + int(6, 40) * 3600_000),
        },
      });
    }
  }

  const [e, q, b] = await Promise.all([
    prisma.enquiry.count({ where: { reference: { startsWith: "DEMO-" } } }),
    prisma.quotation.count({ where: { number: { startsWith: "QT-DEMO-" } } }),
    prisma.booking.count({ where: { reference: { startsWith: "DEMO-" } } }),
  ]);
  console.log(`Added sample data: ${customers.length} customers, ${e} enquiries, ${q} quotations, ${b} bookings.`);
}

async function main() {
  const host = new URL(process.env.DATABASE_URL!).hostname;
  if (!["localhost", "127.0.0.1", "::1"].includes(host) && process.env.ALLOW_SAMPLE_DATA !== "1") {
    throw new Error(`Refusing to touch a non-local database (${host}). Set ALLOW_SAMPLE_DATA=1 if you really mean it.`);
  }
  await removeSample();
  if (!process.argv.includes("--remove")) await addSample();
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
