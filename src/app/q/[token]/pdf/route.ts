import { getQuotationBusiness, getQuotationByToken } from "@/lib/quotations";
import { renderQuotationPdf } from "@/lib/quotation-pdf";

export const dynamic = "force-dynamic";

/** The quotation as an A4 PDF. Opens in the browser; add ?download=1 to save it. */
export async function GET(req: Request, { params }: RouteContext<"/q/[token]/pdf">) {
  const { token } = await params;
  const [q, biz] = await Promise.all([getQuotationByToken(token), getQuotationBusiness()]);
  if (!q) return new Response("Quotation not found", { status: 404 });

  const pdf = await renderQuotationPdf(q, biz);
  const download = new URL(req.url).searchParams.has("download");
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="Quotation-${q.number}.pdf"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
