"use client";

import { useActionState, useMemo, useRef, useState, useTransition } from "react";
import { AlertTriangle, Check, CheckCircle2, LoaderCircle, Minus, Plus, Send, Sparkles, Trash2, Save, UserCheck, X } from "lucide-react";
import { MediaImage } from "@/components/site/media-image";
import { btn, input, label, Notice } from "@/components/admin/ui";
import type { QuoteState } from "@/app/actions/quotations";
import { JOURNEY_TYPES } from "@/lib/constants";
import { formatINR } from "@/lib/format";
import {
  EXCLUSION_PRESETS,
  INCLUSION_PRESETS,
  LINE_PRESETS,
  lineAmount,
  pickTariff,
  quoteTotals,
  tariffSummary,
  tripDays,
  vehicleTariffLines,
  type QuoteLine,
  type QuoteVehicle,
  type TariffOption,
  type VehicleOption,
} from "@/lib/quotation-math";
import { cn } from "@/lib/utils";

export type BuilderInitial = {
  customerName: string;
  customerMobile: string;
  customerEmail: string;
  journeyType: string;
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  passengers: number;
  vehicles: QuoteVehicle[];
  itinerary: string;
  items: QuoteLine[];
  discount: number;
  taxLabel: string;
  taxRate: number;
  advanceAmount: string;
  inclusions: string[];
  exclusions: string[];
  notes: string;
  terms: string;
  validUntil: string;
};

/** A price line; `vkey` marks lines filled in from a vehicle's tariff, so they follow that vehicle. */
type Line = QuoteLine & { key: number; vkey?: number };
/** A vehicle row in the builder; `tariffId` is the tariff last used to fill its price lines. */
type VRow = QuoteVehicle & { key: number; tariffId: string | null };
let keySeq = 0;
const withKey = (l: QuoteLine, vkey?: number): Line => ({ ...l, key: ++keySeq, vkey });
const isBlank = (l: Line) => !(Number(l.rate) > 0);

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5">
      <h2 className="font-heading text-base font-semibold text-forest">{title}</h2>
      {hint && <p className="mt-0.5 text-xs text-grey">{hint}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function ListEditor({ name, title, value, onChange, presets }: { name: string; title: string; value: string[]; onChange: (v: string[]) => void; presets: string[] }) {
  const toggle = (p: string) => onChange(value.includes(p) ? value.filter((x) => x !== p) : [...value, p]);
  return (
    <div>
      <label htmlFor={name} className={label}>{title} (one per line)</label>
      <textarea id={name} name={name} rows={5} value={value.join("\n")} onChange={(e) => onChange(e.target.value.split("\n"))} className={`${input} h-auto py-2`} />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => toggle(p)}
            aria-pressed={value.includes(p)}
            className={cn("rounded-full border px-2.5 py-1 text-xs", value.includes(p) ? "border-forest bg-forest text-white" : "border-line text-forest-700 hover:border-forest-600")}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}

export function QuotationBuilder({
  action,
  initial,
  vehicles,
  locked,
}: {
  action: (state: QuoteState, form: FormData) => Promise<QuoteState>;
  initial: BuilderInitial;
  vehicles: VehicleOption[];
  locked?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [, startTransition] = useTransition();
  const [items, setItems] = useState<Line[]>(() => (initial.items.length ? initial.items : [LINE_PRESETS[0].line]).map(withKey));
  const [discount, setDiscount] = useState(String(initial.discount || ""));
  const [taxRate, setTaxRate] = useState(String(initial.taxRate || ""));
  const [advance, setAdvance] = useState(initial.advanceAmount);
  const [inclusions, setInclusions] = useState(initial.inclusions);
  const [exclusions, setExclusions] = useState(initial.exclusions);
  const totals = useMemo(() => quoteTotals(items, Number(discount) || 0, Number(taxRate) || 0), [items, discount, taxRate]);
  const balance = Math.max(totals.total - (Number(advance) || 0), 0);

  const update = (key: number, patch: Partial<QuoteLine>) => setItems((xs) => xs.map((x) => (x.key === key ? { ...x, ...patch } : x)));

  // ── Vehicles (several types, each with a count) + tariff autofill ──
  const formRef = useRef<HTMLFormElement>(null);
  const [rows, setRows] = useState<VRow[]>(() => initial.vehicles.map((v) => ({ ...v, key: ++keySeq, tariffId: null })));
  const [pax, setPax] = useState(initial.passengers);
  const field = (name: string) => (formRef.current?.elements.namedItem(name) as HTMLInputElement | null)?.value ?? "";
  const optionOf = (row: Pick<VRow, "categoryId">) => vehicles.find((v) => v.id === row.categoryId) ?? null;
  const seats = rows.reduce((n, r) => n + (optionOf(r)?.seatsMax ?? 0) * r.quantity, 0);
  const allKnown = rows.length > 0 && rows.every((r) => optionOf(r));

  /** Replace this vehicle's price lines with the tariff's lines for `count` vehicles. */
  const fillLines = (row: VRow, t: TariffOption, count: number, name = row.name) => {
    const days = tripDays(field("pickupDate"), field("returnDate"));
    const { lines, include, settled } = vehicleTariffLines(t, days, name || "Vehicle", count);
    setItems((xs) => {
      const kept = xs.filter((x) => x.vkey !== row.key && !isBlank(x));
      const next = [...kept, ...lines.map((l) => withKey(l, row.key))];
      return next.length ? next : [withKey(LINE_PRESETS[0].line)];
    });
    setInclusions((xs) => [...xs, ...include.filter((x) => !xs.includes(x))]);
    setExclusions((xs) => xs.filter((x) => !settled.includes(x)));
  };

  const applyTariff = (row: VRow, t: TariffOption) => {
    const typed = items.some((i) => i.vkey === undefined && !isBlank(i));
    if (typed && !window.confirm(`You have price lines you typed yourself. Keep them and add ${row.name}'s tariff lines as well?`)) return;
    fillLines(row, t, row.quantity);
    setRows((rs) => rs.map((r) => (r.key === row.key ? { ...r, tariffId: t.id } : r)));
  };

  const addVehicle = (v: VehicleOption) => {
    // Suggest enough of this vehicle for the passengers not yet seated.
    const need = Math.max(1, Math.ceil(Math.max(0, pax - seats) / Math.max(1, v.seatsMax)));
    const row: VRow = { key: ++keySeq, categoryId: v.id, name: v.name, quantity: need, tariffId: null };
    const best = pickTariff(v.tariffs, field("journeyType") || initial.journeyType);
    // Autofill straight away unless the admin has typed prices of their own.
    if (best && !items.some((i) => i.vkey === undefined && !isBlank(i))) {
      row.tariffId = best.id;
      fillLines(row, best, row.quantity);
    }
    setRows((rs) => [...rs, row]);
  };

  const removeRow = (row: VRow) => {
    setRows((rs) => rs.filter((r) => r.key !== row.key));
    setItems((xs) => {
      const next = xs.filter((x) => x.vkey !== row.key);
      return next.length ? next : [withKey(LINE_PRESETS[0].line)];
    });
  };

  const setQuantity = (row: VRow, quantity: number) => {
    const q = Math.min(50, Math.max(1, Math.floor(quantity) || 1));
    setRows((rs) => rs.map((r) => (r.key === row.key ? { ...r, quantity: q } : r)));
    const t = optionOf(row)?.tariffs.find((x) => x.id === row.tariffId);
    if (t && items.some((i) => i.vkey === row.key)) fillLines(row, t, q);
  };

  const rename = (row: VRow, name: string) => setRows((rs) => rs.map((r) => (r.key === row.key ? { ...r, name } : r)));

  // ── Customer lookup by mobile ──
  const [known, setKnown] = useState<string | null>(null);
  const lookupCustomer = async (mobile: string) => {
    if (mobile.replace(/\D/g, "").length < 10) return setKnown(null);
    try {
      const r = await fetch(`/api/admin/customers/lookup?mobile=${encodeURIComponent(mobile)}`, { cache: "no-store" });
      const { customer } = (await r.json()) as { customer: { name: string; email: string | null; enquiries: number; quotations: number } | null };
      if (!customer) return setKnown(null);
      const nameEl = formRef.current?.elements.namedItem("customerName") as HTMLInputElement | null;
      const emailEl = formRef.current?.elements.namedItem("customerEmail") as HTMLInputElement | null;
      if (nameEl && !nameEl.value.trim()) nameEl.value = customer.name;
      if (emailEl && !emailEl.value.trim() && customer.email) emailEl.value = customer.email;
      setKnown(`Existing customer: ${customer.name} · ${customer.enquiries} enquir${customer.enquiries === 1 ? "y" : "ies"}, ${customer.quotations} quotation${customer.quotations === 1 ? "" : "s"}`);
    } catch {
      setKnown(null);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget, (e.nativeEvent as SubmitEvent).submitter);
        data.set("items", JSON.stringify(items.map(({ description, quantity, unit, rate }) => ({ description, quantity, unit, rate }))));
        data.set("vehicles", JSON.stringify(rows.filter((r) => r.categoryId || r.name.trim()).map(({ categoryId, name, quantity }) => ({ categoryId, name, quantity }))));
        data.set("inclusions", inclusions.join("\n"));
        data.set("exclusions", exclusions.join("\n"));
        startTransition(() => formAction(data));
      }}
      className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]"
    >
      <div className="min-w-0 space-y-5">
        {state?.error && <Notice tone="error">{state.error}</Notice>}

        <Section title="Customer">
          <div className="grid gap-3 sm:grid-cols-3">
            <div><label htmlFor="customerName" className={label}>Name *</label><input id="customerName" name="customerName" required defaultValue={initial.customerName} className={input} /></div>
            <div><label htmlFor="customerMobile" className={label}>Mobile *</label><input id="customerMobile" name="customerMobile" required inputMode="tel" defaultValue={initial.customerMobile} onBlur={(e) => lookupCustomer(e.target.value)} className={input} /></div>
            <div><label htmlFor="customerEmail" className={label}>Email</label><input id="customerEmail" name="customerEmail" type="email" defaultValue={initial.customerEmail} className={input} /></div>
          </div>
          {known && <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-emerald-700"><UserCheck className="size-3.5" />{known}</p>}
          {!known && <p className="mt-2 text-xs text-grey">Type a mobile number: if the customer has booked before, their name and email fill in automatically.</p>}
        </Section>

        <Section title="Trip">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="journeyType" className={label}>Journey type *</label>
              <select id="journeyType" name="journeyType" defaultValue={initial.journeyType} className={input}>
                {JOURNEY_TYPES.map((j) => <option key={j.value} value={j.value}>{j.label}</option>)}
              </select>
            </div>
            <div className="lg:col-span-3 grid gap-3 sm:grid-cols-2">
              <div><label htmlFor="pickupLocation" className={label}>Pickup *</label><input id="pickupLocation" name="pickupLocation" required defaultValue={initial.pickupLocation} className={input} /></div>
              <div><label htmlFor="dropLocation" className={label}>Drop</label><input id="dropLocation" name="dropLocation" defaultValue={initial.dropLocation} className={input} /></div>
            </div>
            <div><label htmlFor="pickupDate" className={label}>Travel date *</label><input id="pickupDate" name="pickupDate" type="date" required defaultValue={initial.pickupDate} className={input} /></div>
            <div><label htmlFor="pickupTime" className={label}>Pickup time</label><input id="pickupTime" name="pickupTime" type="time" defaultValue={initial.pickupTime} className={input} /></div>
            <div><label htmlFor="returnDate" className={label}>Return date</label><input id="returnDate" name="returnDate" type="date" defaultValue={initial.returnDate} className={input} /></div>
            <div><label htmlFor="passengers" className={label}>Passengers *</label><input id="passengers" name="passengers" type="number" min={1} max={500} required defaultValue={initial.passengers} onChange={(e) => setPax(e.target.valueAsNumber || 0)} className={input} /></div>
            <div className="sm:col-span-2 lg:col-span-4">
              <label htmlFor="itinerary" className={label}>Itinerary / trip plan</label>
              <textarea id="itinerary" name="itinerary" rows={3} defaultValue={initial.itinerary} placeholder={"Day 1: Gorakhpur → Lumbini (sightseeing)\nDay 2: Lumbini → Pokhara"} className={`${input} h-auto py-2`} />
            </div>
          </div>
        </Section>

        <Section title="Vehicles" hint="Pick one or more vehicles and set how many of each. Photos and details appear on the quotation; verified tariffs fill in the prices.">
          <div role="group" aria-label="Vehicles" className="grid grid-cols-2 gap-3 sm:grid-cols-3 2xl:grid-cols-4">
            {vehicles.map((v) => {
              const row = rows.find((r) => r.categoryId === v.id);
              return (
                <button
                  key={v.id}
                  type="button"
                  role="checkbox"
                  aria-checked={!!row}
                  onClick={() => (row ? removeRow(row) : addVehicle(v))}
                  className={cn("group relative overflow-hidden rounded-xl border text-left transition", row ? "border-forest ring-2 ring-forest" : "border-line hover:border-forest-600")}
                >
                  <div className="relative aspect-[16/10] bg-sand">
                    {v.imageUrl && <MediaImage src={v.imageUrl} alt={v.imageAlt ?? v.name} fill sizes="200px" className="object-cover" />}
                    {row && <span className="absolute top-2 right-2 flex h-6 min-w-6 items-center justify-center gap-0.5 rounded-full bg-forest px-1.5 text-xs font-bold text-white"><Check className="size-3.5" />{row.quantity > 1 ? `×${row.quantity}` : ""}</span>}
                    {v.tariffs.length > 0 && <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">Tariff saved</span>}
                  </div>
                  <div className="px-3 py-2">
                    <p className="line-clamp-1 text-sm font-semibold text-forest">{v.name}</p>
                    <p className="text-xs text-grey">Up to {v.seatsMax} passengers</p>
                  </div>
                </button>
              );
            })}
          </div>

          {rows.length > 0 && (
            <div className="mt-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-forest">On this quotation</h3>
                {allKnown && pax > 0 && (
                  seats >= pax ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"><CheckCircle2 className="size-3.5" />{seats} seats for {pax} passengers</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700"><AlertTriangle className="size-3.5" />Only {seats} seats for {pax} passengers</span>
                  )
                )}
              </div>
              <ul className="space-y-3">
                {rows.map((row) => {
                  const opt = optionOf(row);
                  return (
                    <li key={row.key} className="rounded-xl border border-line p-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="relative hidden h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-sand sm:block">
                          {opt?.imageUrl && <MediaImage src={opt.imageUrl} alt="" fill sizes="80px" className="object-cover" />}
                        </div>
                        <div className="min-w-40 flex-1">
                          <label htmlFor={`vname-${row.key}`} className="sr-only">Vehicle name shown on the quotation</label>
                          <input id={`vname-${row.key}`} value={row.name} onChange={(e) => rename(row, e.target.value)} placeholder="e.g. Toyota Innova Crysta (7 seater, AC)" className={input} />
                        </div>
                        <div className="flex items-center rounded-lg border border-line" role="group" aria-label={`How many ${row.name || "vehicles"}`}>
                          <button type="button" onClick={() => setQuantity(row, row.quantity - 1)} disabled={row.quantity <= 1} className="grid size-10 place-items-center text-forest hover:bg-sand disabled:opacity-30" aria-label="One fewer"><Minus className="size-4" /></button>
                          <input aria-label="Number of vehicles" type="number" min={1} max={50} value={row.quantity} onChange={(e) => setQuantity(row, e.target.valueAsNumber)} className="h-10 w-12 border-x border-line text-center text-sm font-semibold text-forest tabular-nums outline-none" />
                          <button type="button" onClick={() => setQuantity(row, row.quantity + 1)} disabled={row.quantity >= 50} className="grid size-10 place-items-center text-forest hover:bg-sand disabled:opacity-30" aria-label="One more"><Plus className="size-4" /></button>
                        </div>
                        <button type="button" onClick={() => removeRow(row)} className="grid size-10 place-items-center rounded-lg text-rose-600 hover:bg-rose-50" aria-label={`Remove ${row.name || "vehicle"}`}><X className="size-4" /></button>
                      </div>
                      {opt && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                          <span className="inline-flex items-center gap-1 font-semibold text-forest"><Sparkles className="size-3.5 text-saffron-700" />Autofill:</span>
                          {opt.tariffs.length === 0 ? (
                            <span className="text-grey">No verified tariff yet. Type the price below, or add one in Route pricing and tick “Verified”.</span>
                          ) : (
                            opt.tariffs.map((t) => (
                              <button key={t.id} type="button" onClick={() => applyTariff(row, t)} title={t.notes ?? undefined} className={cn("rounded-lg border px-2.5 py-1 text-left", row.tariffId === t.id ? "border-forest bg-forest text-white" : "border-line bg-white text-forest-700 hover:border-forest-600")}>
                                {row.tariffId === t.id ? "✓ " : ""}{tariffSummary(t)}{t.scope === "route" ? " · this route" : ""}
                              </button>
                            ))
                          )}
                          {opt.imageRepresentative && <span className="basis-full text-[11px] text-grey">Stock photo: shown as “Representative photo”. Upload your own in Vehicle categories.</span>}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <button type="button" onClick={() => setRows((rs) => [...rs, { key: ++keySeq, categoryId: null, name: "", quantity: 1, tariffId: null }])} className={cn(btn.outline, "mt-3 h-8 px-3 text-xs")}>
            <Plus className="size-3.5" /> Other vehicle (no photo)
          </button>
          <p className="mt-2 text-[11px] text-grey">Tariff prices are multiplied by the number of vehicles and by the trip days. Check the price lines after autofill: you can change anything.</p>
        </Section>

        <Section title="Price lines" hint="Quantity × rate. Amounts and totals are recalculated on the server when you save.">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="text-left text-xs font-semibold text-grey">
                  <th className="pb-2 pl-1">Description</th>
                  <th className="w-16 pb-2">Qty</th>
                  <th className="w-24 pb-2">Unit</th>
                  <th className="w-28 pb-2">Rate (₹)</th>
                  <th className="w-24 pb-2 text-right">Amount</th>
                  <th className="w-9 pb-2"><span className="sr-only">Remove</span></th>
                </tr>
              </thead>
              <tbody>
                {items.map((it, i) => (
                  <tr key={it.key} className="align-top">
                    <td className="py-1 pr-2 pl-1">
                      <input aria-label={`Line ${i + 1} description`} value={it.description} onChange={(e) => update(it.key, { description: e.target.value })} className={input} />
                    </td>
                    <td className="py-1 pr-2">
                      <input aria-label={`Line ${i + 1} quantity`} type="number" min={0} step="any" value={Number.isNaN(it.quantity) ? "" : it.quantity} onChange={(e) => update(it.key, { quantity: e.target.valueAsNumber })} className={input} />
                    </td>
                    <td className="py-1 pr-2">
                      <input aria-label={`Line ${i + 1} unit`} value={it.unit} onChange={(e) => update(it.key, { unit: e.target.value })} className={input} />
                    </td>
                    <td className="py-1 pr-2">
                      <input aria-label={`Line ${i + 1} rate`} type="number" min={0} step="any" value={Number.isNaN(it.rate) ? "" : it.rate} onChange={(e) => update(it.key, { rate: e.target.valueAsNumber })} className={input} />
                    </td>
                    <td className="py-1 pt-3 text-right font-semibold whitespace-nowrap text-forest tabular-nums">{formatINR(lineAmount(it))}</td>
                    <td className="py-1 pl-2">
                      <div className="flex justify-end pt-1">
                        <button type="button" onClick={() => setItems((xs) => xs.filter((x) => x.key !== it.key))} disabled={items.length === 1} className="rounded p-1.5 text-rose-600 hover:bg-rose-50 disabled:opacity-30" aria-label="Remove line"><Trash2 className="size-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <button type="button" onClick={() => setItems((xs) => [...xs, withKey({ description: "", quantity: 1, unit: "", rate: 0 })])} className={cn(btn.outline, "h-8 px-3 text-xs")}>
              <Plus className="size-3.5" /> Blank line
            </button>
            <span className="mx-1 text-xs text-grey">Quick add:</span>
            {LINE_PRESETS.map((p) => (
              <button key={p.label} type="button" onClick={() => setItems((xs) => [...xs, withKey(p.line)])} className="rounded-full border border-line px-2.5 py-1 text-xs text-forest-700 hover:border-forest-600">
                + {p.label}
              </button>
            ))}
          </div>
        </Section>

        <Section title="Discount, tax and advance">
          <div className="grid gap-3 sm:grid-cols-4">
            <div><label htmlFor="discount" className={label}>Discount (₹)</label><input id="discount" name="discount" type="number" min={0} step="any" value={discount} onChange={(e) => setDiscount(e.target.value)} className={input} /></div>
            <div><label htmlFor="taxLabel" className={label}>Tax name</label><input id="taxLabel" name="taxLabel" defaultValue={initial.taxLabel} placeholder="GST" className={input} /></div>
            <div><label htmlFor="taxRate" className={label}>Tax rate (%)</label><input id="taxRate" name="taxRate" type="number" min={0} max={50} step="any" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} placeholder="0" className={input} /></div>
            <div><label htmlFor="advanceAmount" className={label}>Advance to reserve (₹)</label><input id="advanceAmount" name="advanceAmount" inputMode="decimal" value={advance} onChange={(e) => setAdvance(e.target.value)} placeholder="Optional" className={input} /></div>
          </div>
          <p className="mt-2 text-xs text-grey">Leave the tax rate at 0 if you are not charging GST. Use the rate your accountant has confirmed for your registration.</p>
        </Section>

        <Section title="What's included">
          <div className="grid gap-5 md:grid-cols-2">
            <ListEditor name="inclusions" title="Included" value={inclusions} onChange={setInclusions} presets={INCLUSION_PRESETS} />
            <ListEditor name="exclusions" title="Not included" value={exclusions} onChange={setExclusions} presets={EXCLUSION_PRESETS} />
          </div>
        </Section>

        <Section title="Notes and terms">
          <div className="space-y-3">
            <div><label htmlFor="notes" className={label}>Note to the customer</label><textarea id="notes" name="notes" rows={3} defaultValue={initial.notes} placeholder="e.g. Driver will call 30 minutes before pickup." className={`${input} h-auto py-2`} /></div>
            <div><label htmlFor="terms" className={label}>Terms and conditions</label><textarea id="terms" name="terms" rows={7} defaultValue={initial.terms} className={`${input} h-auto py-2 text-xs`} /></div>
          </div>
        </Section>
      </div>

      <aside className="space-y-4 xl:sticky xl:top-6">
        <div className="rounded-2xl border border-line bg-white p-5">
          <h2 className="font-heading text-base font-semibold text-forest">Summary</h2>
          <dl className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="text-grey">Subtotal</dt><dd className="tabular-nums">{formatINR(totals.subtotal)}</dd></div>
            {totals.discount > 0 && <div className="flex justify-between"><dt className="text-grey">Discount</dt><dd className="tabular-nums">− {formatINR(totals.discount)}</dd></div>}
            {totals.taxAmount > 0 && <div className="flex justify-between"><dt className="text-grey">Tax ({Number(taxRate)}%)</dt><dd className="tabular-nums">{formatINR(totals.taxAmount)}</dd></div>}
            <div className="flex justify-between border-t border-line pt-2 text-base font-bold text-forest"><dt>Total</dt><dd className="tabular-nums">{formatINR(totals.total)}</dd></div>
            {Number(advance) > 0 && (
              <>
                <div className="flex justify-between"><dt className="text-grey">Advance</dt><dd className="tabular-nums">{formatINR(Number(advance))}</dd></div>
                <div className="flex justify-between"><dt className="text-grey">Balance</dt><dd className="tabular-nums">{formatINR(balance)}</dd></div>
              </>
            )}
          </dl>
          <div className="mt-4">
            <label htmlFor="validUntil" className={label}>Valid until *</label>
            <input id="validUntil" name="validUntil" type="date" required defaultValue={initial.validUntil} className={input} />
          </div>
          {locked ? (
            <p className="mt-4 text-xs text-grey">This quotation was accepted and is locked. Duplicate it to make a revised version.</p>
          ) : (
            <div className="mt-4 grid gap-2">
              <button name="intent" value="send" disabled={pending} className={btn.gold}>
                {pending ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4" />} Save &amp; mark as sent
              </button>
              <button name="intent" value="draft" disabled={pending} className={btn.outline}>
                <Save className="size-4" /> Save as draft
              </button>
              <p className="text-xs text-grey">After saving you get the web link, PDF and a WhatsApp button to send it.</p>
            </div>
          )}
        </div>
      </aside>
    </form>
  );
}
