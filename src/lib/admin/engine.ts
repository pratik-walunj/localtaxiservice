import "server-only";
import { prisma } from "@/lib/db";
import type { FieldDef, RelationKey, ResourceDef } from "@/lib/admin/resources";
import { slugify } from "@/lib/format";

type Delegate = {
  findMany: (args: object) => Promise<Record<string, unknown>[]>;
  findUnique: (args: object) => Promise<Record<string, unknown> | null>;
  count: (args: object) => Promise<number>;
  create: (args: object) => Promise<Record<string, unknown>>;
  update: (args: object) => Promise<Record<string, unknown>>;
  upsert: (args: object) => Promise<Record<string, unknown>>;
  delete: (args: object) => Promise<Record<string, unknown>>;
};

export const delegate = (model: string) => (prisma as unknown as Record<string, Delegate>)[model];

export type Option = { value: string; label: string };

export async function loadRelationOptions(keys: RelationKey[]): Promise<Partial<Record<RelationKey, Option[]>>> {
  const out: Partial<Record<RelationKey, Option[]>> = {};
  await Promise.all(
    [...new Set(keys)].map(async (k) => {
      switch (k) {
        case "country":
          out[k] = (await prisma.country.findMany({ orderBy: { sortOrder: "asc" } })).map((c) => ({ value: c.id, label: c.name }));
          break;
        case "state":
          out[k] = (await prisma.state.findMany({ include: { country: true }, orderBy: [{ country: { sortOrder: "asc" } }, { name: "asc" }] })).map((s) => ({ value: s.id, label: `${s.name} (${s.country.code})` }));
          break;
        case "city":
          out[k] = (await prisma.city.findMany({ select: { id: true, name: true, country: { select: { code: true } } }, orderBy: { name: "asc" } })).map((c) => ({ value: c.id, label: `${c.name} (${c.country.code})` }));
          break;
        case "route":
          out[k] = (await prisma.route.findMany({ select: { id: true, fromCity: { select: { name: true } }, toCity: { select: { name: true } } }, orderBy: { sortOrder: "asc" } })).map((r) => ({ value: r.id, label: `${r.fromCity.name} → ${r.toCity.name}` }));
          break;
        case "vehicleCategory":
          out[k] = (await prisma.vehicleCategory.findMany({ select: { id: true, name: true }, orderBy: { sortOrder: "asc" } })).map((v) => ({ value: v.id, label: v.name }));
          break;
        case "service":
          out[k] = (await prisma.service.findMany({ select: { id: true, title: true }, orderBy: { sortOrder: "asc" } })).map((s) => ({ value: s.id, label: s.title }));
          break;
      }
    }),
  );
  return out;
}

/** Relation columns → Prisma include, with nested names for route labels. */
export function listInclude(def: ResourceDef) {
  const include: Record<string, unknown> = {};
  for (const c of def.columns.filter((c) => c.kind === "relation")) {
    include[c.name] = c.name === "route" ? { select: { fromCity: { select: { name: true } }, toCity: { select: { name: true } } } } : true;
  }
  return Object.keys(include).length ? include : undefined;
}

export function relationLabel(v: unknown): string {
  if (!v || typeof v !== "object") return "—";
  const o = v as Record<string, unknown>;
  if (o.fromCity && o.toCity) return `${(o.fromCity as { name: string }).name} → ${(o.toCity as { name: string }).name}`;
  return String(o.name ?? o.title ?? o.slug ?? "—");
}

/** Serialise a DB row for a client form: Decimals/Dates → strings, arrays → newline text. */
export function toFormValues(fields: FieldDef[], row: Record<string, unknown> | null) {
  const values: Record<string, string | boolean> = {};
  for (const f of fields) {
    const v = row?.[f.name];
    if (f.type === "boolean") values[f.name] = row ? Boolean(v) : ["isActive", "showOnWebsite"].includes(f.name);
    else if (f.type === "list") values[f.name] = Array.isArray(v) ? v.join("\n") : "";
    else values[f.name] = v === null || v === undefined ? "" : String(v);
  }
  return values;
}

export type ParseResult = { data: Record<string, unknown>; errors: Record<string, string> };

const URLISH = /^(https?:\/\/[^\s]+|\/[^\s]*)$/;

/** Validate & coerce FormData according to field definitions. */
export function parseForm(def: ResourceDef, form: FormData): ParseResult {
  const data: Record<string, unknown> = {};
  const errors: Record<string, string> = {};
  for (const f of def.fields) {
    const raw = form.get(f.name);
    const str = typeof raw === "string" ? raw.trim() : "";
    if (f.type === "boolean") {
      data[f.name] = raw === "on" || raw === "true";
      continue;
    }
    if (f.type === "list") {
      data[f.name] = str.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 50);
      continue;
    }
    if (!str) {
      if (f.required) errors[f.name] = `${f.label} is required`;
      else data[f.name] = null;
      continue;
    }
    if (f.max && str.length > f.max * 1.5) {
      errors[f.name] = `Keep this under ${f.max} characters`;
      continue;
    }
    switch (f.type) {
      case "int": {
        const n = Number(str);
        if (!Number.isInteger(n)) errors[f.name] = "Enter a whole number";
        else data[f.name] = n;
        break;
      }
      case "float": {
        const n = Number(str);
        if (!Number.isFinite(n)) errors[f.name] = "Enter a number";
        else data[f.name] = n;
        break;
      }
      case "decimal":
        if (!/^\d{1,8}(\.\d{1,2})?$/.test(str)) errors[f.name] = "Enter an amount, e.g. 1500 or 12.50";
        else data[f.name] = str;
        break;
      case "select":
        if (f.options && !f.options.some((o) => o.value === str)) errors[f.name] = "Choose a valid option";
        else data[f.name] = str;
        break;
      case "url":
      case "image":
        if (!URLISH.test(str)) errors[f.name] = "Enter a full URL (https://…) or an uploaded file path";
        else data[f.name] = str;
        break;
      default:
        data[f.name] = str.slice(0, 20000);
    }
  }
  if ("slug" in data || def.fields.some((f) => f.name === "slug")) {
    const s = (data.slug as string | null) ?? (def.slugFrom ? slugify(String(data[def.slugFrom] ?? "")) : null);
    if (s !== null) data.slug = slugify(s);
  }
  if ("code" in data && typeof data.code === "string" && def.key === "countries") data.code = data.code.toUpperCase();
  if ("iataCode" in data && typeof data.iataCode === "string") data.iataCode = data.iataCode.toUpperCase();
  if (def.key === "seo" && typeof data.path === "string" && !data.path.startsWith("/")) errors.path = "Path must start with /";
  return { data, errors };
}
