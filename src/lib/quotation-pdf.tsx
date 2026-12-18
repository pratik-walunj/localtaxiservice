import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Document, Font, Image, Link, Page, renderToBuffer, StyleSheet, Text, View } from "@react-pdf/renderer";
import { sniffImage, UPLOAD_ROOT } from "@/lib/uploads";
import { journeyLabel } from "@/lib/constants";
import { formatDate, formatINR, formatPhone, formatTime12 } from "@/lib/format";
import { quotationLinks, type QuotationBusiness, type QuotationView } from "@/lib/quotations";

// Geist (SIL Open Font License) is bundled because the built-in PDF fonts have no ₹ sign.
// Headings use Helvetica-Bold; anything that may contain ₹ uses Geist.
Font.register({ family: "Geist", src: path.join(process.cwd(), /* turbopackIgnore: true */ "src/assets/fonts/Geist-Regular.ttf") });
Font.registerHyphenationCallback((word) => [word]);

const C = { forest: "#123B35", forest700: "#0E5E52", saffron: "#E8833A", saffron300: "#F2A96B", saffron700: "#A4501A", sand: "#FBF8F3", line: "#E9E2D7", grey: "#66706B", green: "#047857", rose: "#BE123C" };

// Note: lineHeight is set only on paragraph Text styles. On the Page it stops react-pdf
// from drawing the absolutely positioned footer, and on a View it spreads every line apart.
const s = StyleSheet.create({
  page: { fontFamily: "Geist", fontSize: 9.5, color: C.forest, paddingTop: 0, paddingBottom: 56, paddingHorizontal: 0 },
  head: { backgroundColor: C.forest, color: "#fff", paddingVertical: 20, paddingHorizontal: 36, flexDirection: "row", justifyContent: "space-between" },
  brand: { fontFamily: "Helvetica-Bold", fontSize: 16 },
  headSmall: { fontSize: 8.5, color: "#C9D6D2", marginTop: 2 },
  qTitle: { fontFamily: "Helvetica-Bold", fontSize: 18, color: C.saffron300, letterSpacing: 1.5, textAlign: "right" },
  body: { paddingHorizontal: 36, paddingTop: 4 },
  para: { lineHeight: 1.45 },
  h: { fontFamily: "Helvetica-Bold", fontSize: 7.5, color: C.grey, letterSpacing: 1, textTransform: "uppercase", marginBottom: 5 },
  strong: { fontFamily: "Helvetica-Bold" },
  row2: { flexDirection: "row", gap: 24, marginBottom: 16 },
  box: { backgroundColor: C.sand, borderRadius: 6, padding: 12, marginBottom: 16 },
  th: { flexDirection: "row", borderBottomWidth: 1.5, borderBottomColor: C.forest, paddingBottom: 5 },
  thText: { fontFamily: "Helvetica-Bold", fontSize: 7.5, color: C.grey, letterSpacing: 0.8, textTransform: "uppercase" },
  tr: { flexDirection: "row", borderBottomWidth: 0.75, borderBottomColor: C.line, paddingVertical: 6 },
  cDesc: { width: "52%", paddingRight: 8 },
  cQty: { width: "14%", textAlign: "right", paddingRight: 8 },
  cRate: { width: "17%", textAlign: "right", paddingRight: 8 },
  cAmt: { width: "17%", textAlign: "right" },
  totals: { marginTop: 10, marginLeft: "auto", width: "46%" },
  tRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 2.5 },
  totalBar: { flexDirection: "row", justifyContent: "space-between", backgroundColor: C.forest, color: "#fff", borderRadius: 5, paddingVertical: 7, paddingHorizontal: 10, marginTop: 4 },
  bullet: { flexDirection: "row", marginBottom: 2.5 },
  small: { fontSize: 8, color: C.grey, lineHeight: 1.5 },
  footer: { position: "absolute", bottom: 20, left: 36, right: 36, flexDirection: "row", justifyContent: "space-between", fontSize: 7.5, color: C.grey, borderTopWidth: 0.75, borderTopColor: C.line, paddingTop: 7 },
});

type PdfImage = { data: Buffer; format: "jpg" | "png" };
const REMOTE_HOSTS = [/^images\.unsplash\.com$/, /^res\.cloudinary\.com$/, /^ik\.imagekit\.io$/, /\.googleusercontent\.com$/];

/**
 * Loads the vehicle photo for the PDF. The PDF engine only embeds JPG and PNG, so the
 * real file type is checked; anything else (WebP, AVIF, failures) is simply left out.
 */
async function loadPdfImage(url: string | null): Promise<PdfImage | null> {
  if (!url) return null;
  try {
    let buf: Buffer;
    if (url.startsWith("/media/")) {
      const file = path.resolve(/*turbopackIgnore: true*/ UPLOAD_ROOT, ...url.slice("/media/".length).split("/").map(decodeURIComponent));
      if (!file.startsWith(UPLOAD_ROOT + path.sep)) return null;
      buf = await readFile(file);
    } else {
      const u = new URL(url);
      if (u.protocol !== "https:" || !REMOTE_HOSTS.some((r) => r.test(u.hostname))) return null;
      if (u.hostname === "images.unsplash.com") {
        u.searchParams.set("w", "900");
        u.searchParams.set("q", "70");
        u.searchParams.set("fm", "jpg");
      }
      const r = await fetch(u, { signal: AbortSignal.timeout(6000) });
      if (!r.ok) return null;
      buf = Buffer.from(await r.arrayBuffer());
      if (buf.length > 6 * 1024 * 1024) return null;
    }
    const kind = sniffImage(buf);
    return kind === "jpg" || kind === "png" ? { data: buf, format: kind } : null;
  } catch {
    return null;
  }
}

const qty = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0$/, ""));

function Bullets({ items, color }: { items: string[]; color: string }) {
  return (
    <View>
      {items.map((x) => (
        <View key={x} style={s.bullet} wrap={false}>
          <Text style={{ color, width: 10 }}>•</Text>
          <Text style={{ flex: 1 }}>{x}</Text>
        </View>
      ))}
    </View>
  );
}

function QuotationPdf({ q, biz, photos, link }: { q: QuotationView; biz: QuotationBusiness; photos: (PdfImage | null)[]; link: string }) {
  const single = q.vehicles.length === 1;
  const money = (n: number) => formatINR(n, q.currency) ?? "";
  const contact = [biz.phone ? `Phone ${biz.phoneDisplay || formatPhone(biz.phone)}` : null, biz.whatsapp ? `WhatsApp ${formatPhone(biz.whatsapp)}` : null, biz.email].filter(Boolean).join("  ·  ");

  return (
    <Document title={`Quotation ${q.number}`} author={biz.brand} subject={`Quotation for ${q.customerName}`} creator={biz.brand} producer={biz.brand}>
      <Page size="A4" style={s.page}>
        <View style={s.footer} fixed>
          <Text>{biz.brand}  ·  {biz.website.replace(/^https?:\/\//, "")}  ·  {q.number}</Text>
          <Text render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`} />
        </View>
        <View style={s.head} fixed>
          <View style={{ maxWidth: "62%" }}>
            <Text style={s.brand}>{biz.brand}</Text>
            {biz.name !== biz.brand && <Text style={s.headSmall}>{biz.name}</Text>}
            {biz.address && <Text style={s.headSmall}>{biz.address}</Text>}
            {contact && <Text style={s.headSmall}>{contact}</Text>}
            {biz.gstin && <Text style={s.headSmall}>GSTIN {biz.gstin}</Text>}
          </View>
          <View>
            <Text style={s.qTitle}>QUOTATION</Text>
            <Text style={{ textAlign: "right", marginTop: 3, fontSize: 10 }}>{q.number}</Text>
            <Text style={[s.headSmall, { textAlign: "right" }]}>Date {formatDate(q.sentAt ?? q.createdAt)}</Text>
            <Text style={[s.headSmall, { textAlign: "right" }]}>Valid until {formatDate(q.validUntil)}</Text>
          </View>
        </View>

        <View style={{ height: 18 }} fixed />
        <View style={s.body}>
          <View style={s.row2}>
            <View style={{ width: "38%" }}>
              <Text style={s.h}>Prepared for</Text>
              <Text style={s.strong}>{q.customerName}</Text>
              <Text>{formatPhone(q.customerMobile)}</Text>
              {q.customerEmail && <Text>{q.customerEmail}</Text>}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.h}>Trip · {journeyLabel(q.journeyType)}</Text>
              <Text>
                <Text style={s.strong}>{q.pickupLocation}</Text>
                {q.dropLocation ? <Text> → <Text style={s.strong}>{q.dropLocation}</Text></Text> : null}
              </Text>
              <Text>
                {formatDate(q.pickupDate)}
                {q.pickupTime ? `, pickup ${formatTime12(q.pickupTime)}` : ""}
                {q.returnDate ? `  ·  return ${formatDate(q.returnDate)}` : ""}
              </Text>
              <Text>
                {q.passengers} passenger{q.passengers === 1 ? "" : "s"}
                {q.vehicleName ? `  ·  ${q.vehicleName}` : ""}
              </Text>
            </View>
          </View>

          {q.vehicles.length > 0 && (
            <View style={{ marginBottom: 16 }}>
              {!single && <Text style={s.h}>Your vehicles · {q.vehicles.reduce((n, v) => n + v.quantity, 0)} in total</Text>}
              {q.vehicles.map((v, i) => {
                const photo = photos[i] ?? null;
                if (!photo && v.features.length === 0 && single) return null;
                return (
                  <View key={v.id} style={{ flexDirection: "row", borderWidth: 0.75, borderColor: C.line, borderRadius: 6, marginBottom: 8, overflow: "hidden" }} wrap={false}>
                    {photo && (
                      <View style={{ width: single ? "42%" : "30%" }}>
                        {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt prop */}
                        <Image src={photo} style={{ width: "100%", height: single ? 130 : 88, objectFit: "cover" }} />
                      </View>
                    )}
                    <View style={{ flex: 1, padding: single ? 12 : 9 }}>
                      {single && <Text style={s.h}>{v.quantity > 1 ? "Your vehicles" : "Your vehicle"}</Text>}
                      <Text style={[s.strong, { fontSize: single ? 11.5 : 10.5, marginBottom: 4 }]}>
                        {v.quantity > 1 || !single ? <Text style={{ color: C.saffron700 }}>{v.quantity} × </Text> : null}
                        {v.name}
                      </Text>
                      {single ? (
                        v.features.map((f) => (
                          <View key={f} style={s.bullet}>
                            <Text style={{ color: C.green, width: 10 }}>•</Text>
                            <Text style={{ flex: 1 }}>{f}</Text>
                          </View>
                        ))
                      ) : (
                        <Text style={{ color: C.grey, fontSize: 9, lineHeight: 1.3 }}>{v.features.join("  ·  ")}</Text>
                      )}
                      {photo && v.imageRepresentative && single && <Text style={[s.small, { marginTop: 4 }]}>Representative photo. The exact vehicle is confirmed at booking.</Text>}
                    </View>
                  </View>
                );
              })}
              {!single && photos.some(Boolean) && q.vehicles.some((v) => v.imageRepresentative) && <Text style={s.small}>Photos show the vehicle type; the exact vehicles are confirmed at booking.</Text>}
            </View>
          )}

          {q.itinerary && (
            <View style={s.box}>
              <Text style={s.h}>Itinerary</Text>
              <Text style={s.para}>{q.itinerary}</Text>
            </View>
          )}

          <View style={s.th}>
            <Text style={[s.thText, s.cDesc]}>Description</Text>
            <Text style={[s.thText, s.cQty]}>Qty</Text>
            <Text style={[s.thText, s.cRate]}>Rate</Text>
            <Text style={[s.thText, s.cAmt]}>Amount</Text>
          </View>
          {q.items.map((i) => (
            <View key={i.id} style={s.tr} wrap={false}>
              <Text style={s.cDesc}>{i.description}</Text>
              <Text style={s.cQty}>{qty(i.quantity)}{i.unit ? ` ${i.unit}` : ""}</Text>
              <Text style={s.cRate}>{money(i.rate)}</Text>
              <Text style={s.cAmt}>{money(i.amount)}</Text>
            </View>
          ))}

          <View style={s.totals} wrap={false}>
            <View style={s.tRow}><Text style={{ color: C.grey }}>Subtotal</Text><Text>{money(q.subtotal)}</Text></View>
            {q.discount > 0 && <View style={s.tRow}><Text style={{ color: C.grey }}>Discount</Text><Text>− {money(q.discount)}</Text></View>}
            {q.taxAmount > 0 && <View style={s.tRow}><Text style={{ color: C.grey }}>{q.taxLabel || "Tax"} ({q.taxRate}%)</Text><Text>{money(q.taxAmount)}</Text></View>}
            <View style={s.totalBar}><Text style={s.strong}>Total</Text><Text style={{ fontSize: 11 }}>{money(q.total)}</Text></View>
            {q.advanceAmount ? (
              <>
                <View style={[s.tRow, { marginTop: 4 }]}><Text style={{ color: C.grey }}>Advance to reserve</Text><Text>{money(q.advanceAmount)}</Text></View>
                <View style={s.tRow}><Text style={{ color: C.grey }}>Balance</Text><Text>{money(Math.max(q.total - q.advanceAmount, 0))}</Text></View>
              </>
            ) : null}
          </View>

          {(q.inclusions.length > 0 || q.exclusions.length > 0) && (
            <View style={[s.row2, { marginTop: 18 }]} wrap={false}>
              {q.inclusions.length > 0 && (
                <View style={{ flex: 1 }}>
                  <Text style={[s.h, { color: C.green }]}>Included</Text>
                  <Bullets items={q.inclusions} color={C.green} />
                </View>
              )}
              {q.exclusions.length > 0 && (
                <View style={{ flex: 1 }}>
                  <Text style={[s.h, { color: C.rose }]}>Not included</Text>
                  <Bullets items={q.exclusions} color={C.rose} />
                </View>
              )}
            </View>
          )}

          {q.notes && (
            <View style={{ marginBottom: 14 }} wrap={false}>
              <Text style={s.h}>Note</Text>
              <Text style={s.para}>{q.notes}</Text>
            </View>
          )}
          {biz.paymentInstructions && (
            <View style={[s.box, { backgroundColor: "#fff", borderWidth: 0.75, borderColor: C.line }]} wrap={false}>
              <Text style={s.h}>Payment</Text>
              <Text style={s.para}>{biz.paymentInstructions}</Text>
            </View>
          )}
          {q.terms && (
            <View>
              {/* One Text per line so the list can split across pages; the heading stays with the first line. */}
              {q.terms.split(/\r?\n/).filter((l) => l.trim()).map((line, i) =>
                i === 0 ? (
                  <View key={i} wrap={false}>
                    <Text style={s.h}>Terms and conditions</Text>
                    <Text style={s.small}>{line}</Text>
                  </View>
                ) : (
                  <Text key={i} style={s.small}>{line}</Text>
                ),
              )}
            </View>
          )}

          <View style={[s.box, { marginTop: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }]} wrap={false}>
            <Text style={{ fontSize: 8.5 }}>View and accept this quotation online:</Text>
            <Link src={link} style={{ fontSize: 8.5, color: C.forest700 }}>{link.replace(/^https?:\/\//, "")}</Link>
          </View>
        </View>

      </Page>
    </Document>
  );
}

export async function renderQuotationPdf(q: QuotationView, biz: QuotationBusiness) {
  const [photos, { link }] = await Promise.all([Promise.all(q.vehicles.slice(0, 8).map((v) => loadPdfImage(v.imageUrl))), quotationLinks(q.token)]);
  return renderToBuffer(<QuotationPdf q={q} biz={biz} photos={photos} link={link} />);
}
