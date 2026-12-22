import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, at } from "./theme";
import { clamp, expoOut, kick, ramp, springy } from "./ease";
import { Character } from "./fx";

export const START = 680;
const rel = (w: string) => at(w) - START;

const italic = (size: number, weight: number, color: string): React.CSSProperties => ({
  fontFamily: FONT, fontStyle: "italic", fontWeight: weight, fontSize: size, color, whiteSpace: "nowrap",
});

// Aggressive buyers keep hitting, the price stays pinned under a wall of passive sellers.
export const Absorption: React.FC = () => {
  const f = useCurrentFrame();
  const hit1 = rel("frappent");
  const hit2 = rel("fort");
  const flat = rel("prix");
  const abs = rel("Absorption");
  const CEIL = 820; // y of the price ceiling
  // price path: climbs, then flat-lines at the ceiling
  const pts: string[] = [];
  const N = 60;
  const progress = interpolate(f, [0, abs], [0.15, 1], clamp);
  for (let i = 0; i <= N * progress; i++) {
    const x = 90 + (i / N) * 820;
    const climb = Math.min(1, i / 24);
    const wob = Math.sin(i * 1.7) * 14 * (1 - climb * 0.85);
    const y = CEIL + (1 - climb) * 360 + wob + (i > 24 ? Math.sin(i * 2.3) * 4 : 0);
    pts.push(`${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const head = pts.length ? pts[pts.length - 1].slice(1).split(" ").map(Number) : [90, CEIL];
  const vol = Math.round(interpolate(f, [hit1, abs], [180, 1480], clamp));
  const absOn = f >= abs;
  return (
    <AbsoluteFill style={{ background: C.black, overflow: "hidden" }}>
      {/* the character looms behind, eyes on the tape */}
      <Character
        style={{
          left: -180,
          top: 120,
          width: 1440,
          opacity: interpolate(f, [0, 20], [0, 0.22], clamp) + kick(f, abs, 0.08) * 0.6,
          scale: String(interpolate(f, [0, 200], [1.05, 1.18], clamp)),
        }}
        glow={kick(f, abs, 0.1)}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,.75) 70%)" }} />

      {/* wall of passive sellers */}
      <div style={{ position: "absolute", left: 90, right: 150, top: CEIL - 70, height: 54, display: "flex", gap: 6, opacity: ramp(f, 4, 14) }}>
        {new Array(14).fill(0).map((_, i) => (
          <div key={i} style={{ flex: 1, background: C.grey, opacity: 0.45 + 0.4 * Math.abs(Math.sin(i * 1.3 + f * 0.25)), translate: `0 ${kick(f, hit1, 0.3) * 8 + kick(f, hit2, 0.3) * 10}px` }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 90, top: CEIL - 130, ...italic(34, 500, C.grey), opacity: ramp(f, 8, 14) }}>ORDRES PASSIFS EN FACE</div>
      <div style={{ position: "absolute", left: 90, right: 150, top: CEIL - 8, height: 3, background: C.white, opacity: 0.8 }} />

      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={pts.join(" ")} stroke={C.white} strokeWidth={6} fill="none" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 10px rgba(255,255,255,.6))" }} />
        <circle cx={head[0]} cy={head[1]} r={14 + kick(f, hit1, 0.25) * 18 + kick(f, hit2, 0.25) * 18} fill={C.white} />
      </svg>

      {/* market buy hits */}
      {[hit1, hit2, hit2 + 12, hit2 + 22].map((h, i) => {
        const p = ramp(f, h, 12);
        return f >= h && p < 1 ? (
          <div key={i} style={{ position: "absolute", left: head[0] - 40 + i * 6, top: CEIL + 260 - p * 240, ...italic(54, 600, C.white), opacity: 1 - p }}>
            ↑
          </div>
        ) : null;
      })}

      <div style={{ position: "absolute", left: 90, top: 380, ...italic(40, 300, C.grey), opacity: ramp(f, hit1 - 6, 10) }}>VOLUME ACHETEUR</div>
      <div style={{ position: "absolute", left: 90, top: 430, ...italic(140, 600, C.white), fontVariantNumeric: "tabular-nums", scale: String(1 + kick(f, hit1, 0.2) * 0.12 + kick(f, hit2, 0.2) * 0.12), transformOrigin: "0 50%", opacity: ramp(f, hit1 - 6, 10) }}>
        {vol.toLocaleString("fr-FR")}
      </div>
      <div style={{ position: "absolute", left: 90, top: CEIL + 400, ...italic(46, 500, C.white), opacity: ramp(f, flat, 10) * (absOn ? 0 : 1) }}>
        PRIX : <span style={{ fontWeight: 600 }}>5 412,75</span> <span style={{ color: C.grey }}>— BLOQUÉ</span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: CEIL + 330,
          textAlign: "center",
          ...italic(118, 600, C.white),
          opacity: absOn ? 1 : 0,
          scale: String(absOn ? 0.7 + 0.3 * springy(f, abs, 0.5, 0.4) : 0),
          letterSpacing: interpolate(f, [abs, abs + 40], [-4, 3], { ...clamp, easing: expoOut }),
          textShadow: "0 0 40px rgba(255,255,255,.5)",
        }}
      >
        ABSORPTION
      </div>
    </AbsoluteFill>
  );
};
