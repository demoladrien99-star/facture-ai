import { makeStar } from "@remotion/shapes";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BLACK, C, DISPLAY, MONO } from "../theme";
import { backOut, clamp, expoIn, expoOut, ramp, springy } from "../ease";

const NAME = "CLAUDE";
const SKILLS = ["KINETIC TYPE", "SHAPE MORPHING", "3D", "GENERATIVE", "SOUND"];
const mark = makeStar({ points: 4, innerRadius: 22, outerRadius: 120, cornerRadius: 10 });

export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const collapse = ramp(f, 104, 22, expoIn);
  const out = interpolate(f, [136, 149], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: C.ink, overflow: "hidden", opacity: out }}>
      {/* diagonal colour bars wiping through */}
      {[C.red, C.lime, C.violet].map((c, i) => (
        <div
          key={c}
          style={{
            position: "absolute",
            top: -400,
            height: 1900,
            width: 260,
            left: interpolate(ramp(f, i * 3, 26, expoOut), [0, 1], [-500, 2300]),
            background: c,
            rotate: "20deg",
          }}
        />
      ))}

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", scale: String(1 - collapse * 0.9), opacity: 1 - collapse }}>
        <div style={{ display: "flex", fontFamily: BLACK, fontWeight: 900, fontSize: 290, letterSpacing: -12, lineHeight: 1, color: C.paper, marginTop: -90 }}>
          {NAME.split("").map((ch, i) => (
            <div key={i} style={{ overflow: "hidden", paddingBottom: 12 }}>
              <div style={{ translate: `0 ${(1 - ramp(f, 10 + i * 2.5, 28, expoOut)) * 110}%` }}>{ch}</div>
            </div>
          ))}
        </div>
        <div
          style={{
            fontFamily: DISPLAY,
            fontWeight: 500,
            fontSize: 54,
            color: C.paper,
            marginTop: 18,
            letterSpacing: 2,
            opacity: ramp(f, 30, 16),
            translate: `0 ${(1 - ramp(f, 30, 24)) * 30}px`,
          }}
        >
          Motion Designer <span style={{ color: C.red }}>—</span> Showreel 2026
        </div>
        <div style={{ display: "flex", gap: 22, marginTop: 56 }}>
          {SKILLS.map((s, i) => {
            const p = springy(f, 46 + i * 5, 0.4, 0.5);
            return (
              <div
                key={s}
                style={{
                  fontFamily: MONO,
                  fontWeight: 700,
                  fontSize: 24,
                  letterSpacing: 3,
                  padding: "14px 22px",
                  border: `2px solid ${[C.red, C.lime, C.violet, C.cyan, C.paper][i]}`,
                  color: C.paper,
                  borderRadius: 999,
                  scale: String(Math.max(0, p)),
                }}
              >
                {s}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* everything collapses into a four-point spark mark */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <svg
          width={mark.width}
          height={mark.height}
          style={{
            overflow: "visible",
            scale: String(springy(f, 120, 0.35, 0.4)),
            rotate: `${interpolate(f, [118, 150], [-120, 0], { ...clamp, easing: backOut })}deg`,
          }}
        >
          <path d={mark.path} fill={C.red} />
        </svg>
        <div
          style={{
            position: "absolute",
            top: 700,
            fontFamily: MONO,
            fontSize: 26,
            letterSpacing: 6,
            color: C.paper,
            opacity: ramp(f, 126, 8),
          }}
        >
          MADE FRAME BY FRAME WITH REMOTION
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
