// Quotation arithmetic and presets. Safe for client and server: the builder
// shows live totals with these functions, and the server recomputes every
// amount with the same functions before saving (client numbers are never trusted).

export type QuoteLine = { description: string; quantity: number; unit: string; rate: number };

/** Round to paise without floating-point drift (e.g. 1.005 → 1.01). */
export const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function lineAmount(l: Pick<QuoteLine, "quantity" | "rate">) {
  return round2((Number(l.quantity) || 0) * (Number(l.rate) || 0));
}

export function quoteTotals(lines: Pick<QuoteLine, "quantity" | "rate">[], discount: number, taxRate: number) {
  const subtotal = round2(lines.reduce((s, l) => s + lineAmount(l), 0));
  const disc = Math.min(Math.max(round2(Number(discount) || 0), 0), subtotal);
  const taxable = round2(subtotal - disc);
  const taxAmount = round2((taxable * (Number(taxRate) || 0)) / 100);
  return { subtotal, discount: disc, taxable, taxAmount, total: round2(taxable + taxAmount) };
}

/** Quick-add line presets for taxi quotations. Rates are left at 0 for the admin to fill in. */
export const LINE_PRESETS: { label: string; line: QuoteLine }[] = [
  { label: "Package fare", line: { description: "Package fare", quantity: 1, unit: "trip", rate: 0 } },
  { label: "Per-km charge", line: { description: "Distance charge", quantity: 0, unit: "km", rate: 0 } },
  { label: "Per-day vehicle rent", line: { description: "Vehicle rent", quantity: 1, unit: "day", rate: 0 } },
  { label: "Driver allowance", line: { description: "Driver allowance (bata)", quantity: 1, unit: "day", rate: 0 } },
  { label: "Night charges", line: { description: "Night driving charges", quantity: 1, unit: "night", rate: 0 } },
  { label: "Toll charges", line: { description: "Toll charges (estimated)", quantity: 1, unit: "lump sum", rate: 0 } },
  { label: "Parking", line: { description: "Parking charges (estimated)", quantity: 1, unit: "lump sum", rate: 0 } },
  { label: "State permit / tax", line: { description: "Interstate permit / state tax", quantity: 1, unit: "lump sum", rate: 0 } },
  { label: "Nepal permit & border", line: { description: "Nepal vehicle permit & border charges", quantity: 1, unit: "lump sum", rate: 0 } },
  { label: "Extra hours", line: { description: "Extra hours", quantity: 0, unit: "hour", rate: 0 } },
  { label: "Decoration", line: { description: "Vehicle decoration", quantity: 1, unit: "vehicle", rate: 0 } },
];

export const INCLUSION_PRESETS = [
  "Vehicle with experienced driver",
  "Fuel charges",
  "Driver allowance",
  "Toll charges",
  "Parking charges",
  "Interstate permit / state tax",
  "Nepal vehicle permit",
  "Pickup and drop at your address",
];

export const EXCLUSION_PRESETS = [
  "Toll charges",
  "Parking charges",
  "Interstate permit / state tax",
  "Nepal vehicle permit & border charges",
  "Extra kilometres beyond the plan",
  "Night charges (10 PM – 6 AM)",
  "Entry tickets, guide and sightseeing fees",
  "Hotel and meals",
];

export const DEFAULT_TERMS = `1. This quotation is valid until the date shown. Fares may change after that date.
2. The vehicle is reserved only after you accept this quotation and pay the advance amount shown, if any.
3. Charges listed under "Not included" are paid as actuals during the trip unless agreed otherwise.
4. Extra kilometres, hours or days beyond the plan are charged at the agreed rates.
5. For India–Nepal travel, permits, vehicle eligibility and border charges are confirmed before departure. Every traveller must carry a valid passport or Election Commission voter ID.
6. Cancellations and refunds follow our cancellation policy published on the website.`;

// ───────── Vehicle picker + tariff autofill ─────────

/** A verified tariff (RoutePrice) offered for autofill. Only verified, active prices are ever sent. */
export type TariffOption = {
  id: string;
  label: string;
  scope: "route" | "general";
  journeyType: string | null;
  pricingType: "FIXED" | "PER_KM";
  fixedFare: number | null;
  perKmRate: number | null;
  minKmPerDay: number | null;
  driverAllowancePerDay: number | null;
  tollIncluded: boolean;
  tollCharges: number | null;
  parkingIncluded: boolean;
  parkingCharges: number | null;
  stateTaxIncluded: boolean;
  stateTaxCharges: number | null;
  crossBorderCharges: number | null;
  notes: string | null;
};

export type VehicleOption = {
  id: string;
  name: string;
  seatsMax: number;
  acType: string;
  luggageBags: number | null;
  features: string[];
  imageUrl: string | null;
  imageAlt: string | null;
  imageRepresentative: boolean;
  tariffs: TariffOption[];
};

/** Short spec list printed under the vehicle photo. */
export function vehicleFeatureList(v: Pick<VehicleOption, "seatsMax" | "acType" | "luggageBags" | "features">) {
  return [
    `Up to ${v.seatsMax} passengers`,
    v.acType === "AC" ? "Air-conditioned" : v.acType === "BOTH" ? "AC / non-AC" : "Non-AC",
    v.luggageBags ? `${v.luggageBags} bags` : null,
    ...v.features.slice(0, 3),
  ].filter((x): x is string => Boolean(x));
}

/** Number of travel days, counting both the pickup and the return date. */
export function tripDays(pickupDate: string, returnDate: string) {
  if (!pickupDate || !returnDate) return 1;
  const d = Math.round((Date.parse(returnDate) - Date.parse(pickupDate)) / 86400000) + 1;
  return Number.isFinite(d) && d > 0 ? Math.min(d, 60) : 1;
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function tariffSummary(t: TariffOption) {
  const base =
    t.pricingType === "FIXED"
      ? `${inr(t.fixedFare ?? 0)} fixed`
      : `${inr(t.perKmRate ?? 0)}/km${t.minKmPerDay ? `, min ${t.minKmPerDay} km/day` : ""}`;
  return `${t.label}: ${base}${t.driverAllowancePerDay ? ` + ${inr(t.driverAllowancePerDay)}/day driver` : ""}`;
}

/** Best tariff for this trip: route-specific before general; matching journey type before any. */
export function pickTariff(tariffs: TariffOption[], journeyType: string) {
  const score = (t: TariffOption) => (t.scope === "route" ? 0 : 2) + (t.journeyType === journeyType ? 0 : t.journeyType === null ? 1 : 5);
  return [...tariffs].sort((a, b) => score(a) - score(b))[0] ?? null;
}

/**
 * Price lines for a tariff. Charges the tariff includes move to "Included";
 * charges it lists separately become their own lines.
 */
export function tariffLines(t: TariffOption, days: number) {
  const lines: QuoteLine[] = [];
  if (t.pricingType === "FIXED") {
    lines.push({ description: t.label || "Trip fare", quantity: 1, unit: "trip", rate: t.fixedFare ?? 0 });
  } else {
    const km = (t.minKmPerDay ?? 0) * days;
    lines.push({
      description: t.minKmPerDay ? `Distance charge (minimum ${t.minKmPerDay} km/day × ${days} day${days === 1 ? "" : "s"})` : "Distance charge",
      quantity: km,
      unit: "km",
      rate: t.perKmRate ?? 0,
    });
  }
  if (t.driverAllowancePerDay) lines.push({ description: "Driver allowance (bata)", quantity: days, unit: "day", rate: t.driverAllowancePerDay });
  const extras: [boolean, number | null, string][] = [
    [t.tollIncluded, t.tollCharges, "Toll charges"],
    [t.parkingIncluded, t.parkingCharges, "Parking charges"],
    [t.stateTaxIncluded, t.stateTaxCharges, "Interstate permit / state tax"],
  ];
  const include: string[] = [];
  const settled: string[] = []; // no longer "not included"
  for (const [included, amount, label] of extras) {
    if (included) {
      include.push(label);
      settled.push(label);
    } else if (amount) {
      lines.push({ description: label, quantity: 1, unit: "lump sum", rate: amount });
      settled.push(label);
    }
  }
  if (t.crossBorderCharges) {
    lines.push({ description: "Nepal vehicle permit & border charges", quantity: 1, unit: "lump sum", rate: t.crossBorderCharges });
    settled.push("Nepal vehicle permit & border charges");
  }
  return { lines, include, settled };
}

/** A vehicle row on a quotation as edited in the builder. */
export type QuoteVehicle = { categoryId: string | null; name: string; quantity: number };

/** "2 × SUV, 1 × Tempo Traveller" (a single vehicle is just its name). */
export function vehicleSummary(vs: { name: string; quantity: number }[]) {
  const rows = vs.filter((v) => v.name.trim());
  if (rows.length === 1 && rows[0].quantity === 1) return rows[0].name.trim();
  return rows.map((v) => `${v.quantity} × ${v.name.trim()}`).join(", ");
}

/**
 * Tariff lines for `count` vehicles of one type. Each line is labelled with the vehicle,
 * and per-vehicle quantities (km, days, trips) are multiplied by the number of vehicles.
 * Lump-sum extras (tolls, permits) are charged per vehicle too.
 */
export function vehicleTariffLines(t: TariffOption, days: number, vehicleName: string, count: number) {
  const { lines, include, settled } = tariffLines(t, days);
  const n = Math.max(1, Math.floor(count));
  return {
    include,
    settled,
    lines: lines.map((l) => ({
      ...l,
      description: `${vehicleName}${n > 1 ? ` × ${n}` : ""}: ${l.description}`,
      quantity: round2(l.quantity * n),
    })),
  };
}
