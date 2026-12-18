"use client";

import { useActionState, useState, useTransition, type ReactNode } from "react";
import { FilePlus2, LoaderCircle, Save } from "lucide-react";
import { btn, input, label, Notice } from "@/components/admin/ui";
import type { ManualEnquiryState } from "@/app/actions/operations";
import { DROP_OPTIONAL, JOURNEY_TYPES, OFFLINE_SOURCES, type JourneyTypeValue } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Props = {
  action: (state: ManualEnquiryState, form: FormData) => Promise<ManualEnquiryState>;
  vehicles: { slug: string; name: string }[];
  today: string;
};

export function ManualEnquiryForm({ action, vehicles, today }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [, startTransition] = useTransition();
  const [journey, setJourney] = useState<JourneyTypeValue>("ONE_WAY");
  const [lookup, setLookup] = useState<string | null>(null);
  const err = state?.fieldErrors ?? {};

  async function findCustomer(e: React.FocusEvent<HTMLInputElement>) {
    const mobile = e.currentTarget.value.trim();
    const form = e.currentTarget.form!;
    if (mobile.replace(/\D/g, "").length < 10) return setLookup(null);
    try {
      const r = await fetch(`/api/admin/customers/lookup?mobile=${encodeURIComponent(mobile)}`, { cache: "no-store" });
      const { customer } = (await r.json()) as { customer: { name: string; email: string | null; enquiries: number } | null };
      if (!customer) return setLookup(null);
      const name = form.elements.namedItem("name") as HTMLInputElement;
      const email = form.elements.namedItem("email") as HTMLInputElement;
      if (!name.value) name.value = customer.name;
      if (!email.value && customer.email) email.value = customer.email;
      setLookup(`Existing customer: ${customer.name} · ${customer.enquiries} earlier ${customer.enquiries === 1 ? "enquiry" : "enquiries"}`);
    } catch {
      setLookup(null);
    }
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget, (e.nativeEvent as SubmitEvent).submitter);
        startTransition(() => formAction(data));
      }}
      className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]"
    >
      <div className="min-w-0 space-y-5">
        {state?.error && <Notice tone="error">{state.error}</Notice>}

        <Section title="Customer">
          <Field id="mobile" label="Mobile number" error={err.mobile} required hint={lookup}>
            <input id="mobile" name="mobile" inputMode="tel" autoComplete="off" onBlur={findCustomer} placeholder="98765 43210" className={input} aria-invalid={!!err.mobile} />
          </Field>
          <Field id="name" label="Name" error={err.name} required>
            <input id="name" name="name" className={input} aria-invalid={!!err.name} />
          </Field>
          <Field id="whatsapp" label="WhatsApp (if different)" error={err.whatsapp}>
            <input id="whatsapp" name="whatsapp" inputMode="tel" className={input} aria-invalid={!!err.whatsapp} />
          </Field>
          <Field id="email" label="Email" error={err.email}>
            <input id="email" name="email" type="email" className={input} aria-invalid={!!err.email} />
          </Field>
        </Section>

        <Section title="Trip">
          <Field id="journeyType" label="Journey type" error={err.journeyType} required>
            <select id="journeyType" name="journeyType" value={journey} onChange={(e) => setJourney(e.target.value as JourneyTypeValue)} className={input}>
              {JOURNEY_TYPES.map((j) => <option key={j.value} value={j.value}>{j.label}</option>)}
            </select>
          </Field>
          <Field id="passengers" label="Passengers" error={err.passengers} required>
            <input id="passengers" name="passengers" type="number" min={1} max={120} defaultValue={2} className={input} aria-invalid={!!err.passengers} />
          </Field>
          <Field id="pickupLocation" label="Pickup" error={err.pickupLocation} required>
            <input id="pickupLocation" name="pickupLocation" placeholder="City, station, airport or address" className={input} aria-invalid={!!err.pickupLocation} />
          </Field>
          <Field id="dropLocation" label={DROP_OPTIONAL.includes(journey) ? "Drop (optional)" : "Drop"} error={err.dropLocation} required={!DROP_OPTIONAL.includes(journey)}>
            <input id="dropLocation" name="dropLocation" className={input} aria-invalid={!!err.dropLocation} />
          </Field>
          <Field id="pickupDate" label="Travel date" error={err.pickupDate} required>
            <input id="pickupDate" name="pickupDate" type="date" min={today} defaultValue={today} className={input} aria-invalid={!!err.pickupDate} />
          </Field>
          <Field id="pickupTime" label="Pickup time" error={err.pickupTime}>
            <input id="pickupTime" name="pickupTime" type="time" className={input} aria-invalid={!!err.pickupTime} />
          </Field>
          <Field id="returnDate" label={journey === "ROUND_TRIP" ? "Return date" : "Return date (optional)"} error={err.returnDate} required={journey === "ROUND_TRIP"}>
            <input id="returnDate" name="returnDate" type="date" min={today} className={input} aria-invalid={!!err.returnDate} />
          </Field>
          <Field id="vehicleCategory" label="Vehicle wanted" error={err.vehicleCategory}>
            <select id="vehicleCategory" name="vehicleCategory" defaultValue="" className={input}>
              <option value="">Not decided</option>
              {vehicles.map((v) => <option key={v.slug} value={v.slug}>{v.name}</option>)}
            </select>
          </Field>
          <Field id="specialRequirements" label="Customer's requests" error={err.specialRequirements} wide>
            <textarea id="specialRequirements" name="specialRequirements" rows={3} placeholder="Luggage carrier, child seat, stops on the way…" className={`${input} h-auto py-2`} />
          </Field>
        </Section>
      </div>

      <aside className="space-y-4 xl:sticky xl:top-20 xl:self-start">
        <div className="rounded-2xl border border-line bg-white p-5">
          <h2 className="mb-4 font-heading text-[15px] font-semibold text-forest">Lead details</h2>
          <div className="space-y-3">
            <Field id="source" label="Came in by" error={err.source} required>
              <select id="source" name="source" defaultValue="phone" className={input}>
                {OFFLINE_SOURCES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </Field>
            <Field id="status" label="Status" error={err.status}>
              <select id="status" name="status" defaultValue="CONTACTED" className={input}>
                <option value="CONTACTED">Contacted (I spoke with them)</option>
                <option value="NEW">New (call back needed)</option>
              </select>
            </Field>
            <Field id="followUpAt" label="Follow up on" error={err.followUpAt}>
              <input id="followUpAt" name="followUpAt" type="datetime-local" className={input} />
            </Field>
            <Field id="adminNotes" label="Private notes" error={err.adminNotes}>
              <textarea id="adminNotes" name="adminNotes" rows={3} className={`${input} h-auto py-2`} />
            </Field>
          </div>
          <div className="mt-5 grid gap-2">
            <button name="intent" value="quote" disabled={pending} className={cn(btn.gold, "justify-center")}>
              {pending ? <LoaderCircle className="size-4 animate-spin" /> : <FilePlus2 className="size-4" />} Save &amp; create quotation
            </button>
            <button name="intent" value="save" disabled={pending} className={cn(btn.outline, "justify-center")}>
              <Save className="size-4" /> Save enquiry
            </button>
          </div>
          <p className="mt-3 text-xs text-grey">No message is sent to the customer. Customers with the same mobile number are linked automatically.</p>
        </div>
      </aside>
    </form>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white">
      <h2 className="border-b border-line px-5 py-3.5 font-heading text-[15px] font-semibold text-forest">{title}</h2>
      <div className="grid gap-4 p-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function Field({ id, label: text, error, hint, required, wide, children }: { id: string; label: string; error?: string; hint?: string | null; required?: boolean; wide?: boolean; children: ReactNode }) {
  return (
    <div className={cn(wide && "sm:col-span-2")}>
      <label htmlFor={id} className={label}>{text}{required && <span className="text-rose-600"> *</span>}</label>
      {children}
      {error ? <p className="mt-1 text-xs font-medium text-rose-700">{error}</p> : hint ? <p className="mt-1 text-xs font-medium text-emerald-700">{hint}</p> : null}
    </div>
  );
}
