import { NextResponse, type NextRequest } from "next/server";
import { getAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { bookingWhere } from "@/lib/admin/booking-query";

const esc = (v: unknown) => {
  let s = v === null || v === undefined ? "" : v instanceof Date ? v.toISOString() : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // prevent spreadsheet formula injection
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const ist = (d: Date) => new Intl.DateTimeFormat("en-CA", { dateStyle: "short", timeStyle: "short", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(d);

export async function GET(req: NextRequest) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const sp = Object.fromEntries(req.nextUrl.searchParams.entries());
  const rows = await prisma.booking.findMany({
    where: bookingWhere(sp),
    orderBy: { pickupAt: "asc" },
    take: 10000,
    include: { customer: { select: { name: true, mobile: true } }, vehicle: { select: { name: true, registrationNo: true } }, enquiry: { select: { reference: true } } },
  });
  const header = ["Booking", "Enquiry", "Status", "Pickup (IST)", "Return date", "Customer", "Mobile", "Pickup", "Drop", "Vehicle", "Registration", "Driver", "Driver phone", "Agreed fare", "Advance paid", "Balance", "Notes"];
  const lines = rows.map((b) => {
    const fare = b.agreedFare === null ? null : Number(b.agreedFare);
    const balance = fare === null ? null : fare - Number(b.advancePaid ?? 0);
    return [b.reference, b.enquiry?.reference, b.status, ist(b.pickupAt), b.returnDate?.toISOString().slice(0, 10), b.customer.name, b.customer.mobile, b.pickupLocation, b.dropLocation, b.vehicle?.name, b.vehicle?.registrationNo, b.driverName, b.driverPhone, fare, b.advancePaid?.toString(), balance, b.notes].map(esc).join(",");
  });
  return new NextResponse([header.join(","), ...lines].join("\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="bookings-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" },
  });
}
