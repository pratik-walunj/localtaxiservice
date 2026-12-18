import { ImageResponse } from "next/og";

export const alt = "Local Taxi Service — taxis, Tempo Travellers and buses across India and Nepal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#123B35", padding: 72, color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: "#18473F", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="56" height="56" viewBox="0 0 40 40"><path d="M12 31c0-7 4-9.5 8-11.5s8-4.5 8-11.5" fill="none" stroke="#E8833A" strokeWidth="4.2" strokeLinecap="round" /><circle cx="28" cy="8" r="2.4" fill="#fff" /></svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 36, fontWeight: 700 }}>Local Taxi Service</span>
            <span style={{ fontSize: 18, letterSpacing: 6, color: "#E8833A" }}>INDIA · NEPAL</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>Your Journey,</span>
          <span style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, color: "#E8833A" }}>Our Responsibility.</span>
          <span style={{ fontSize: 28, marginTop: 24, color: "rgba(255,255,255,0.75)" }}>Local · Outstation · Nepal · Tempo Traveller · Force Urbania · Buses</span>
        </div>
      </div>
    ),
    size,
  );
}
