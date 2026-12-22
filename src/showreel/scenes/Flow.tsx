import { noise3D } from "@remotion/noise";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { C, DISPLAY, MONO } from "../theme";
import { clamp, expoOut, inOut, ramp } from "../ease";

const N = 170;
const STEPS = 22;

// Lemniscate (infinity loop) drawn as the "signature" stroke.
const loop = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 160; i++) {
    const t = (i / 160) * Math.PI * 2;
    const s = Math.sin(t);
    const c = Math.cos(t);
    const d = 1 + s * s;
    pts.push(`${i === 0 ? "M" : "L"} ${960 + (520 * c) / d} ${540 + (300 * s * c) / d}`);
  }
  return pts.join(" ");
})();
const loopLen = getLength(loop);

const palette = [C.violet, C.cyan, C.red, C.lime];

// Particles advected through a 3D-noise flow field; each trail is integrated
// from its seed every frame, so any frame can be rendered on its own.
export const Flow: React.FC = () => {
  const f = useCurrentFrame();
  const z = f * 0.012;
  const draw = interpolate(f, [8, 70], [0, 1], { ...clamp, easing: inOut });
  const { strokeDasharray, strokeDashoffset } = evolvePath(draw, loop);
  const head = getPointAtLength(loop, Math.max(0.001, draw * loopLen * 0.999)) ?? { x: 0, y: 0 };
  return (
    <AbsoluteFill style={{ background: C.ink, overflow: "hidden" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {new Array(N).fill(0).map((_, i) => {
          let x = random(`fx${i}`) * 2100 - 90;
          let y = random(`fy${i}`) * 1240 - 80;
          const pts: string[] = [];
          const adv = f * 1.6;
          for (let s = 0; s < STEPS; s++) {
            const a = noise3D("flow", x * 0.0016, y * 0.0016, z) * Math.PI * 2.2;
            const step = 9 + adv * 0.12;
            x += Math.cos(a) * step;
            y += Math.sin(a) * step;
            pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
          }
          return (
            <polyline
              key={i}
              points={pts.join(" ")}
              fill="none"
              stroke={palette[i % palette.length]}
              strokeWidth={1.5 + (i % 3)}
              strokeLinecap="round"
              opacity={ramp(f, (i % 20) * 1.2, 20) * 0.7}
            />
          );
        })}
        <path d={loop} fill="none" stroke={C.paper} strokeWidth={16} strokeLinecap="round" strokeDasharray={strokeDasharray} strokeDashoffset={strokeDashoffset} />
        <circle cx={head.x} cy={head.y} r={draw > 0 && draw < 1 ? 22 : 0} fill={C.red} />
      </svg>
      <div
        style={{
          position: "absolute",
          width: "100%",
          bottom: 150,
          textAlign: "center",
          fontFamily: DISPLAY,
          fontWeight: 700,
          fontSize: 120,
          letterSpacing: interpolate(f, [30, 90], [-6, 24], { ...clamp, easing: expoOut }),
          color: C.paper,
          opacity: ramp(f, 30, 20),
        }}
      >
        GENERATIVE
      </div>
      <div style={{ position: "absolute", left: 120, top: 120, fontFamily: MONO, fontSize: 26, letterSpacing: 4, color: C.paper }}>
        05 — NOISE FIELDS
      </div>
    </AbsoluteFill>
  );
};
