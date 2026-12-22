import type { CSSProperties } from "react";

type Pt = [number, number];
type Bezier = [Pt, Pt, Pt, Pt];

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function round(n: number) {
  return Math.round(n * 100) / 100;
}

function pointAt(b: Bezier, t: number): Pt {
  const u = 1 - t;
  const x = u * u * u * b[0][0] + 3 * u * u * t * b[1][0] + 3 * u * t * t * b[2][0] + t * t * t * b[3][0];
  const y = u * u * u * b[0][1] + 3 * u * u * t * b[1][1] + 3 * u * t * t * b[2][1] + t * t * t * b[3][1];
  return [x, y];
}

function angleAt(b: Bezier, t: number): number {
  const u = 1 - t;
  const dx =
    3 * u * u * (b[1][0] - b[0][0]) + 6 * u * t * (b[2][0] - b[1][0]) + 3 * t * t * (b[3][0] - b[2][0]);
  const dy =
    3 * u * u * (b[1][1] - b[0][1]) + 6 * u * t * (b[2][1] - b[1][1]) + 3 * t * t * (b[3][1] - b[2][1]);
  return Math.atan2(dy, dx);
}

function bezierPath(b: Bezier) {
  return `M${b[0][0]} ${b[0][1]}C${b[1][0]} ${b[1][1]} ${b[2][0]} ${b[2][1]} ${b[3][0]} ${b[3][1]}`;
}

export const PINE_GREENS = ["#2c5a3b", "#3d7a4c", "#1f4631", "#5a9a6a"];
export const PINE_FROST = ["#dfe6f5", "#c9cdea", "#eef1fb", "#b9bde0"];

type PineBranchProps = {
  path: Bezier;
  samples: number;
  length: number;
  scaleFrom: number;
  scaleTo: number;
  seed: number;
  palette?: string[];
  stem?: string | null;
  stemWidth?: number;
  frostChance?: number;
  needleWidth?: number;
};

export function PineBranch({
  path,
  samples,
  length,
  scaleFrom,
  scaleTo,
  seed,
  palette = PINE_GREENS,
  stem = "#5a3d2b",
  stemWidth = 3.5,
  frostChance = 0.28,
  needleWidth = 2.6,
}: PineBranchProps) {
  const rand = rng(seed);
  const buckets: string[] = palette.map(() => "");
  let frost = "";

  for (let i = 0; i < samples; i++) {
    const t = i / (samples - 1);
    const [x, y] = pointAt(path, t);
    const base = angleAt(path, t);
    const scale = scaleFrom + (scaleTo - scaleFrom) * t;
    for (const side of [-1, 1]) {
      const count = 2 + Math.floor(rand() * 2);
      for (let k = 0; k < count; k++) {
        const ang = base + side * (0.45 + rand() * 0.75);
        const len = length * scale * (0.55 + rand() * 0.6);
        const ex = x + Math.cos(ang) * len;
        const ey = y + Math.sin(ang) * len;
        const bi = Math.floor(rand() * palette.length);
        buckets[bi] += `M${round(x)} ${round(y)}L${round(ex)} ${round(ey)}`;
        if (rand() < frostChance) {
          frost += `M${round(ex)} ${round(ey)}h0.01`;
        }
      }
    }
  }

  return (
    <g strokeLinecap="round" fill="none">
      {stem && <path d={bezierPath(path)} stroke={stem} strokeWidth={stemWidth} />}
      {buckets.map((d, i) => (
        <path key={i} d={d} stroke={palette[i]} strokeWidth={needleWidth} />
      ))}
      <path d={frost} stroke="#ffffff" strokeWidth={needleWidth + 0.9} opacity={0.85} />
    </g>
  );
}

export function LightString({
  path,
  count,
  seed = 7,
  wire = "#b9954a",
}: {
  path: Bezier;
  count: number;
  seed?: number;
  wire?: string;
}) {
  const lights = Array.from({ length: count }, (_, i) => {
    const t = (i + 0.5) / count;
    const [x, y] = pointAt(path, t);
    return { x: round(x), y: round(y), delay: round(((i * 7 + seed) % 10) * 0.35) };
  });

  return (
    <g>
      <path d={bezierPath(path)} stroke={wire} strokeWidth={1} fill="none" opacity={0.75} />
      {lights.map((l, i) => (
        <g key={i} className="xmas-light" style={{ animationDelay: `${l.delay}s` }}>
          <circle cx={l.x} cy={l.y} r={5.5} fill="#ffd66b" opacity={0.22} />
          <circle cx={l.x} cy={l.y} r={2} fill="#ffe7a0" />
        </g>
      ))}
    </g>
  );
}

export type OrnamentTone = "purple" | "gold" | "silver";

const TONES: Record<OrnamentTone, { base: string; dark: string; cap: string }> = {
  purple: { base: "#6b21a8", dark: "#3f1166", cap: "#d4af6a" },
  gold: { base: "#d4af6a", dark: "#a8832f", cap: "#8a6a24" },
  silver: { base: "#c7ccd6", dark: "#8d93a3", cap: "#8d93a3" },
};

export function Ornament({
  x,
  y,
  drop,
  r,
  tone,
  delay = 0,
}: {
  x: number;
  y: number;
  drop: number;
  r: number;
  tone: OrnamentTone;
  delay?: number;
}) {
  const c = TONES[tone];
  const cy = y + drop + r;
  return (
    <g className="xmas-swing" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${delay}s` }}>
      <line x1={x} y1={y} x2={x} y2={y + drop} stroke="#a9a3b8" strokeWidth={0.9} />
      <rect x={x - r * 0.28} y={y + drop - 2} width={r * 0.56} height={4} rx={1} fill={c.cap} />
      <circle cx={x} cy={cy} r={r} fill={c.base} />
      <path
        d={`M${x - r * 0.9} ${cy + r * 0.25}A${r} ${r} 0 0 0 ${x + r * 0.6} ${cy + r * 0.8}A${r} ${r} 0 0 1 ${x - r * 0.9} ${cy + r * 0.25}Z`}
        fill={c.dark}
        opacity={0.55}
      />
      <ellipse cx={x - r * 0.35} cy={cy - r * 0.38} rx={r * 0.3} ry={r * 0.18} fill="#ffffff" opacity={0.6} transform={`rotate(-30 ${x - r * 0.35} ${cy - r * 0.38})`} />
      <path
        d={`M${x - r * 0.97} ${cy}Q${x} ${cy + r * 0.28} ${x + r * 0.97} ${cy}`}
        stroke="#ffffff"
        strokeOpacity={0.35}
        strokeWidth={1}
        fill="none"
      />
    </g>
  );
}

export function SnowflakeOrnament({
  x,
  y,
  drop,
  size,
  color,
  delay = 0,
}: {
  x: number;
  y: number;
  drop: number;
  size: number;
  color: string;
  delay?: number;
}) {
  const cy = y + drop + size;
  return (
    <g className="xmas-swing" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${delay}s` }}>
      <line x1={x} y1={y} x2={x} y2={y + drop} stroke="#a9a3b8" strokeWidth={0.9} />
      <Snowflake cx={x} cy={cy} size={size} color={color} />
    </g>
  );
}

export function Snowflake({
  cx,
  cy,
  size,
  color,
}: {
  cx: number;
  cy: number;
  size: number;
  color: string;
}) {
  const arms = [0, 60, 120];
  const tick = size * 0.32;
  return (
    <g stroke={color} strokeWidth={1.3} strokeLinecap="round" fill="none">
      {arms.map((a) => (
        <g key={a} transform={`rotate(${a} ${cx} ${cy})`}>
          <line x1={cx} y1={cy - size} x2={cx} y2={cy + size} />
          <path d={`M${cx - tick} ${cy - size + tick}L${cx} ${cy - size + tick * 0.1}L${cx + tick} ${cy - size + tick}`} />
          <path d={`M${cx - tick} ${cy + size - tick}L${cx} ${cy + size - tick * 0.1}L${cx + tick} ${cy + size - tick}`} />
        </g>
      ))}
    </g>
  );
}

export function SnowflakeIcon({ className, color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="-12 -12 24 24" className={className} aria-hidden="true" focusable="false">
      <Snowflake cx={0} cy={0} size={10} color={color} />
    </svg>
  );
}

export function Sparkle({
  className,
  style,
  color = "#e0b84f",
}: {
  className?: string;
  style?: CSSProperties;
  color?: string;
}) {
  return (
    <svg viewBox="-10 -10 20 20" className={`xmas-sparkle ${className ?? ""}`} style={style} aria-hidden="true" focusable="false">
      <path d="M0-9Q0 0 9 0Q0 0 0 9Q0 0-9 0Q0 0 0-9Z" fill={color} />
    </svg>
  );
}

export function SantaHat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" className={className} aria-hidden="true" focusable="false">
      <path
        d="M6 30C8 14 20 4 34 7C37 8 39 11 38 15C36 22 40 27 44 31Z"
        fill="#d62d3e"
      />
      <path d="M12 28C14 17 21 10 30 9C22 14 18 21 17 29Z" fill="#a91d2d" opacity={0.55} />
      <path d="M26 8C31 7 35 9 36 12C33 10 30 9 26 8Z" fill="#ff6b78" opacity={0.7} />
      <rect x="2" y="27" width="46" height="10" rx="5" fill="#ffffff" />
      <path d="M6 33Q14 36 24 34T44 33" stroke="#e6e1ef" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <circle cx="37" cy="7" r="5" fill="#ffffff" />
      <circle cx="35.5" cy="5.5" r="1.6" fill="#ece7f5" />
    </svg>
  );
}

export function Holly({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" className={className} aria-hidden="true" focusable="false">
      <path d="M20 22C14 14 6 14 2 18C8 24 16 26 20 22Z" fill="#2f6a41" />
      <path d="M20 22C26 14 34 14 38 18C32 24 24 26 20 22Z" fill="#3d8554" />
      <path d="M20 20C18 12 22 4 28 2C30 8 26 16 20 20Z" fill="#2f6a41" />
      <path d="M8 18Q14 19 19 22" stroke="#9fd0ac" strokeWidth={0.8} fill="none" />
      <path d="M32 18Q26 19 21 22" stroke="#9fd0ac" strokeWidth={0.8} fill="none" />
      <circle cx="18" cy="23" r="3.4" fill="#c7243a" />
      <circle cx="23.5" cy="24" r="3.2" fill="#d63348" />
      <circle cx="21" cy="19.5" r="3" fill="#b01f33" />
      <circle cx="17" cy="21.8" r="0.9" fill="#ffffff" opacity={0.7} />
    </svg>
  );
}

export function GiftIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect x="4" y="13" width="24" height="16" rx="2" fill="#c7243a" />
      <rect x="3" y="9" width="26" height="6" rx="2" fill="#dc3a4e" />
      <rect x="14" y="9" width="4" height="20" fill="#f1d38a" />
      <path d="M16 9C12 9 9 7 9 5C9 2.5 12 2.5 14 5L16 9Z" fill="#f1d38a" />
      <path d="M16 9C20 9 23 7 23 5C23 2.5 20 2.5 18 5L16 9Z" fill="#e2bd66" />
    </svg>
  );
}

export function TreeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 28" className={className} aria-hidden="true" focusable="false">
      <path d="M12 2L18 10H15L20 17H16L22 24H2L8 17H4L9 10H6L12 2Z" fill="#3d8554" />
      <path d="M12 2L15 6L12 9L9 6Z" fill="#5fae78" opacity={0.7} />
      <rect x="10.5" y="24" width="3" height="3" fill="#6b4a32" />
      <circle cx="12" cy="1.8" r="1.6" fill="#f1c84f" />
      <circle cx="10" cy="14" r="1" fill="#f1c84f" />
      <circle cx="14.5" cy="19" r="1" fill="#dc3a4e" />
      <circle cx="8" cy="21" r="0.9" fill="#d4af6a" />
    </svg>
  );
}

export function GoldSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" className={className} aria-hidden="true" focusable="false">
      <path d="M4 28C12 24 18 16 22 6" stroke="#d4af6a" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <circle cx="22" cy="6" r="2.2" fill="#e8c978" />
      <circle cx="14" cy="18" r="2" fill="#6b21a8" />
      <circle cx="18" cy="21" r="1.8" fill="#8b3dc9" />
      <path d="M8 24C6 20 8 16 12 15" stroke="#3d7a4c" strokeWidth={2} fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Garland({
  side,
  variant,
  className,
}: {
  side: "left" | "right";
  variant: "hero" | "page";
  className?: string;
}) {
  const bough: Bezier = [[-10, 78], [90, 70], [210, 30], [350, 4]];
  const droop: Bezier = [[-8, 74], [14, 92], [30, 106], [38, 124]];
  const wire: Bezier = [[352, 8], [290, 74], [160, 66], [-6, 98]];
  const mirror = side === "right";
  const m = (x: number) => (mirror ? 380 - x : x);
  const hero = variant === "hero";
  const seedBase = mirror ? 211 : 101;

  return (
    <svg viewBox="0 0 380 190" className={`overflow-visible ${className ?? ""}`} aria-hidden="true" focusable="false">
      <g transform={mirror ? "translate(380 0) scale(-1 1)" : undefined}>
        <PineBranch path={droop} samples={9} length={24} scaleFrom={1} scaleTo={0.7} seed={seedBase + 3} />
        <PineBranch path={bough} samples={44} length={32} scaleFrom={1.25} scaleTo={0.55} seed={seedBase} />
        <LightString path={wire} count={hero ? 15 : 12} seed={mirror ? 4 : 1} />
      </g>
      {hero ? (
        mirror ? (
          <>
            <Ornament x={m(165)} y={44} drop={8} r={11} tone="purple" delay={0.4} />
            <SnowflakeOrnament x={m(84)} y={60} drop={30} size={13} color="#c9a24a" delay={1.1} />
            <Ornament x={m(40)} y={70} drop={36} r={14} tone="silver" delay={0.8} />
          </>
        ) : (
          <>
            <Ornament x={165} y={44} drop={8} r={11} tone="gold" delay={0.4} />
            <SnowflakeOrnament x={84} y={60} drop={30} size={13} color="#b9bfd0" delay={1.1} />
            <Ornament x={40} y={70} drop={36} r={14} tone="purple" delay={0.8} />
          </>
        )
      ) : (
        <>
          <Ornament x={m(150)} y={46} drop={6} r={9} tone={mirror ? "purple" : "gold"} delay={0.4} />
          <Ornament x={m(46)} y={70} drop={22} r={11} tone={mirror ? "gold" : "purple"} delay={0.9} />
        </>
      )}
    </svg>
  );
}

export function StripSprig({ className }: { className?: string }) {
  const branch: Bezier = [[-6, 18], [40, 16], [90, 10], [150, 14]];
  const sub: Bezier = [[20, 18], [44, 26], [70, 28], [96, 26]];
  return (
    <svg viewBox="0 0 160 32" className={`overflow-hidden ${className ?? ""}`} aria-hidden="true" focusable="false">
      <PineBranch
        path={sub}
        samples={10}
        length={13}
        scaleFrom={1}
        scaleTo={0.7}
        seed={31}
        palette={PINE_FROST}
        stem="#9a96bd"
        stemWidth={1.6}
        frostChance={0.15}
        needleWidth={1.8}
      />
      <PineBranch
        path={branch}
        samples={20}
        length={16}
        scaleFrom={1.1}
        scaleTo={0.65}
        seed={17}
        palette={PINE_FROST}
        stem="#9a96bd"
        stemWidth={1.8}
        frostChance={0.2}
        needleWidth={1.9}
      />
      <g opacity={0.85}>
        <Snowflake cx={118} cy={10} size={4.5} color="#ffffff" />
        <Snowflake cx={64} cy={5} size={3} color="#ffffff" />
      </g>
    </svg>
  );
}

export function FooterSwag({ className }: { className?: string }) {
  const width = 1600;
  const step = 160;
  const sag = 16;
  const baseY = 3;
  const segments = Math.ceil(width / step);
  let rope = `M0 ${baseY}`;
  const lights: { x: number; y: number; gold: boolean; delay: number }[] = [];

  for (let i = 0; i < segments; i++) {
    const x0 = i * step;
    const cx = x0 + step / 2;
    const x1 = x0 + step;
    rope += `Q${cx} ${baseY + sag * 2} ${x1} ${baseY}`;
    for (const t of [0.2, 0.4, 0.6, 0.8]) {
      const u = 1 - t;
      const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
      const y = u * u * baseY + 2 * u * t * (baseY + sag * 2) + t * t * baseY;
      const idx = lights.length;
      lights.push({ x: round(x), y: round(y), gold: idx % 3 !== 1, delay: round((idx % 9) * 0.4) });
    }
  }

  return (
    <svg
      viewBox={`0 0 ${width} 40`}
      preserveAspectRatio="xMidYMin slice"
      className={className}
      aria-hidden="true" focusable="false"
    >
      <path d={rope} fill="none" stroke="#2f6a41" strokeWidth={3.4} strokeLinecap="round" />
      <path d={rope} fill="none" stroke="#6fb184" strokeWidth={1} strokeDasharray="2 9" strokeLinecap="round" opacity={0.8} />
      {lights.map((l, i) => (
        <g key={i} className="xmas-light" style={{ animationDelay: `${l.delay}s` }}>
          <circle cx={l.x} cy={l.y + 4} r={5} fill={l.gold ? "#ffd66b" : "#c4a1ee"} opacity={0.22} />
          <circle cx={l.x} cy={l.y + 4} r={2} fill={l.gold ? "#ffe7a0" : "#e5d3fa"} />
        </g>
      ))}
    </svg>
  );
}
