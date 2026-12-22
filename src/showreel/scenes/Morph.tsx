import { getLength, getPointAtLength } from "@remotion/paths";
import { makeCircle, makePolygon, makeStar, makeTriangle } from "@remotion/shapes";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BEAT, C, DISPLAY, MONO } from "../theme";
import { clamp, inOut, ramp } from "../ease";

const R = 260;
// Every shape is centred in a 2R box so the morphs pivot around the same point.
const SAMPLES = 180;
// Resample every outline to the same number of points, starting at the top and
// winding the same way, so a morph is a plain per-point lerp with no tearing.
const resample = (path: string, w: number, h: number) => {
  const len = getLength(path);
  const raw = new Array(SAMPLES).fill(0).map((_, i) => {
    const p = getPointAtLength(path, (i / SAMPLES) * len) ?? { x: 0, y: 0 };
    return { x: p.x - w / 2, y: p.y - h / 2 };
  });
  const area = raw.reduce((a, p, i) => {
    const q = raw[(i + 1) % SAMPLES];
    return a + p.x * q.y - q.x * p.y;
  }, 0);
  const pts = area < 0 ? raw.reverse() : raw;
  let top = 0;
  pts.forEach((p, i) => {
    const ang = Math.atan2(p.x, -p.y);
    const best = Math.atan2(pts[top].x, -pts[top].y);
    if (Math.abs(ang) < Math.abs(best)) top = i;
  });
  return pts.slice(top).concat(pts.slice(0, top));
};
const shapes = [
  makeCircle({ radius: R }),
  makeTriangle({ length: R * 1.9, direction: "up", cornerRadius: 30 }),
  makeStar({ points: 5, innerRadius: R * 0.45, outerRadius: R, cornerRadius: 18 }),
  makePolygon({ points: 6, radius: R, cornerRadius: 30 }),
  makeStar({ points: 12, innerRadius: R * 0.72, outerRadius: R, cornerRadius: 6 }),
].map((s) => resample(s.path, s.width, s.height));
const fills = [C.red, C.lime, C.violet, C.cyan, C.paper];

const morphAt = (f: number) => {
  const seg = Math.min(shapes.length - 2, Math.floor(f / BEAT));
  const local = f - seg * BEAT;
  const p = interpolate(local, [6, 24], [0, 1], { ...clamp, easing: inOut });
  return { seg, p };
};

const Shape: React.FC<{ f: number; opacity: number; stroke?: boolean }> = ({ f, opacity, stroke }) => {
  const { seg, p } = morphAt(f);
  const a = shapes[seg];
  const b = shapes[seg + 1];
  const d =
    a
      .map((pa, i) => {
        const pb = b[i];
        return `${i ? "L" : "M"} ${(R + pa.x + (pb.x - pa.x) * p).toFixed(1)} ${(R + pa.y + (pb.y - pa.y) * p).toFixed(1)}`;
      })
      .join(" ") + " Z";
  return (
    <g opacity={opacity}>
      <path
        d={d}
        fill={stroke ? "none" : fills[seg + (p > 0.5 ? 1 : 0)]}
        stroke={stroke ? C.paper : "none"}
        strokeWidth={3}
      />
    </g>
  );
};

// A tiny graph editor: the cubic-bezier curve currently driving the morph, with a playhead.
const GraphEditor: React.FC<{ f: number }> = ({ f }) => {
  const W = 420;
  const H = 300;
  const { p } = morphAt(f);
  const local = (f % BEAT) / BEAT;
  const curve = `M 0 ${H} C ${0.83 * W} ${H}, ${0.17 * W} 0, ${W} 0`;
  const t = interpolate(local, [6 / BEAT, 24 / BEAT], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", right: 120, top: 330, opacity: ramp(f, 4, 20) }}>
      <div style={{ fontFamily: MONO, fontSize: 22, color: C.paper, marginBottom: 18, letterSpacing: 2, opacity: 0.7 }}>
        EASING — cubic-bezier(.83,0,.17,1)
      </div>
      <svg width={W} height={H} style={{ overflow: "visible" }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={0} x2={W} y1={(i * H) / 4} y2={(i * H) / 4} stroke={C.grey} strokeWidth={2} />
        ))}
        <line x1={0} y1={H} x2={0.83 * W} y2={H} stroke={C.violet} strokeWidth={2} />
        <line x1={W} y1={0} x2={0.17 * W} y2={0} stroke={C.violet} strokeWidth={2} />
        <circle cx={0.83 * W} cy={H} r={9} fill={C.violet} />
        <circle cx={0.17 * W} cy={0} r={9} fill={C.violet} />
        <path d={curve} stroke={C.lime} strokeWidth={5} fill="none" />
        <line x1={t * W} x2={t * W} y1={-10} y2={H + 10} stroke={C.red} strokeWidth={2} />
        <circle cx={t * W} cy={H - p * H} r={12} fill={C.red} />
      </svg>
      <div style={{ fontFamily: MONO, fontSize: 22, color: C.lime, marginTop: 18 }}>value: {p.toFixed(3)}</div>
    </div>
  );
};

export const Morph: React.FC = () => {
  const f = useCurrentFrame();
  const enter = ramp(f, 0, 24);
  const spin = interpolate(f, [0, 150], [-30, 60], clamp);
  return (
    <AbsoluteFill style={{ background: C.ink, overflow: "hidden" }}>
      {/* dot grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${C.grey} 2.5px, transparent 2.5px)`,
          backgroundSize: "48px 48px",
          backgroundPosition: `${f * -0.8}px ${f * -0.4}px`,
          opacity: 0.9,
        }}
      />
      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", left: 0, top: 0 }}
      >
        <g transform={`translate(${720 - R} ${540 - R}) rotate(${spin} ${R} ${R}) scale(1)`}>
          <g transform={`translate(${R} ${R}) scale(${enter}) translate(${-R} ${-R})`}>
            {/* echo trail: the same morph sampled a few frames late */}
            {[12, 8, 4].map((lag, i) => (
              <g key={lag} transform={`translate(${R} ${R}) scale(${1 + (i + 1) * 0.07}) translate(${-R} ${-R})`}>
                <Shape f={Math.max(0, f - lag)} opacity={0.18 + i * 0.12} stroke />
              </g>
            ))}
            <Shape f={f} opacity={1} />
          </g>
        </g>
        {/* orbiting satellites */}
        {new Array(6).fill(0).map((_, i) => {
          const a = (i / 6) * Math.PI * 2 + f * 0.035;
          const rx = 430 * enter;
          const ry = 150 * enter;
          const x = 720 + Math.cos(a) * rx;
          const y = 540 + Math.sin(a) * ry;
          const front = Math.sin(a) > 0;
          return <circle key={i} cx={x} cy={y} r={front ? 16 : 9} fill={i % 2 ? C.lime : C.red} opacity={front ? 1 : 0.45} />;
        })}
      </svg>
      <GraphEditor f={f} />
      <div style={{ position: "absolute", left: 120, top: 120, fontFamily: MONO, fontSize: 26, letterSpacing: 4, color: C.paper }}>
        03 — SHAPE &amp; MORPH
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 120, fontFamily: DISPLAY, fontWeight: 700, fontSize: 84, color: C.paper, letterSpacing: -2, clipPath: `inset(0 ${100 - ramp(f, 10, 30) * 100}% 0 0)` }}>
        Every vertex, on beat.
      </div>
    </AbsoluteFill>
  );
};
