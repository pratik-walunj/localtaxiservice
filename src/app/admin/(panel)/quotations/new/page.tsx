import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/ui";
import { QuotationBuilder } from "@/components/admin/quotation-builder";
import { saveQuotation } from "@/app/actions/quotations";
import { initialFromEnquiry, vehicleOptions } from "@/lib/admin/quotation-initial";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata = { title: "New quotation" };

export default async function NewQuotationPage({ searchParams }: PageProps<"/admin/quotations/new">) {
  await requireAdmin();
  const sp = await searchParams;
  const enquiryId = typeof sp.enquiry === "string" ? sp.enquiry : null;
  const [initial, enquiry] = await Promise.all([
    initialFromEnquiry(enquiryId),
    enquiryId ? prisma.enquiry.findUnique({ where: { id: enquiryId }, select: { reference: true, routeId: true } }) : null,
  ]);
  const vehicles = await vehicleOptions(enquiry?.routeId ?? null);
  if (!initial) notFound();
  return (
    <>
      <PageHeader
        back={enquiryId ? { href: `/admin/enquiries/${enquiryId}`, label: `Enquiry ${enquiry?.reference ?? ""}` } : { href: "/admin/quotations", label: "Quotations" }}
        title="New quotation"
        description={enquiry ? `Prefilled from enquiry ${enquiry.reference}. Check the details and add your prices.` : "Enter the customer, trip and prices."}
      />
      <QuotationBuilder action={saveQuotation.bind(null, null, enquiryId)} initial={initial} vehicles={vehicles} />
    </>
  );
}
