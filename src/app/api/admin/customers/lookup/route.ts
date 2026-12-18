import { NextResponse, type NextRequest } from "next/server";
import { getAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { normalizePhone } from "@/lib/format";

/** Admin-only: find an existing customer by mobile, to autofill the quotation builder. */
export async function GET(req: NextRequest) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const mobile = normalizePhone(req.nextUrl.searchParams.get("mobile"));
  if (!mobile) return NextResponse.json({ customer: null });
  const c = await prisma.customer.findUnique({
    where: { mobile },
    select: { name: true, email: true, _count: { select: { enquiries: true, quotations: true } } },
  });
  return NextResponse.json(
    { customer: c ? { name: c.name, email: c.email, enquiries: c._count.enquiries, quotations: c._count.quotations } : null },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
