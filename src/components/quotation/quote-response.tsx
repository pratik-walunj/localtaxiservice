"use client";

import { useActionState, useState, useTransition } from "react";
import { CheckCircle2, LoaderCircle, XCircle } from "lucide-react";
import type { QuoteState } from "@/app/actions/quotations";

/** Accept / decline buttons on the public quotation page. */
export function QuoteResponse({
  accept,
  decline,
  total,
}: {
  accept: (s: QuoteState, f: FormData) => Promise<QuoteState>;
  decline: (s: QuoteState, f: FormData) => Promise<QuoteState>;
  total: string;
}) {
  const [aState, aAction, aPending] = useActionState(accept, undefined);
  const [dState, dAction, dPending] = useActionState(decline, undefined);
  const [, start] = useTransition();
  const [note, setNote] = useState("");
  const [confirmDecline, setConfirmDecline] = useState(false);
  const done = aState?.ok || dState?.ok;
  const error = aState?.error || dState?.error;
  const pending = aPending || dPending;

  if (done) {
    return (
      <div role="status" className="flex gap-3 rounded-2xl bg-emerald-50 p-5 text-emerald-900 ring-1 ring-emerald-200">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden />
        <p className="text-sm">{done}</p>
      </div>
    );
  }

  const submit = (which: "a" | "d") => {
    const f = new FormData();
    f.set("note", note);
    start(() => (which === "a" ? aAction(f) : dAction(f)));
  };

  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-line sm:p-6">
      <h2 className="font-heading text-lg font-semibold text-forest">Happy with this quotation?</h2>
      <p className="mt-1 text-sm text-forest-700">Accept it here and we will call you to confirm the vehicle and the advance payment. Total {total}.</p>
      <label htmlFor="note" className="mt-4 block text-xs font-semibold text-forest-700">Message for us (optional)</label>
      <textarea
        id="note"
        rows={2}
        maxLength={500}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="e.g. Please send the driver details a day before."
        className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm outline-none focus:border-saffron focus:ring-3 focus:ring-saffron/25"
      />
      {error && <p role="alert" className="mt-3 text-sm font-medium text-rose-700">{error}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={pending}
          onClick={() => submit("a")}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-saffron px-6 text-sm font-bold text-forest hover:bg-saffron-300 disabled:opacity-60"
        >
          {aPending ? <LoaderCircle className="size-4 animate-spin" /> : <CheckCircle2 className="size-4" />} Accept quotation
        </button>
        {confirmDecline ? (
          <button
            type="button"
            disabled={pending}
            onClick={() => submit("d")}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-rose-200 px-5 text-sm font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-60"
          >
            {dPending ? <LoaderCircle className="size-4 animate-spin" /> : <XCircle className="size-4" />} Yes, decline
          </button>
        ) : (
          <button type="button" disabled={pending} onClick={() => setConfirmDecline(true)} className="inline-flex h-11 items-center px-4 text-sm font-semibold text-grey hover:text-forest">
            Decline
          </button>
        )}
      </div>
      <p className="mt-3 text-xs text-grey">Accepting does not take any payment. Your booking is confirmed once we confirm the vehicle with you.</p>
    </div>
  );
}
