// Shared labels and option lists (safe for client and server).

export const JOURNEY_TYPES = [
  { value: "LOCAL", label: "Local", short: "Local" },
  { value: "ONE_WAY", label: "One Way", short: "One Way" },
  { value: "ROUND_TRIP", label: "Round Trip", short: "Round Trip" },
  { value: "AIRPORT_TRANSFER", label: "Airport Transfer", short: "Airport" },
  { value: "RAILWAY_TRANSFER", label: "Railway Transfer", short: "Railway" },
  { value: "OUTSTATION", label: "Outstation", short: "Outstation" },
  { value: "NEPAL_TRAVEL", label: "Nepal Travel", short: "Nepal" },
] as const;

export type JourneyTypeValue = (typeof JOURNEY_TYPES)[number]["value"];
export const JOURNEY_TYPE_VALUES = JOURNEY_TYPES.map((j) => j.value) as [JourneyTypeValue, ...JourneyTypeValue[]];

export const journeyLabel = (v: string | null | undefined) =>
  JOURNEY_TYPES.find((j) => j.value === v)?.label ?? v ?? "—";

/** Journey types for which a drop location is optional. */
export const DROP_OPTIONAL: JourneyTypeValue[] = ["LOCAL"];

export const ENQUIRY_STATUSES = [
  { value: "NEW", label: "New", tone: "bg-sky-50 text-sky-800 ring-sky-200" },
  { value: "CONTACTED", label: "Contacted", tone: "bg-indigo-50 text-indigo-800 ring-indigo-200" },
  { value: "QUOTATION_SENT", label: "Quotation Sent", tone: "bg-amber-50 text-amber-900 ring-amber-200" },
  { value: "FOLLOW_UP", label: "Follow-up", tone: "bg-orange-50 text-orange-900 ring-orange-200" },
  { value: "CONFIRMED", label: "Confirmed", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  { value: "COMPLETED", label: "Completed", tone: "bg-slate-100 text-slate-700 ring-slate-200" },
  { value: "CANCELLED", label: "Cancelled", tone: "bg-rose-50 text-rose-800 ring-rose-200" },
] as const;

export type EnquiryStatusValue = (typeof ENQUIRY_STATUSES)[number]["value"];

export const BOOKING_STATUSES = [
  { value: "SCHEDULED", label: "Scheduled", tone: "bg-sky-50 text-sky-800 ring-sky-200" },
  { value: "IN_PROGRESS", label: "In progress", tone: "bg-amber-50 text-amber-900 ring-amber-200" },
  { value: "COMPLETED", label: "Completed", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  { value: "CANCELLED", label: "Cancelled", tone: "bg-rose-50 text-rose-800 ring-rose-200" },
] as const;

export const QUOTATION_STATUSES = [
  { value: "DRAFT", label: "Draft", tone: "bg-slate-100 text-slate-700 ring-slate-200" },
  { value: "SENT", label: "Sent", tone: "bg-sky-50 text-sky-800 ring-sky-200" },
  { value: "ACCEPTED", label: "Accepted", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  { value: "DECLINED", label: "Declined", tone: "bg-rose-50 text-rose-800 ring-rose-200" },
  { value: "CANCELLED", label: "Cancelled", tone: "bg-slate-100 text-slate-500 ring-slate-200" },
] as const;

export const VEHICLE_GROUPS = [
  { value: "CAR", label: "Cars" },
  { value: "PREMIUM", label: "Premium & Luxury" },
  { value: "VAN", label: "Vans & Travellers" },
  { value: "BUS", label: "Buses & Coaches" },
] as const;

export const BODY_STYLES = [
  { value: "HATCHBACK", label: "Hatchback" },
  { value: "SEDAN", label: "Sedan" },
  { value: "SUV", label: "SUV" },
  { value: "MUV", label: "MUV" },
  { value: "VAN", label: "Van / Traveller" },
  { value: "MINIBUS", label: "Mini bus" },
  { value: "BUS", label: "Bus / Coach" },
] as const;

export const AC_TYPES = [
  { value: "AC", label: "AC" },
  { value: "NON_AC", label: "Non-AC" },
  { value: "BOTH", label: "AC / Non-AC" },
] as const;

export const acLabel = (v: string) => AC_TYPES.find((a) => a.value === v)?.label ?? v;

export const LOCATION_KINDS = [
  { value: "CITY", label: "City" },
  { value: "PILGRIMAGE", label: "Pilgrimage" },
  { value: "HILL_STATION", label: "Hill station" },
  { value: "HERITAGE", label: "Heritage" },
  { value: "BORDER_TOWN", label: "Border town" },
  { value: "TRANSIT_HUB", label: "Airport / transit hub" },
] as const;

export const FAQ_SCOPES = [
  { value: "GLOBAL", label: "Homepage / global" },
  { value: "NEPAL", label: "Nepal travel" },
  { value: "CITY", label: "City page" },
  { value: "ROUTE", label: "Route page" },
  { value: "SERVICE", label: "Service page" },
] as const;

export const PRICING_TYPES = [
  { value: "FIXED", label: "Fixed fare" },
  { value: "PER_KM", label: "Per kilometre" },
] as const;

export const SERVICE_ICONS = [
  "car", "map-pin", "route", "arrow-right", "repeat", "plane", "train-front", "mountain", "flag",
  "briefcase", "heart", "users", "bus", "bus-front", "gem", "shield-check", "clock",
] as const;

/** Offline sources an admin can pick when adding an enquiry by hand (stored in utmSource, medium "offline"). */
export const OFFLINE_SOURCES = [
  { value: "phone", label: "Phone call" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "walk-in", label: "Walk-in" },
  { value: "referral", label: "Referral" },
  { value: "repeat", label: "Repeat customer" },
  { value: "other", label: "Other" },
] as const;
