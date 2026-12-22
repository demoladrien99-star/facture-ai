import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BLACK, C, DISPLAY, MONO } from "../theme";
import { clamp, expoIn, expoOut, ramp, springy } from "../ease";

const WORD = "MOTION";

// Beat 0: a dot. Beat 1: it detonates into rings. Beat 2: letters slam in.
// Beat 3: subtitle. Beat 4: the camera dives through the "O" into the next scene.
export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const dot = springy(f, 2, 0.35, 0.45);
  const burst = f >= 30;
  const dive = interpolate(f, [118, 150], [1, 60], { ...clamp, easing: expoIn });
  const diveRot = interpolate(f, [118, 150], [0, -18], { ...clamp, easing: expoIn });

  return (
    <AbsoluteFill style={{ backgroundColor: C.ink, overflow: "hidden" }}>
      {/* perspective floor grid that fades up with the title */}
      <AbsoluteFill style={{ perspective: 900, opacity: ramp(f, 40, 40) * 0.5 }}>
        <div
          style={{
            position: "absolute",
            left: -1000,
            right: -1000,
            top: 560,
            height: 1400,
            rotate: "x 72deg",
            backgroundImage: `linear-gradient(${C.grey} 2px, transparent 2px), linear-gradient(90deg, ${C.grey} 2px, transparent 2px)`,
            backgroundSize: "90px 90px",
            backgroundPosition: `0 ${f * 3}px`,
            maskImage: "linear-gradient(transparent, black 30%, black 60%, transparent)",
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          scale: String(dive),
          rotate: `${diveRot}deg`,
          transformOrigin: "1004px 540px",
        }}
      >
        {/* the seed dot */}
        <div
          style={{
            position: "absolute",
            width: 34,
            height: 34,
            borderRadius: 99,
            background: C.red,
            scale: String(burst ? interpolate(f, [30, 40], [1, 0], clamp) : dot),
            boxShadow: `0 0 60px ${C.red}`,
          }}
        />
        {/* shock rings */}
        {burst &&
          [0, 1, 2, 3, 4].map((i) => {
            const p = ramp(f, 30 + i * 3, 46, expoOut);
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: 40 + p * (700 + i * 260),
                  height: 40 + p * (700 + i * 260),
                  borderRadius: 9999,
                  border: `${Math.max(1, 14 - i * 2.5) * (1 - p)}px solid ${i % 2 ? C.paper : C.red}`,
                  opacity: 1 - p,
                }}
              />
            );
          })}
        {/* spark rays */}
        {burst &&
          new Array(16).fill(0).map((_, i) => {
            const p = ramp(f, 30, 34, expoOut);
            return (
              <div
                key={`r${i}`}
                style={{
                  position: "absolute",
                  width: 6,
                  height: 140 * (1 - p) + 8,
                  background: i % 2 ? C.lime : C.paper,
                  rotate: `${(i / 16) * 360}deg`,
                  translate: `0 ${-(60 + p * 520)}px`,
                  transformOrigin: "50% 100%",
                  opacity: 1 - p,
                  borderRadius: 3,
                }}
              />
            );
          })}

        {/* MOTION, letter by letter */}
        <div style={{ display: "flex", fontFamily: BLACK, fontWeight: 900, fontSize: 300, letterSpacing: -12, color: C.paper, lineHeight: 1 }}>
          {WORD.split("").map((ch, i) => {
            const s = springy(f, 56 + i * 3, 0.32, 0.42);
            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  translate: `0 ${(1 - s) * -420}px`,
                  rotate: `${(1 - s) * (i % 2 ? 24 : -24)}deg`,
                  opacity: f < 56 + i * 3 ? 0 : 1,
                  color: i === 1 ? C.red : C.paper,
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
        <div
          style={{
            position: "absolute",
            top: 690,
            fontFamily: DISPLAY,
            fontWeight: 700,
            fontSize: 64,
            letterSpacing: interpolate(f, [88, 120], [4, 30], { ...clamp, easing: expoOut }),
            color: "transparent",
            WebkitTextStroke: `2px ${C.paper}`,
            clipPath: `inset(0 ${100 - ramp(f, 88, 22) * 100}% 0 0)`,
          }}
        >
          DESIGNER
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          left: 120,
          bottom: 120,
          fontFamily: MONO,
          fontSize: 26,
          color: C.paper,
          opacity: ramp(f, 70, 20) * (1 - ramp(f, 118, 10)),
          letterSpacing: 4,
        }}
      >
        01 — SHOWREEL 2026
      </div>
    </AbsoluteFill>
  );
};
