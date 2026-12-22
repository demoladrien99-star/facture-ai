import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "./theme";
import { clamp, expoOut, kick, ramp, springy } from "./ease";
import { Character, LightningArt } from "./fx";

const italic = (size: number, weight: number, color: string): React.CSSProperties => ({
  fontFamily: FONT, fontStyle: "italic", fontWeight: weight, fontSize: size, color, whiteSpace: "nowrap", lineHeight: 1.1,
});

// End card in the cover's layout: title block, lightning, character, handle.
export const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const s = springy(f, 6, 0.45, 0.42);
  return (
    <AbsoluteFill style={{ background: C.black, overflow: "hidden" }}>
      <LightningArt style={{ right: -40, top: -30, width: 640, opacity: interpolate(f, [0, 2, 4, 8], [0, 1, 0.4, 0.85], clamp) }} />
      <Character style={{ right: -60, bottom: -40, width: 860, scale: String(interpolate(f, [0, 90], [1.08, 1], clamp)), transformOrigin: "70% 100%" }} glow={kick(f, 0, 0.1)} />
      <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center" }}>
        <div style={{ ...italic(60, 300, C.grey), opacity: ramp(f, 0, 10) }}>Accompagnement orderflow</div>
        <div style={{ ...italic(128, 600, C.white), marginTop: 20, scale: String(f < 6 ? 0 : 0.6 + 0.4 * s), textShadow: "0 0 40px rgba(255,255,255,.35)" }}>ABONNE-TOI</div>
        <div style={{ ...italic(52, 300, C.grey), marginTop: 26, clipPath: `inset(0 ${100 - ramp(f, 18, 22, expoOut) * 100}% 0 0)` }}>
          FOOTPRINT — EXPLIQUER SIMPLEMENT
        </div>
      </div>
      <div style={{ position: "absolute", left: 70, top: 1380, ...italic(48, 400, C.white), opacity: ramp(f, 14, 12) }}>@mha8nq</div>
      <div style={{ position: "absolute", left: 70, top: 1450, width: 380, ...italic(22, 300, C.grey), whiteSpace: "normal", lineHeight: 1.35, opacity: ramp(f, 20, 12) }}>
        Contenu éducatif. Le trading comporte un risque de perte en capital.
      </div>
    </AbsoluteFill>
  );
};
