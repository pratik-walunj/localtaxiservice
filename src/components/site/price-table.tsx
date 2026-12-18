import { Info } from "lucide-react";
import { journeyLabel } from "@/lib/constants";
import type { PriceDTO } from "@/lib/data";
import { formatINR } from "@/lib/format";

function chargeLine(label: string, included: boolean, amount: number | null, currency: string) {
  if (included) return `${label} included`;
  if (amount != null) return `${label}: ${formatINR(amount, currency)}`;
  return `${label} extra, as applicable`;
}

/** Shows only verified, active tariffs. Renders nothing when none exist. */
export function PriceTable({ prices, title = "Verified fares" }: { prices: PriceDTO[]; title?: string }) {
  if (!prices.length) return null;
  return (
    <div className="card-surface overflow-hidden">
      <div className="border-b border-line bg-sand px-5 py-4">
        <h3 className="font-heading text-lg font-semibold text-forest">{title}</h3>
        <p className="mt-0.5 text-xs text-grey">Fares confirmed by our team. Final quotation depends on date, timing and exact itinerary.</p>
      </div>
      <ul className="divide-y divide-line">
        {prices.map((p) => (
          <li key={p.id} className="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_auto] sm:items-start">
            <div>
              <p className="font-semibold text-forest">
                {p.vehicle.name}
                {p.label && <span className="font-normal text-grey"> · {p.label}</span>}
                {p.journeyType && <span className="font-normal text-grey"> · {journeyLabel(p.journeyType)}</span>}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-grey">
                {[
                  p.minKmPerDay ? `Minimum ${p.minKmPerDay} km/day` : null,
                  p.driverAllowancePerDay != null ? `Driver allowance ${formatINR(p.driverAllowancePerDay, p.currency)}/day` : null,
                  chargeLine("Tolls", p.tollIncluded, p.tollCharges, p.currency),
                  chargeLine("Parking", p.parkingIncluded, p.parkingCharges, p.currency),
                  chargeLine("State tax", p.stateTaxIncluded, p.stateTaxCharges, p.currency),
                  p.crossBorderCharges != null ? `Nepal cross-border charges: ${formatINR(p.crossBorderCharges, p.currency)}` : null,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              {p.notes && (
                <p className="mt-1.5 flex gap-1.5 text-xs text-forest-700">
                  <Info className="mt-0.5 size-3.5 shrink-0 text-saffron-700" aria-hidden /> {p.notes}
                </p>
              )}
            </div>
            <p className="font-heading text-xl font-bold text-forest sm:text-right">
              {p.pricingType === "FIXED" ? formatINR(p.fixedFare, p.currency) : `${formatINR(p.perKmRate, p.currency)}`}
              <span className="block text-xs font-medium text-grey">{p.pricingType === "FIXED" ? "fixed fare" : "per km"}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
