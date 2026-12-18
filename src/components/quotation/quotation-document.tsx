import { CalendarDays, Car, Check, Clock, MapPin, Users } from "lucide-react";
import { MediaImage } from "@/components/site/media-image";
import { journeyLabel } from "@/lib/constants";
import { formatDate, formatINR, formatPhone, formatTime12 } from "@/lib/format";
import type { QuotationBusiness, QuotationView } from "@/lib/quotations";
import { cn } from "@/lib/utils";

const qty = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0$/, ""));

/** The quotation as a printable "paper" document. Same content as the PDF. */
export function QuotationDocument({ q, biz, className }: { q: QuotationView; biz: QuotationBusiness; className?: string }) {
  const money = (n: number) => formatINR(n, q.currency) ?? "—";
  const balance = q.advanceAmount ? Math.max(q.total - q.advanceAmount, 0) : null;
  const contact = [biz.phone ? `Phone ${biz.phoneDisplay || formatPhone(biz.phone)}` : null, biz.whatsapp ? `WhatsApp ${formatPhone(biz.whatsapp)}` : null, biz.email].filter(Boolean);

  return (
    <article className={cn("overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_-30px_rgb(18_59_53/0.35)] ring-1 ring-line print:rounded-none print:shadow-none print:ring-0", className)}>
      {/* Letterhead */}
      <header className="flex flex-wrap items-start justify-between gap-6 bg-forest px-6 py-6 text-white sm:px-10 print:bg-forest">
        <div>
          <p className="font-heading text-xl font-semibold">{biz.brand}</p>
          {biz.name !== biz.brand && <p className="text-sm text-white/75">{biz.name}</p>}
          {biz.address && <p className="mt-1 max-w-sm text-xs text-white/70">{biz.address}</p>}
          {contact.length > 0 && <p className="mt-1 text-xs text-white/70">{contact.join(" · ")}</p>}
          {biz.gstin && <p className="mt-1 text-xs text-white/70">GSTIN {biz.gstin}</p>}
        </div>
        <div className="text-right">
          <p className="font-heading text-2xl font-semibold tracking-wide text-saffron-300">QUOTATION</p>
          <p className="mt-1 font-mono text-sm">{q.number}</p>
          <p className="mt-1 text-xs text-white/70">Date {formatDate(q.sentAt ?? q.createdAt)}</p>
          <p className="text-xs text-white/70">Valid until {formatDate(q.validUntil)}</p>
        </div>
      </header>

      <div className="space-y-8 px-6 py-8 sm:px-10">
        {/* Customer + trip */}
        <div className="grid gap-6 sm:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-xs font-semibold tracking-wider text-grey uppercase">Prepared for</h2>
            <p className="mt-2 font-semibold text-forest">{q.customerName}</p>
            <p className="text-sm text-forest-700">{formatPhone(q.customerMobile)}</p>
            {q.customerEmail && <p className="text-sm text-forest-700">{q.customerEmail}</p>}
          </div>
          <div>
            <h2 className="text-xs font-semibold tracking-wider text-grey uppercase">Trip · {journeyLabel(q.journeyType)}</h2>
            <ul className="mt-2 space-y-1.5 text-sm text-forest-700">
              <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-saffron-700" aria-hidden /><span><strong className="font-semibold text-forest">{q.pickupLocation}</strong>{q.dropLocation && <> → <strong className="font-semibold text-forest">{q.dropLocation}</strong></>}</span></li>
              <li className="flex gap-2"><CalendarDays className="mt-0.5 size-4 shrink-0 text-saffron-700" aria-hidden />{formatDate(q.pickupDate)}{q.returnDate && <> – return {formatDate(q.returnDate)}</>}</li>
              {q.pickupTime && <li className="flex gap-2"><Clock className="mt-0.5 size-4 shrink-0 text-saffron-700" aria-hidden />Pickup at {formatTime12(q.pickupTime)}</li>}
              <li className="flex gap-2"><Users className="mt-0.5 size-4 shrink-0 text-saffron-700" aria-hidden />{q.passengers} passenger{q.passengers === 1 ? "" : "s"}</li>
              {q.vehicleName && <li className="flex gap-2"><Car className="mt-0.5 size-4 shrink-0 text-saffron-700" aria-hidden />{q.vehicleName}</li>}
            </ul>
          </div>
        </div>

        {q.vehicles.length === 1 && (q.vehicles[0].imageUrl || q.vehicles[0].features.length > 0) && (() => {
          const v = q.vehicles[0];
          return (
            <div className="grid overflow-hidden rounded-xl ring-1 ring-line sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              {v.imageUrl && (
                <div className="relative aspect-[16/10] bg-sand sm:aspect-auto sm:min-h-44">
                  <MediaImage src={v.imageUrl} alt={v.name} fill sizes="(min-width: 640px) 360px, 100vw" className="object-cover" />
                  {v.imageRepresentative && <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-forest-700">Representative photo</span>}
                </div>
              )}
              <div className="p-5">
                <h2 className="text-xs font-semibold tracking-wider text-grey uppercase">{v.quantity > 1 ? "Your vehicles" : "Your vehicle"}</h2>
                <p className="mt-1.5 font-heading text-lg font-semibold text-forest">{v.quantity > 1 && <span className="mr-1.5 inline-flex rounded-md bg-saffron-100 px-1.5 text-base text-saffron-700 tabular-nums">{v.quantity} ×</span>}{v.name}</p>
                <ul className="mt-2 grid gap-1 text-sm text-forest-700">
                  {v.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden />{f}</li>)}
                </ul>
                {v.imageRepresentative && <p className="mt-3 text-[11px] text-grey">The photo shows the vehicle type; the exact vehicle is confirmed at booking.</p>}
              </div>
            </div>
          );
        })()}

        {q.vehicles.length > 1 && (
          <div>
            <h2 className="text-xs font-semibold tracking-wider text-grey uppercase">Your vehicles · {q.vehicles.reduce((n, v) => n + v.quantity, 0)} in total</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {q.vehicles.map((v) => (
                <div key={v.id} className="overflow-hidden rounded-xl ring-1 ring-line">
                  {v.imageUrl && (
                    <div className="relative aspect-[16/9] bg-sand">
                      <MediaImage src={v.imageUrl} alt={v.name} fill sizes="(min-width: 640px) 320px, 100vw" className="object-cover" />
                      {v.imageRepresentative && <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-forest-700">Representative photo</span>}
                    </div>
                  )}
                  <div className="p-4">
                    <p className="font-heading text-base font-semibold text-forest">
                      <span className="mr-1.5 inline-flex rounded-md bg-saffron-100 px-1.5 text-sm text-saffron-700 tabular-nums">{v.quantity} ×</span>{v.name}
                    </p>
                    {v.features.length > 0 && (
                      <ul className="mt-2 grid gap-1 text-sm text-forest-700">
                        {v.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden />{f}</li>)}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {q.vehicles.some((v) => v.imageRepresentative) && <p className="mt-2 text-[11px] text-grey">Photos show the vehicle type; the exact vehicles are confirmed at booking.</p>}
          </div>
        )}

        {q.itinerary && (
          <div className="rounded-xl bg-sand px-5 py-4">
            <h2 className="text-xs font-semibold tracking-wider text-grey uppercase">Itinerary</h2>
            <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-forest-700">{q.itinerary}</p>
          </div>
        )}

        {/* Price table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b-2 border-forest text-left text-xs font-semibold tracking-wider text-grey uppercase">
                <th className="py-2 pr-3">Description</th>
                <th className="py-2 pr-3 text-right">Qty</th>
                <th className="py-2 pr-3 text-right">Rate</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {q.items.map((i) => (
                <tr key={i.id}>
                  <td className="py-2.5 pr-3 text-forest">{i.description}</td>
                  <td className="py-2.5 pr-3 text-right whitespace-nowrap text-forest-700 tabular-nums">{qty(i.quantity)}{i.unit ? ` ${i.unit}` : ""}</td>
                  <td className="py-2.5 pr-3 text-right whitespace-nowrap text-forest-700 tabular-nums">{money(i.rate)}</td>
                  <td className="py-2.5 text-right font-semibold whitespace-nowrap text-forest tabular-nums">{money(i.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <dl className="mt-3 ml-auto max-w-xs space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="text-grey">Subtotal</dt><dd className="tabular-nums">{money(q.subtotal)}</dd></div>
            {q.discount > 0 && <div className="flex justify-between"><dt className="text-grey">Discount</dt><dd className="tabular-nums">− {money(q.discount)}</dd></div>}
            {q.taxAmount > 0 && <div className="flex justify-between"><dt className="text-grey">{q.taxLabel || "Tax"} ({q.taxRate}%)</dt><dd className="tabular-nums">{money(q.taxAmount)}</dd></div>}
            <div className="flex justify-between rounded-lg bg-forest px-3 py-2 text-base font-bold text-white"><dt>Total</dt><dd className="tabular-nums">{money(q.total)}</dd></div>
            {q.advanceAmount ? (
              <>
                <div className="flex justify-between pt-1"><dt className="text-grey">Advance to reserve</dt><dd className="font-semibold tabular-nums">{money(q.advanceAmount)}</dd></div>
                <div className="flex justify-between"><dt className="text-grey">Balance</dt><dd className="tabular-nums">{money(balance!)}</dd></div>
              </>
            ) : null}
          </dl>
        </div>

        {(q.inclusions.length > 0 || q.exclusions.length > 0) && (
          <div className="grid gap-6 sm:grid-cols-2">
            {q.inclusions.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">Included</h2>
                <ul className="mt-2 space-y-1 text-sm text-forest-700">{q.inclusions.map((x) => <li key={x} className="flex gap-2"><span className="text-emerald-600">✓</span>{x}</li>)}</ul>
              </div>
            )}
            {q.exclusions.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold tracking-wider text-rose-700 uppercase">Not included</h2>
                <ul className="mt-2 space-y-1 text-sm text-forest-700">{q.exclusions.map((x) => <li key={x} className="flex gap-2"><span className="text-rose-600">✕</span>{x}</li>)}</ul>
              </div>
            )}
          </div>
        )}

        {q.notes && (
          <div>
            <h2 className="text-xs font-semibold tracking-wider text-grey uppercase">Note</h2>
            <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-forest-700">{q.notes}</p>
          </div>
        )}
        {biz.paymentInstructions && (
          <div className="rounded-xl border border-line px-5 py-4">
            <h2 className="text-xs font-semibold tracking-wider text-grey uppercase">Payment</h2>
            <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-forest-700">{biz.paymentInstructions}</p>
          </div>
        )}
        {q.terms && (
          <div>
            <h2 className="text-xs font-semibold tracking-wider text-grey uppercase">Terms and conditions</h2>
            <p className="mt-2 text-xs leading-relaxed whitespace-pre-line text-grey">{q.terms}</p>
          </div>
        )}
      </div>
      <footer className="border-t border-line px-6 py-4 text-center text-xs text-grey sm:px-10">
        {biz.brand} · {biz.website.replace(/^https?:\/\//, "")}
      </footer>
    </article>
  );
}
