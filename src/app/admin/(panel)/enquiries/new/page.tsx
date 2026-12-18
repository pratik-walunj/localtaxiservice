import { PageHeader } from "@/components/admin/ui";
import { ManualEnquiryForm } from "@/components/admin/manual-enquiry-form";
import { createManualEnquiry } from "@/app/actions/operations";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { todayIST } from "@/lib/format";

export const metadata = { title: "Add enquiry" };

export default async function NewEnquiryPage() {
  await requireAdmin();
  const vehicles = await prisma.vehicleCategory.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" }, select: { slug: true, name: true } });
  return (
    <>
      <PageHeader
        back={{ href: "/admin/enquiries", label: "Enquiries" }}
        title="Add enquiry"
        description="Record a booking request that came in by phone, WhatsApp or in person, so it is tracked with the rest."
      />
      <ManualEnquiryForm action={createManualEnquiry} vehicles={vehicles} today={todayIST()} />
    </>
  );
}
