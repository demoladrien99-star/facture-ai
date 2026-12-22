import { noise3D } from "@remotion/noise";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BLACK, C, MONO } from "../theme";
import { clamp, expoOut, inOut, ramp } from "../ease";

const COLS = 22;
const ROWS = 14;
const SIZE = 74;

// Odometer-style counter: each digit column rolls to its target.
const Counter: React.FC<{ to: number; start: number; f: number; suffix: string; label: string; color: string }> = ({ to, start, f, suffix, label, color }) => {
  const p = ramp(f, start, 40, expoOut);
  const digits = String(to).split("");
  return (
    <div style={{ opacity: ramp(f, start, 8), translate: `0 ${(1 - ramp(f, start, 20)) * 40}px` }}>
      <div style={{ display: "flex", fontFamily: BLACK, fontWeight: 900, fontSize: 150, lineHeight: "150px", color, letterSpacing: -6 }}>
        {digits.map((d, i) => {
          const target = Number(d) + 10 * (digits.length - i);
          const v = target * p;
          return (
            <div key={i} style={{ height: 150, overflow: "hidden" }}>
              <div style={{ translate: `0 ${-(v % 10) * 150}px` }}>
                {"01234567890".split("").map((n, k) => (
                  <div key={k} style={{ height: 150 }}>{n}</div>
                ))}
              </div>
            </div>
          );
        })}
        <span style={{ fontSize: 70, marginLeft: 10, alignSelf: "flex-end", lineHeight: "110px" }}>{suffix}</span>
      </div>
      <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: 4, color: C.paper, opacity: 0.75, marginTop: 6 }}>{label}</div>
    </div>
  );
};

export const Grid: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [0, 150], [62, 52], { ...clamp, easing: inOut });
  const yaw = interpolate(f, [0, 150], [-28, -12], { ...clamp, easing: inOut });
  const rise = ramp(f, 0, 40);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 70% 40%, #1a1030, ${C.ink} 70%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ perspective: 1600, perspectiveOrigin: "60% 30%" }}>
        <div
          style={{
            position: "absolute",
            left: 1260 - (COLS * SIZE) / 2,
            top: 600 - (ROWS * SIZE) / 2,
            width: COLS * SIZE,
            height: ROWS * SIZE,
            transformStyle: "preserve-3d",
            rotate: `x ${tilt}deg`,
            transform: `rotateZ(${yaw}deg)`,
          }}
        >
          {new Array(COLS * ROWS).fill(0).map((_, k) => {
            const x = k % COLS;
            const y = Math.floor(k / COLS);
            const n = noise3D("grid", x * 0.12, y * 0.12, f * 0.018);
            const wave = Math.sin(x * 0.45 + y * 0.3 - f * 0.12) * 0.5 + 0.5;
            const h = Math.max(0, (n * 0.6 + wave * 0.7) * 160 * rise);
            const hot = h > 120;
            const col = hot ? C.lime : h > 70 ? C.violet : "#2b2340";
            return (
              <div
                key={k}
                style={{
                  position: "absolute",
                  left: x * SIZE + 4,
                  top: y * SIZE + 4,
                  width: SIZE - 8,
                  height: SIZE - 8,
                  background: col,
                  transform: `translateZ(${h}px)`,
                  boxShadow: hot ? `0 0 30px ${C.lime}` : undefined,
                  opacity: ramp(f, (x + y) * 0.6, 14),
                }}
              />
            );
          })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(90deg, ${C.ink} 0%, ${C.ink}ee 28%, transparent 52%)` }} />
      <div style={{ position: "absolute", left: 120, top: 260, display: "flex", flexDirection: "column", gap: 34 }}>
        <Counter f={f} start={8} to={60} suffix="FPS" label="FRAME RATE" color={C.paper} />
        <Counter f={f} start={26} to={900} suffix="FR" label="FRAMES, EACH ONE A PURE FUNCTION" color={C.lime} />
        <Counter f={f} start={44} to={100} suffix="%" label="WRITTEN IN CODE" color={C.red} />
      </div>
      <div style={{ position: "absolute", left: 120, top: 120, fontFamily: MONO, fontSize: 26, letterSpacing: 4, color: C.paper }}>
        04 — 3D &amp; DATA
      </div>
    </AbsoluteFill>
  );
};
