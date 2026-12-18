import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { todayIST } from "@/lib/format";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata: Metadata = { title: { default: "Admin", template: "%s · LTS Admin" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const admin = await requireAdmin();
  const startToday = new Date(`${todayIST()}T00:00:00+05:30`);
  const endToday = new Date(startToday.getTime() + 86_400_000);
  const [newEnquiries, followUpsDue, tripsToday, quotesOpen] = await Promise.all([
    prisma.enquiry.count({ where: { status: "NEW" } }),
    prisma.enquiry.count({ where: { followUpAt: { lt: endToday }, status: { in: ["NEW", "CONTACTED", "QUOTATION_SENT", "FOLLOW_UP"] } } }),
    prisma.booking.count({ where: { pickupAt: { gte: startToday, lt: endToday }, status: { in: ["SCHEDULED", "IN_PROGRESS"] } } }),
    prisma.quotation.count({ where: { status: "SENT", validUntil: { gte: new Date(`${todayIST()}T00:00:00Z`) } } }),
  ]);
  return (
    <div className="min-h-screen bg-sand">
      <Suspense>
        <AdminNav user={admin} counts={{ newEnquiries, tripsToday, quotesOpen }} />
      </Suspense>
      <div className="lg:pl-64">
        <AdminTopbar followUpsDue={followUpsDue} />
        {/* Grid and flex children may shrink below their content width, so wide tables scroll inside their own box instead of widening the page on phones. */}
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8 [&_.grid>*]:min-w-0">{children}</main>
      </div>
    </div>
  );
}
