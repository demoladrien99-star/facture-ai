import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { C } from "./theme";
import { clamp, kick } from "./ease";

// --- procedural lightning -----------------------------------------------------
type Pt = [number, number];
const displace = (a: Pt, b: Pt, depth: number, seed: string, rough: number): Pt[] => {
  if (depth === 0) return [a, b];
  const mx = (a[0] + b[0]) / 2 + (random(`${seed}x`) - 0.5) * rough;
  const my = (a[1] + b[1]) / 2 + (random(`${seed}y`) - 0.5) * rough * 0.3;
  const m: Pt = [mx, my];
  const l = displace(a, m, depth - 1, `${seed}l`, rough / 2);
  const r = displace(m, b, depth - 1, `${seed}r`, rough / 2);
  return [...l.slice(0, -1), ...r];
};
const toPath = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");

export const Bolt: React.FC<{ from: Pt; to: Pt; seed: string; start: number; life?: number }> = ({ from, to, seed, start, life = 9 }) => {
  const f = useCurrentFrame();
  const t = f - start;
  if (t < 0 || t > life) return null;
  const main = displace(from, to, 6, seed, 420);
  const branches = [0.25, 0.45, 0.62].map((k, i) => {
    const p = main[Math.floor(k * (main.length - 1))];
    const end: Pt = [p[0] + (random(`${seed}b${i}`) - 0.5) * 520, p[1] + 180 + random(`${seed}c${i}`) * 260];
    return displace(p, end, 4, `${seed}br${i}`, 160);
  });
  // strobe: on, off, on, then fade
  const flicker = [1, 1, 0.2, 1, 0.9, 0.5, 0.7, 0.35, 0.2, 0.1][Math.min(9, t)];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: flicker, filter: "drop-shadow(0 0 18px #fff) drop-shadow(0 0 40px #bbb)" }}>
      <path d={toPath(main)} stroke={C.white} strokeWidth={7} fill="none" strokeLinejoin="round" />
      {branches.map((b, i) => (
        <path key={i} d={toPath(b)} stroke={C.white} strokeWidth={3} fill="none" opacity={0.85} />
      ))}
    </svg>
  );
};

export const Flash: React.FC<{ at: number; strength?: number }> = ({ at, strength = 1 }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 1, at + 2, at + 3, at + 10], [0, 1, 0.15, 0.7, 0], clamp) * strength;
  return o > 0 ? <AbsoluteFill style={{ background: C.white, opacity: o }} /> : null;
};

/** Screen shake from a list of hit frames (deterministic). */
export const useShake = (hits: number[], amp = 26) => {
  const f = useCurrentFrame();
  let x = 0;
  let y = 0;
  for (const h of hits) {
    const k = kick(f, h, 0.22) * amp;
    x += Math.sin((f - h) * 2.1) * k;
    y += Math.cos((f - h) * 2.7) * k * 0.7;
  }
  return `${x.toFixed(1)}px ${y.toFixed(1)}px`;
};

// --- the user's artwork ---------------------------------------------------------
export const Character: React.FC<{ style?: React.CSSProperties; glow?: number }> = ({ style, glow = 0 }) => (
  <Img
    src={staticFile("footprint/character.png")}
    style={{ position: "absolute", filter: glow > 0 ? `drop-shadow(0 0 ${12 * glow}px rgba(255,255,255,${0.9 * glow}))` : undefined, ...style }}
  />
);

export const LightningArt: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <Img src={staticFile("footprint/lightning.png")} style={{ position: "absolute", ...style }} />
);

export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ mixBlendMode: "screen", opacity: 0.09, pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id="g">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 61} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};
