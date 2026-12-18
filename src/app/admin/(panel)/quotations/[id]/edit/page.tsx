import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/ui";
import { QuotationBuilder } from "@/components/admin/quotation-builder";
import { saveQuotation } from "@/app/actions/quotations";
import { initialFromQuotation, vehicleOptions } from "@/lib/admin/quotation-initial";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getQuotationById } from "@/lib/quotations";

export const metadata = { title: "Edit quotation" };

export default async function EditQuotationPage({ params }: PageProps<"/admin/quotations/[id]/edit">) {
  await requireAdmin();
  const { id } = await params;
  const q = await getQuotationById(id);
  if (!q) notFound();
  const routeId = q.enquiryId ? (await prisma.enquiry.findUnique({ where: { id: q.enquiryId }, select: { routeId: true } }))?.routeId ?? null : null;
  const vehicles = await vehicleOptions(routeId);
  return (
    <>
      <PageHeader
        back={{ href: `/admin/quotations/${q.id}`, label: q.number }}
        title={`Edit ${q.number}`}
        description={q.status === "SENT" ? "This quotation was already sent. The customer's link will show your changes immediately." : undefined}
      />
      <QuotationBuilder action={saveQuotation.bind(null, q.id, q.enquiryId)} initial={initialFromQuotation(q)} vehicles={vehicles} locked={q.status === "ACCEPTED"} />
    </>
  );
}
