import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, at } from "./theme";
import { clamp, expoIn, expoOut, kick, ramp, springy } from "./ease";
import { Character, LightningArt } from "./fx";

const italic = (size: number, weight: number, color: string): React.CSSProperties => ({
  fontFamily: FONT,
  fontStyle: "italic",
  fontWeight: weight,
  fontSize: size,
  color,
  lineHeight: 1.1,
  whiteSpace: "nowrap",
});

// Recreates the cover: title block up top, lightning top-right, the character rising bottom-right.
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const rise = ramp(f, 2, 50);
  const push = interpolate(f, [0, 150], [1.12, 1.0], clamp);
  const exit = ramp(f, 136, 14, expoIn);
  const fp = at("footprint");
  const ex = at("expliqué");
  const si = at("simplement");
  return (
    <AbsoluteFill style={{ background: C.black, overflow: "hidden", scale: String(1 + exit * 0.6), opacity: 1 - exit }}>
      <LightningArt style={{ right: -40, top: -30, width: 640, opacity: interpolate(f, [0, 2, 4, 6, 30], [0, 1, 0.3, 1, 0.75], clamp) }} />
      <Character
        style={{ right: -60, bottom: -40, width: 860, translate: `0 ${(1 - rise) * 320}px`, scale: String(push), transformOrigin: "70% 100%", opacity: rise }}
        glow={kick(f, 0, 0.12)}
      />
      <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center" }}>
        <div style={{ ...italic(92, 300, C.grey), opacity: ramp(f, fp, 12), translate: `0 ${(1 - ramp(f, fp, 20)) * 40}px` }}>Footprint</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 22, marginTop: 22 }}>
          {[
            ["EXPLIQUER", ex],
            ["SIMPLEMENT", si],
          ].map(([w, s]) => {
            const k = springy(f, s as number, 0.45, 0.42);
            return (
              <span key={w} style={{ ...italic(80, 400, C.white), display: "inline-block", scale: String(f < (s as number) ? 0 : 0.6 + 0.4 * k), opacity: f < (s as number) ? 0 : 1, letterSpacing: 1 }}>
                {w}
              </span>
            );
          })}
        </div>
        <div style={{ ...italic(66, 300, C.grey), marginTop: 30, clipPath: `inset(0 ${100 - ramp(f, si + 14, 22, expoOut) * 100}% 0 0)` }}>
          COMMENT ÇA MARCHE ?
        </div>
      </div>
    </AbsoluteFill>
  );
};
