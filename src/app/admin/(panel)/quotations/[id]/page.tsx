import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyPlus, Download, ExternalLink, Mail, MessageCircle, Pencil } from "lucide-react";
import { CopyButton } from "@/components/admin/copy-button";
import { btn, Notice, PageHeader, Panel, StatusBadge } from "@/components/admin/ui";
import { QuotationDocument } from "@/components/quotation/quotation-document";
import { duplicateQuotation, setQuotationStatus } from "@/app/actions/quotations";
import { requireAdmin } from "@/lib/auth";
import { formatDate, formatDateTime, formatINR, whatsappHref } from "@/lib/format";
import { getQuotationBusiness, getQuotationById, quotationLinks } from "@/lib/quotations";

export const metadata = { title: "Quotation" };

export default async function QuotationDetail({ params, searchParams }: PageProps<"/admin/quotations/[id]">) {
  await requireAdmin();
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const [q, biz] = await Promise.all([getQuotationById(id), getQuotationBusiness()]);
  if (!q) notFound();

  const { link, pdf } = await quotationLinks(q.token);
  const trip = `${q.pickupLocation}${q.dropLocation ? ` to ${q.dropLocation}` : ""} on ${formatDate(q.pickupDate)}`;
  const message = [
    `Hello ${q.customerName},`,
    `Here is your quotation ${q.number} from ${biz.brand} for ${trip}.`,
    `Total: ${formatINR(q.total, q.currency)}${q.advanceAmount ? ` (advance ${formatINR(q.advanceAmount, q.currency)} to reserve)` : ""}`,
    `View and accept online: ${link}`,
    `Download PDF: ${pdf}`,
    `Valid until ${formatDate(q.validUntil)}.`,
  ].join("\n");
  const wa = whatsappHref(q.customerMobile, message);
  const mail = q.customerEmail ? `mailto:${q.customerEmail}?subject=${encodeURIComponent(`Quotation ${q.number} – ${biz.brand}`)}&body=${encodeURIComponent(message)}` : null;
  const expired = q.status === "SENT" && q.expired;

  const statusActions: { to: string; label: string; show: boolean }[] = [
    { to: "SENT", label: "Mark as sent", show: q.status === "DRAFT" },
    { to: "ACCEPTED", label: "Mark accepted", show: q.status === "SENT" || q.status === "DECLINED" },
    { to: "DECLINED", label: "Mark declined", show: q.status === "SENT" },
    { to: "CANCELLED", label: "Cancel quotation", show: q.status !== "CANCELLED" && q.status !== "ACCEPTED" },
    { to: "DRAFT", label: "Back to draft", show: q.status === "CANCELLED" },
  ];

  return (
    <>
      <PageHeader
        back={{ href: q.enquiryId ? `/admin/enquiries/${q.enquiryId}` : "/admin/quotations", label: q.enquiryId ? "Enquiry" : "Quotations" }}
        title={`${q.number} · ${q.customerName}`}
        description={<>Created {formatDateTime(q.createdAt)}{q.createdBy ? ` by ${q.createdBy}` : ""} · {formatINR(q.total, q.currency)}</>}
        actions={
          <>
            {q.status !== "ACCEPTED" && <Link href={`/admin/quotations/${q.id}/edit`} className={btn.outline}><Pencil className="size-4" /> Edit</Link>}
            <form action={duplicateQuotation.bind(null, q.id)}><button className={btn.outline}><CopyPlus className="size-4" /> Duplicate</button></form>
          </>
        }
      />

      {sp.saved === "sent" && <div className="mb-5"><Notice>Saved and marked as sent. Share it with the customer using the buttons below.</Notice></div>}
      {sp.saved === "draft" && <div className="mb-5"><Notice tone="info">Draft saved. The link works, but the customer can only accept once it is marked as sent.</Notice></div>}
      {expired && <div className="mb-5"><Notice tone="error">This quotation expired on {formatDate(q.validUntil)}. Edit the valid-until date or duplicate it to send a new one.</Notice></div>}

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <QuotationDocument q={q} biz={biz} />

        <div className="space-y-5 xl:sticky xl:top-6">
          <Panel title="Send to customer" actions={<StatusBadge status={q.status} kind="quotation" />}>
            <div className="grid gap-2">
              {wa && <a href={wa} target="_blank" rel="noopener" className={`${btn.gold} justify-center`}><MessageCircle className="size-4" /> Send on WhatsApp</a>}
              {mail && <a href={mail} className={`${btn.outline} justify-center`}><Mail className="size-4" /> Send by email</a>}
              <CopyButton text={link} label="Copy web link" />
              <a href={link} target="_blank" rel="noopener" className={`${btn.outline} justify-center`}><ExternalLink className="size-4" /> Open web link</a>
              <a href={`${pdf}?download=1`} className={`${btn.outline} justify-center`}><Download className="size-4" /> Download PDF</a>
            </div>
            {q.status === "DRAFT" && <p className="mt-3 text-xs text-grey">Sending on WhatsApp or email does not change the status. Use “Mark as sent” once it has gone out.</p>}
          </Panel>

          <Panel title="Status">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-grey">Sent</dt><dd>{q.sentAt ? formatDateTime(q.sentAt) : "—"}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-grey">First viewed</dt><dd>{q.viewedAt ? formatDateTime(q.viewedAt) : "Not yet"}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-grey">Response</dt><dd>{q.respondedAt ? formatDateTime(q.respondedAt) : "—"}</dd></div>
            </dl>
            {q.responseNote && <p className="mt-3 rounded-lg bg-sand px-3 py-2 text-sm text-forest-700">“{q.responseNote}”</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              {statusActions.filter((a) => a.show).map((a) => (
                <form key={a.to} action={setQuotationStatus.bind(null, q.id, a.to)}>
                  <button className={a.to === "CANCELLED" ? btn.danger : btn.outline}>{a.label}</button>
                </form>
              ))}
            </div>
            {q.status === "ACCEPTED" && q.enquiryId && (
              <p className="mt-3 text-xs text-grey">
                Accepted. Next: <Link href={`/admin/enquiries/${q.enquiryId}`} className="font-semibold text-forest underline">create the booking</Link> from the enquiry once the vehicle is assigned.
              </p>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}
