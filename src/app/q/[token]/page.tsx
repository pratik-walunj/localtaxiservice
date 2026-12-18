import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { after } from "next/server";
import { CheckCircle2, Download, Info, MessageCircle } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { PrintButton } from "@/components/quotation/print-button";
import { QuotationDocument } from "@/components/quotation/quotation-document";
import { QuoteResponse } from "@/components/quotation/quote-response";
import { respondToQuotation } from "@/app/actions/quotations";
import { prisma } from "@/lib/db";
import { formatDate, formatINR, whatsappHref } from "@/lib/format";
import { getQuotationBusiness, getQuotationByToken } from "@/lib/quotations";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

// Private, per-customer page: never indexed, never cached.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/q/[token]">): Promise<Metadata> {
  const { token } = await params;
  const q = await getQuotationByToken(token);
  return {
    title: q ? `Quotation ${q.number}` : "Quotation",
    robots: { index: false, follow: false },
    referrer: "no-referrer",
  };
}

function Banner({ tone, children }: { tone: "info" | "success" | "warn"; children: React.ReactNode }) {
  const cls = {
    info: "bg-sky-50 text-sky-900 ring-sky-200",
    success: "bg-emerald-50 text-emerald-900 ring-emerald-200",
    warn: "bg-amber-50 text-amber-900 ring-amber-200",
  }[tone];
  const Icon = tone === "success" ? CheckCircle2 : Info;
  return (
    <div className={`flex gap-3 rounded-2xl p-4 text-sm ring-1 ${cls}`}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  );
}

export default async function PublicQuotationPage({ params }: PageProps<"/q/[token]">) {
  const { token } = await params;
  const [q, biz] = await Promise.all([getQuotationByToken(token), getQuotationBusiness()]);
  if (!q) notFound();

  // Record the first customer view (admin previews don't count).
  if (!q.viewedAt && q.status !== "DRAFT") {
    const isAdmin = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
    if (!isAdmin) after(() => prisma.quotation.updateMany({ where: { id: q.id, viewedAt: null }, data: { viewedAt: new Date() } }));
  }

  const total = formatINR(q.total, q.currency) ?? "";
  const wa = whatsappHref(biz.whatsapp, `Hello ${biz.brand}, I have a question about quotation ${q.number}.`);
  const canRespond = q.status === "SENT" && !q.expired;

  return (
    <div className="min-h-full bg-sand pb-16 print:bg-white print:pb-0">
      <div className="border-b border-line bg-white print:hidden">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Logo name={biz.brand} />
          <div className="flex flex-wrap gap-2">
            <a href={`/q/${token}/pdf?download=1`} className="inline-flex h-10 items-center gap-2 rounded-full bg-forest px-4 text-sm font-semibold text-white hover:bg-forest-700">
              <Download className="size-4" /> Download PDF
            </a>
            <PrintButton />
            {wa && (
              <a href={wa} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-2 rounded-full bg-[#1f9d55] px-4 text-sm font-semibold text-white hover:bg-[#178a49]">
                <MessageCircle className="size-4" /> Ask on WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-4xl space-y-5 px-4 pt-6 print:max-w-none print:p-0">
        <div className="space-y-3 print:hidden">
          {q.status === "DRAFT" && <Banner tone="warn">This is a draft and may still change. We will send you the final quotation.</Banner>}
          {q.status === "ACCEPTED" && <Banner tone="success">You accepted this quotation{q.respondedAt ? ` on ${formatDate(q.respondedAt)}` : ""}. We will confirm the vehicle and booking details with you.</Banner>}
          {q.status === "DECLINED" && <Banner tone="info">You declined this quotation. Contact us any time if you would like a revised one.</Banner>}
          {q.status === "CANCELLED" && <Banner tone="info">This quotation has been withdrawn. Please contact us for an updated quotation.</Banner>}
          {q.status === "SENT" && q.expired && <Banner tone="warn">This quotation expired on {formatDate(q.validUntil)}. Please contact us for an updated price.</Banner>}
        </div>

        <QuotationDocument q={q} biz={biz} />

        {canRespond && (
          <div className="print:hidden">
            <QuoteResponse accept={respondToQuotation.bind(null, token, "ACCEPTED")} decline={respondToQuotation.bind(null, token, "DECLINED")} total={total} />
          </div>
        )}
      </main>
    </div>
  );
}
