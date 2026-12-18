import { useId } from "react";
import { cn } from "@/lib/utils";

type Body = "HATCHBACK" | "SEDAN" | "SUV" | "MUV" | "VAN" | "MINIBUS" | "BUS";
type Tone = "navy" | "onyx" | "white";

type Shape = {
  body: string;
  windows: string[];
  wheels: [number, number];
  r: number;
  belt: [number, number, number]; // x1, x2, y
  light: [number, number]; // x, y of headlight
  extras?: string[];
};

const windowRow = (from: number, to: number, step: number, w: number, y: number, h: number) => {
  const out: string[] = [];
  for (let x = from; x + w <= to; x += step) out.push(`M${x + 4} ${y} H${x + w - 4} Q${x + w} ${y} ${x + w} ${y + 4} V${y + h - 4} Q${x + w} ${y + h} ${x + w - 4} ${y + h} H${x + 4} Q${x} ${y + h} ${x} ${y + h - 4} V${y + 4} Q${x} ${y} ${x + 4} ${y} Z`);
  return out;
};

const SHAPES: Record<Body, Shape> = {
  HATCHBACK: {
    body: "M30 108 L30 82 C30 70 38 56 52 50 C60 47 70 46 84 46 L170 46 C188 47 202 58 216 74 L256 82 C268 84 274 92 274 100 L274 108 C274 112 271 114 267 114 L36 114 C32 114 30 112 30 108 Z",
    windows: ["M48 76 C50 64 58 54 72 52 L112 52 L112 76 Z", "M118 52 L168 52 C182 54 194 62 204 76 L118 76 Z"],
    wheels: [76, 228],
    r: 18,
    belt: [40, 266, 88],
    light: [262, 90],
  },
  SEDAN: {
    body: "M22 104 C22 92 28 86 40 84 L92 78 C108 60 126 50 150 49 L196 49 C214 50 230 62 246 78 L284 84 C296 86 300 94 300 102 L300 108 C300 112 297 114 293 114 L28 114 C24 114 22 111 22 108 Z",
    windows: ["M104 78 C116 64 130 56 150 55 L170 55 L170 78 Z", "M176 55 L196 55 C210 56 222 64 234 78 L176 78 Z"],
    wheels: [78, 250],
    r: 18,
    belt: [34, 292, 92],
    light: [288, 92],
  },
  SUV: {
    body: "M20 108 L20 64 C20 52 26 42 40 40 L210 38 C226 38 236 46 244 58 L256 76 L290 82 C300 84 304 92 304 100 L304 108 C304 112 301 114 297 114 L26 114 C22 114 20 112 20 108 Z",
    windows: [
      "M34 70 L34 52 C34 48 37 46 42 46 L96 46 L96 70 Z",
      "M102 46 L158 46 L158 70 L102 70 Z",
      "M164 46 L206 46 C220 46 228 52 234 60 L242 70 L164 70 Z",
    ],
    wheels: [78, 254],
    r: 20,
    belt: [26, 296, 82],
    light: [292, 90],
    extras: ["M52 34 H198"],
  },
  MUV: {
    body: "M18 108 L18 66 C18 54 24 44 38 42 L196 40 C214 40 226 48 238 62 L258 80 L292 86 C302 88 306 95 306 102 L306 108 C306 112 303 114 299 114 L24 114 C20 114 18 112 18 108 Z",
    windows: [
      "M32 70 L32 54 C32 50 35 48 40 48 L92 48 L92 70 Z",
      "M98 48 L150 48 L150 70 L98 70 Z",
      "M156 48 L196 48 C210 48 220 54 228 64 L234 70 L156 70 Z",
    ],
    wheels: [76, 252],
    r: 19,
    belt: [24, 298, 84],
    light: [294, 92],
  },
  VAN: {
    body: "M14 108 L14 34 C14 26 20 22 28 22 L250 22 C262 22 270 28 276 38 L290 70 L298 76 C304 80 306 88 306 96 L306 108 C306 112 303 114 299 114 L20 114 C16 114 14 112 14 108 Z",
    windows: [...windowRow(24, 236, 42, 36, 32, 28), "M244 32 L254 32 C260 32 264 36 268 42 L280 64 L244 64 Z"],
    wheels: [64, 254],
    r: 18,
    belt: [18, 300, 78],
    light: [294, 86],
    extras: ["M238 30 V108"],
  },
  MINIBUS: {
    body: "M10 108 L10 30 C10 22 16 18 24 18 L282 18 C292 18 298 24 300 34 L306 78 L306 108 C306 112 303 114 299 114 L16 114 C12 114 10 112 10 108 Z",
    windows: [...windowRow(20, 262, 40, 34, 28, 32), "M268 28 L286 28 C290 28 292 32 293 36 L298 68 L268 68 Z"],
    wheels: [62, 252],
    r: 19,
    belt: [14, 304, 80],
    light: [298, 92],
  },
  BUS: {
    body: "M6 110 L6 24 C6 16 12 12 20 12 L298 12 C308 12 314 18 314 28 L314 110 C314 113 312 115 309 115 L10 115 C7 115 6 113 6 110 Z",
    windows: [...windowRow(16, 272, 42, 38, 22, 36), "M278 22 L300 22 C304 22 306 26 306 30 L306 70 L278 70 Z"],
    wheels: [64, 252],
    r: 19,
    belt: [10, 312, 74],
    light: [304, 96],
    extras: ["M110 84 V106", "M170 84 V106"],
  },
};

const TONES: Record<Tone, { top: string; bottom: string; glassA: string; glassB: string; belt: string; line: string }> = {
  navy: { top: "#0E5E52", bottom: "#123B35", glassA: "#3F8F80", glassB: "#164A42", belt: "#E8833A", line: "#0B2622" },
  onyx: { top: "#1C2B28", bottom: "#070F0D", glassA: "#2C4A44", glassB: "#0F2420", belt: "#E8833A", line: "#000000" },
  white: { top: "#FFFFFF", bottom: "#E9E2D7", glassA: "#3F8F80", glassB: "#123B35", belt: "#E8833A", line: "#A9A08F" },
};

export function toneFor(group: string): Tone {
  if (group === "PREMIUM") return "onyx";
  if (group === "VAN" || group === "BUS") return "white";
  return "navy";
}

export function VehicleIllustration({
  bodyStyle,
  tone = "navy",
  className,
  title,
}: {
  bodyStyle: string;
  tone?: Tone;
  className?: string;
  title?: string;
}) {
  const id = useId().replace(/:/g, "");
  const s = SHAPES[(bodyStyle as Body) in SHAPES ? (bodyStyle as Body) : "SEDAN"];
  const t = TONES[tone];
  const groundY = 114 + s.r - 2;

  return (
    <svg viewBox="0 0 320 150" className={cn("h-auto w-full", className)} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.top} />
          <stop offset="1" stopColor={t.bottom} />
        </linearGradient>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={t.glassA} />
          <stop offset="1" stopColor={t.glassB} />
        </linearGradient>
        <radialGradient id={`s${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#0B2622" stopOpacity="0.28" />
          <stop offset="1" stopColor="#0B2622" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="160" cy={groundY + 2} rx="150" ry="9" fill={`url(#s${id})`} />
      <path d={s.body} fill={`url(#b${id})`} stroke={t.line} strokeOpacity="0.35" strokeWidth="1" />
      {s.windows.map((w, i) => (
        <path key={i} d={w} fill={`url(#g${id})`} />
      ))}
      {/* glass highlight */}
      <path d={s.windows[s.windows.length - 1]} fill="#FFFFFF" opacity="0.08" />
      {s.extras?.map((d, i) => (
        <path key={i} d={d} stroke={tone === "white" ? "#C8BFAF" : "#2C7A6C"} strokeWidth="3" strokeLinecap="round" fill="none" />
      ))}
      <line x1={s.belt[0]} x2={s.belt[1]} y1={s.belt[2]} y2={s.belt[2]} stroke={t.belt} strokeWidth="2.2" strokeLinecap="round" />
      <rect x={s.light[0]} y={s.light[1]} width="10" height="5" rx="2.5" fill="#E8833A" />
      {s.wheels.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={114} r={s.r + 4} fill={tone === "white" ? "#D6CDBE" : "#0B2622"} />
          <circle cx={cx} cy={114} r={s.r} fill="#0B2622" />
          <circle cx={cx} cy={114} r={s.r * 0.55} fill="#D6CDBE" />
          <circle cx={cx} cy={114} r={s.r * 0.22} fill="#123B35" />
          <circle cx={cx} cy={114} r={s.r * 0.55} fill="none" stroke="#E8833A" strokeOpacity="0.6" strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  );
}
