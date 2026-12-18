import { NextResponse, type NextRequest } from "next/server";
import { getAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { enquiryWhere } from "@/lib/admin/enquiry-query";

const esc = (v: unknown) => {
  let s = v === null || v === undefined ? "" : v instanceof Date ? v.toISOString() : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // prevent spreadsheet formula injection
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export async function GET(req: NextRequest) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const sp = Object.fromEntries(req.nextUrl.searchParams.entries());
  const rows = await prisma.enquiry.findMany({ where: enquiryWhere(sp), orderBy: { createdAt: "desc" }, take: 10000, include: { vehicleCategory: { select: { name: true } } } });
  const header = ["Reference", "Received", "Status", "Name", "Mobile", "WhatsApp", "Email", "Journey", "Pickup", "Drop", "Pickup date", "Pickup time", "Return date", "Passengers", "Vehicle", "Quoted", "Special requirements", "Source", "UTM source", "UTM campaign"];
  const lines = rows.map((e) =>
    [e.reference, e.createdAt, e.status, e.name, e.mobile, e.whatsapp, e.email, e.journeyType, e.pickupLocation, e.dropLocation, e.pickupDate.toISOString().slice(0, 10), e.pickupTime, e.returnDate?.toISOString().slice(0, 10), e.passengers, e.vehicleCategory?.name ?? e.vehiclePreference, e.quotedAmount?.toString(), e.specialRequirements, e.sourcePath, e.utmSource, e.utmCampaign].map(esc).join(","),
  );
  return new NextResponse([header.join(","), ...lines].join("\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="enquiries-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" },
  });
}
