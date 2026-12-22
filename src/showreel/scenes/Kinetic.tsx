import { AbsoluteFill, interpolate, random, Sequence, useCurrentFrame } from "remotion";
import { BLACK, BEAT, C, DISPLAY, MONO } from "../theme";
import { backOut, clamp, expoOut, ramp, springy } from "../ease";

const big: React.CSSProperties = {
  fontFamily: BLACK,
  fontWeight: 900,
  fontSize: 260,
  letterSpacing: -10,
  lineHeight: 1,
  display: "flex",
};

const Label: React.FC<{ n: string; text: string; color: string }> = ({ n, text, color }) => (
  <div style={{ position: "absolute", left: 120, top: 120, fontFamily: MONO, fontSize: 26, letterSpacing: 4, color }}>
    {n} — {text}
  </div>
);

// 1. TIMING — letters scale out from the centre with a stagger.
const Timing: React.FC = () => {
  const f = useCurrentFrame();
  const w = "TIMING";
  return (
    <AbsoluteFill style={{ background: C.red, justifyContent: "center", alignItems: "center" }}>
      <div style={{ ...big, color: C.ink }}>
        {w.split("").map((ch, i) => {
          const d = Math.abs(i - (w.length - 1) / 2);
          const s = springy(f, d * 2.2, 0.45, 0.4);
          return (
            <span key={i} style={{ display: "inline-block", scale: String(Math.max(0, s)) }}>
              {ch}
            </span>
          );
        })}
      </div>
      {/* metronome ticks */}
      <div style={{ position: "absolute", bottom: 180, display: "flex", gap: 26 }}>
        {new Array(12).fill(0).map((_, i) => (
          <div key={i} style={{ width: 10, height: f / 2 > i ? 60 : 20, background: C.ink, borderRadius: 4, opacity: f / 2 > i ? 1 : 0.35 }} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// 2. SPACING — tracking opens from crushed to airy.
const Spacing: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 26], [-60, 40], { ...clamp, easing: expoOut });
  return (
    <AbsoluteFill style={{ background: C.ink, justifyContent: "center", alignItems: "center" }}>
      <div style={{ ...big, color: C.paper, letterSpacing: t, fontSize: 230 }}>SPACING</div>
      <div style={{ position: "absolute", width: interpolate(f, [0, 26], [300, 1500], { ...clamp, easing: expoOut }), height: 4, background: C.lime, top: 700 }} />
      <div style={{ position: "absolute", top: 730, fontFamily: MONO, fontSize: 28, color: C.lime }}>
        tracking: {Math.round(t)}px
      </div>
    </AbsoluteFill>
  );
};

// 3. WEIGHT — the word drops in with squash and stretch.
const Weight: React.FC = () => {
  const f = useCurrentFrame();
  const fall = interpolate(f, [0, 9], [-900, 0], { ...clamp, easing: (x) => x * x });
  const impact = f >= 9 ? Math.exp(-(f - 9) * 0.16) * Math.cos((f - 9) * 0.55) : 0;
  const sy = f < 9 ? 1.25 : 1 - impact * 0.35;
  const sx = f < 9 ? 0.85 : 1 + impact * 0.3;
  return (
    <AbsoluteFill style={{ background: C.lime, justifyContent: "center", alignItems: "center" }}>
      <div style={{ ...big, color: C.ink, fontSize: 300, translate: `0 ${fall}px`, scale: `${sx} ${sy}`, transformOrigin: "50% 100%" }}>
        WEIGHT
      </div>
      <div style={{ position: "absolute", top: 708, width: 1300, height: 14, background: C.ink, scale: `${f >= 9 ? 1 : 0} 1` }} />
      {f >= 9 &&
        new Array(10).fill(0).map((_, i) => {
          const p = ramp(f, 9, 20);
          const dir = i < 5 ? -1 : 1;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                top: 690 - p * (40 + random(`dust${i}`) * 140) + p * p * 120,
                left: 960 + dir * (200 + p * (300 + random(`dx${i}`) * 400)),
                width: 18,
                height: 18,
                background: C.ink,
                opacity: 1 - p,
                rotate: `${p * 300}deg`,
              }}
            />
          );
        })}
    </AbsoluteFill>
  );
};

// 4. RHYTHM — counter-scrolling outline rows, the centre row filled.
const Rhythm: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.violet, justifyContent: "center", overflow: "hidden" }}>
      {[-2, -1, 0, 1, 2].map((r) => {
        const dir = r % 2 === 0 ? 1 : -1;
        const x = dir * (f * 22 + 200) - 1400;
        const filled = r === 0;
        return (
          <div
            key={r}
            style={{
              ...big,
              fontSize: 200,
              position: "absolute",
              top: 440 + r * 200 - 100,
              left: 0,
              whiteSpace: "nowrap",
              translate: `${x}px 0`,
              color: filled ? C.paper : "transparent",
              WebkitTextStroke: filled ? undefined : `2px ${C.paper}`,
              opacity: filled ? 1 : 0.55,
            }}
          >
            RHYTHM RHYTHM RHYTHM RHYTHM
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 5. PHYSICS — each letter hangs on its own spring, with a different stiffness.
const Physics: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.cyan, justifyContent: "center", alignItems: "center" }}>
      <div style={{ ...big, color: C.ink, gap: 6 }}>
        {"PHYSICS".split("").map((ch, i) => {
          const s = springy(f, i * 1.5, 0.22 + i * 0.03, 0.18 + i * 0.02);
          return (
            <span key={i} style={{ display: "inline-block", transformOrigin: "50% -200px", rotate: `${(1 - s) * 70}deg` }}>
              {ch}
            </span>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 200, fontFamily: MONO, fontSize: 26, color: C.ink, letterSpacing: 3 }}>
        spring(&#123; stiffness, damping &#125;)
      </div>
    </AbsoluteFill>
  );
};

// 6. CRAFT — a deterministic decode/scramble resolving letter by letter.
const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+=<>/";
const Craft: React.FC = () => {
  const f = useCurrentFrame();
  const word = "CRAFT";
  return (
    <AbsoluteFill style={{ background: C.ink, justifyContent: "center", alignItems: "center" }}>
      <div style={{ ...big, fontFamily: MONO, fontWeight: 700, fontSize: 250, letterSpacing: 10, color: C.paper }}>
        {word.split("").map((ch, i) => {
          const lock = 6 + i * 4;
          const shown = f >= lock ? ch : GLYPHS[Math.floor(random(`g${i}-${Math.floor(f / 2)}`) * GLYPHS.length)];
          return (
            <span key={i} style={{ color: f >= lock ? C.paper : C.red, display: "inline-block", width: 170, textAlign: "center" }}>
              {shown}
            </span>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          top: 700,
          height: 10,
          width: 900,
          background: C.red,
          scale: `${ramp(f, 4, 22, backOut)} 1`,
          transformOrigin: "0 50%",
        }}
      />
    </AbsoluteFill>
  );
};

export const Kinetic: React.FC = () => {
  const f = useCurrentFrame();
  const words = [Timing, Spacing, Weight, Rhythm, Physics, Craft];
  const labelColor = [C.ink, C.paper, C.ink, C.paper, C.ink, C.paper][Math.min(5, Math.floor(f / BEAT))];
  return (
    <AbsoluteFill>
      {words.map((W, i) => (
        <Sequence key={i} from={i * BEAT} durationInFrames={BEAT} name={`Word ${i + 1}`}>
          <W />
        </Sequence>
      ))}
      <Label n="02" text="KINETIC TYPE" color={labelColor} />
      <div style={{ position: "absolute", right: 120, top: 120, fontFamily: DISPLAY, fontWeight: 500, fontSize: 26, color: labelColor, letterSpacing: 2 }}>
        {String(Math.min(6, Math.floor(f / BEAT) + 1)).padStart(2, "0")} / 06
      </div>
    </AbsoluteFill>
  );
};
