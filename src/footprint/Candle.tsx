import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, at } from "./theme";
import { clamp, expoOut, kick, ramp, springy } from "./ease";

export const START = 150; // absolute frame where this scene begins
const rel = (word: string, nth = 0) => at(word, nth) - START;

// Example footprint candle (illustrative numbers): [bid volume, ask volume] per price level, top to bottom.
const ROWS: [number, number][] = [
  [12, 48], [35, 96], [64, 210], [88, 141], [120, 133], [97, 62], [140, 51], [76, 30], [22, 9],
];
const PRICES = ROWS.map((_, i) => (5412.75 - i * 0.25).toFixed(2).replace(".", ","));
const DELTA = ROWS.reduce((a, [b, s]) => a + s - b, 0);
const IMB = 2; // ask 210 vs bid 64 → ×3,3
const MAXV = 210;

const ROW_H = 84;
const TOP = 360;
const X_BID = 330;
const X_ASK = 590;
const CELL_W = 240;
const BODY = [1, 7]; // open/close rows; rows outside are wick

const mono = (size: number, weight = 500): React.CSSProperties => ({
  fontFamily: FONT,
  fontStyle: "normal",
  fontWeight: weight,
  fontSize: size,
  fontVariantNumeric: "tabular-nums",
});
const italic = (size: number, weight: number, color: string): React.CSSProperties => ({
  fontFamily: FONT, fontStyle: "italic", fontWeight: weight, fontSize: size, color, whiteSpace: "nowrap",
});

export const Candle: React.FC = () => {
  const f = useCurrentFrame();
  const build = (i: number) => ramp(f, 4 + i * 2.5, 18);
  const sellers = rel("vendeurs");
  const buyers = rel("acheteurs");
  const delta = rel("delta");
  const diff = rel("différence");
  const imb = rel("écrase");
  const des = rel("Déséquilibre");
  const leftOn = ramp(f, sellers - 4, 14);
  const rightOn = ramp(f, buyers - 4, 14);
  const imbOn = ramp(f, imb, 14);
  const enter = springy(f, 0, 0.32, 0.6);
  const punch = 1 + kick(f, delta, 0.15) * 0.06 + kick(f, des, 0.15) * 0.08;
  const deltaCount = Math.round(DELTA * ramp(f, delta, 26));

  return (
    <AbsoluteFill style={{ background: C.black, overflow: "hidden", scale: String((0.9 + 0.1 * enter) * punch) }}>
      {/* header */}
      <div style={{ position: "absolute", top: 200, left: 0, right: 0, textAlign: "center", ...italic(46, 300, C.grey), opacity: ramp(f, 0, 14) }}>
        Footprint <span style={{ color: C.white, fontWeight: 400 }}>— une bougie, ouverte</span>
      </div>

      {/* column headers */}
      <div style={{ position: "absolute", top: TOP - 70, left: X_BID, width: CELL_W, textAlign: "center", ...italic(32, 500, leftOn > 0.5 ? C.white : C.grey) }}>BID</div>
      <div style={{ position: "absolute", top: TOP - 70, left: X_ASK, width: CELL_W, textAlign: "center", ...italic(32, 500, rightOn > 0.5 ? C.white : C.grey) }}>ASK</div>

      {/* wick + body outline */}
      <div style={{ position: "absolute", left: X_BID + CELL_W + 9, width: 3, top: TOP, height: ROWS.length * ROW_H, background: C.dim, scale: `1 ${ramp(f, 0, 30)}`, transformOrigin: "50% 0" }} />
      <div
        style={{
          position: "absolute",
          left: X_BID - 14,
          width: X_ASK + CELL_W - X_BID + 28,
          top: TOP + BODY[0] * ROW_H - 6,
          height: (BODY[1] - BODY[0] + 1) * ROW_H + 12,
          border: `3px solid ${C.white}`,
          borderRadius: 10,
          opacity: ramp(f, 14, 20),
          clipPath: `inset(0 0 ${100 - ramp(f, 10, 30) * 100}% 0)`,
        }}
      />

      {ROWS.map(([bid, ask], i) => {
        const y = TOP + i * ROW_H;
        const b = build(i);
        const dimmed = imbOn > 0 && i !== IMB ? 1 - imbOn * 0.75 : 1;
        const isImb = i === IMB;
        return (
          <div key={i} style={{ position: "absolute", top: y, left: 0, width: 1080, height: ROW_H, opacity: b * dimmed, translate: `${(1 - b) * 60}px 0` }}>
            {/* price axis */}
            <div style={{ position: "absolute", left: 96, width: 200, top: 18, textAlign: "right", ...mono(34), color: C.dim }}>{PRICES[i]}</div>
            {/* volume bars */}
            <div style={{ position: "absolute", left: X_BID + CELL_W - (bid / MAXV) * CELL_W, width: (bid / MAXV) * CELL_W, top: 10, height: ROW_H - 20, background: "rgba(154,154,154,.38)", scale: `${leftOn} 1`, transformOrigin: "100% 50%" }} />
            <div style={{ position: "absolute", left: X_ASK, width: (ask / MAXV) * CELL_W, top: 10, height: ROW_H - 20, background: "rgba(255,255,255,.85)", scale: `${rightOn} 1`, transformOrigin: "0 50%" }} />
            {/* numbers */}
            <div style={{ position: "absolute", left: X_BID, width: CELL_W - 22, top: 14, textAlign: "right", ...mono(44, 600), color: leftOn > 0.5 ? C.white : C.grey }}>
              {Math.round(bid * b)}
            </div>
            <div style={{ position: "absolute", left: X_ASK + 22, width: CELL_W, top: 14, ...mono(44, 600), color: rightOn > 0.5 ? C.white : C.grey, mixBlendMode: rightOn > 0.5 ? "difference" : undefined }}>
              {Math.round(ask * b)}
            </div>
            <div style={{ position: "absolute", left: X_BID + CELL_W - 2, width: 30, top: 18, textAlign: "center", ...mono(30), color: C.dim }}>×</div>
            {isImb && imbOn > 0 && (
              <>
                <div
                  style={{
                    position: "absolute",
                    left: X_ASK - 8,
                    width: CELL_W + 16,
                    top: 2,
                    height: ROW_H - 4,
                    border: `5px solid ${C.white}`,
                    borderRadius: 8,
                    scale: String(1 + kick(f, des, 0.2) * 0.25),
                    boxShadow: `0 0 ${30 + kick(f, des, 0.1) * 60}px rgba(255,255,255,.8)`,
                  }}
                />
                <div style={{ position: "absolute", left: X_ASK + CELL_W + 26, top: 12, ...italic(48, 600, C.white), opacity: imbOn }}>×3,3</div>
              </>
            )}
          </div>
        );
      })}

      {/* side labels */}
      <div style={{ position: "absolute", left: 60, top: TOP + ROWS.length * ROW_H + 40, ...italic(40, 500, C.grey), opacity: leftOn * (1 - ramp(f, diff, 10)), translate: `${(1 - leftOn) * -40}px 0` }}>
        ← VENDEURS AGRESSIFS
      </div>
      <div style={{ position: "absolute", right: 150, top: TOP + ROWS.length * ROW_H + 100, ...italic(40, 500, C.white), opacity: rightOn * (1 - ramp(f, diff, 10)), translate: `${(1 - rightOn) * 40}px 0` }}>
        ACHETEURS AGRESSIFS →
      </div>

      {/* delta readout */}
      <div style={{ position: "absolute", left: 0, right: 0, top: TOP + ROWS.length * ROW_H + 26, textAlign: "center", opacity: ramp(f, diff, 12) * (1 - imbOn) }}>
        <div style={{ ...italic(36, 300, C.grey) }}>ASK − BID =</div>
        <div style={{ ...italic(118, 600, C.white), lineHeight: 1.05, scale: String(1 + kick(f, delta, 0.14) * 0.3) }}>
          DELTA {f >= delta ? `+${deltaCount}` : ""}
        </div>
      </div>

      {/* imbalance title */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: TOP + ROWS.length * ROW_H + 50,
          textAlign: "center",
          ...italic(104, 600, C.white),
          opacity: f >= des ? 1 : 0,
          scale: String(f >= des ? 0.7 + 0.3 * springy(f, des, 0.5, 0.4) : 0),
          letterSpacing: interpolate(f, [des, des + 30], [-4, 4], { ...clamp, easing: expoOut }),
          textShadow: "0 0 40px rgba(255,255,255,.5)",
        }}
      >
        DÉSÉQUILIBRE
      </div>
    </AbsoluteFill>
  );
};
