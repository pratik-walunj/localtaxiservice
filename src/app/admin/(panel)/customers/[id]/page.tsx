import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionForm } from "@/components/admin/action-form";
import { input, label, PageHeader, Panel, StatusBadge, Table } from "@/components/admin/ui";
import { updateCustomer } from "@/app/actions/operations";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatDate, formatDateTime, formatPhone } from "@/lib/format";

export const metadata = { title: "Customer" };

export default async function CustomerDetail({ params }: PageProps<"/admin/customers/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const c = await prisma.customer.findUnique({
    where: { id },
    include: { enquiries: { orderBy: { createdAt: "desc" } }, bookings: { orderBy: { pickupAt: "desc" } } },
  });
  if (!c) notFound();
  return (
    <>
      <PageHeader back={{ href: "/admin/customers", label: "Customers" }} title={c.name} description={`${formatPhone(c.mobile)}${c.whatsapp && c.whatsapp !== c.mobile ? ` · WhatsApp ${formatPhone(c.whatsapp)}` : ""}`} />
      <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-5">
          <h2 className="font-heading font-semibold text-forest">Enquiries</h2>
          <Table>
            <thead><tr><th>Reference</th><th>Received</th><th>Trip</th><th>Travel</th><th>Status</th></tr></thead>
            <tbody>
              {c.enquiries.map((e) => (
                <tr key={e.id}>
                  <td><Link href={`/admin/enquiries/${e.id}`} className="font-mono text-[13px] font-semibold text-forest hover:underline">{e.reference}</Link></td>
                  <td className="text-grey">{formatDateTime(e.createdAt)}</td>
                  <td>{e.pickupLocation}{e.dropLocation ? ` → ${e.dropLocation}` : ""}</td>
                  <td>{formatDate(e.pickupDate)}</td>
                  <td><StatusBadge status={e.status} /></td>
                </tr>
              ))}
            </tbody>
          </Table>
          {c.bookings.length > 0 && (
            <>
              <h2 className="font-heading font-semibold text-forest">Bookings</h2>
              <Table>
                <thead><tr><th>Booking</th><th>Pickup</th><th>Trip</th><th>Status</th></tr></thead>
                <tbody>
                  {c.bookings.map((b) => (
                    <tr key={b.id}>
                      <td><Link href={`/admin/bookings/${b.id}`} className="font-mono text-[13px] font-semibold text-forest hover:underline">{b.reference}</Link></td>
                      <td>{formatDateTime(b.pickupAt)}</td>
                      <td>{b.pickupLocation}{b.dropLocation ? ` → ${b.dropLocation}` : ""}</td>
                      <td><StatusBadge status={b.status} kind="booking" /></td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </>
          )}
        </div>
        <Panel title="Details">
          <ActionForm action={updateCustomer.bind(null, c.id)}>
            <div><label htmlFor="name" className={label}>Name</label><input id="name" name="name" defaultValue={c.name} className={input} /></div>
            <div><label htmlFor="email" className={label}>Email</label><input id="email" name="email" type="email" defaultValue={c.email ?? ""} className={input} /></div>
            <div><label htmlFor="notes" className={label}>Notes</label><textarea id="notes" name="notes" rows={5} defaultValue={c.notes ?? ""} className={`${input} h-auto py-2`} /></div>
          </ActionForm>
        </Panel>
      </div>
    </>
  );
}
