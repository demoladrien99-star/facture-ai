import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, MONO } from "./theme";
import { clamp } from "./ease";

const tc = (frame: number, fps: number) => {
  const s = Math.floor(frame / fps);
  const ff = frame % fps;
  return `00:00:${String(s).padStart(2, "0")}:${String(ff).padStart(2, "0")}`;
};

// Editor-style HUD: corner brackets, timecode, frame counter and a beat meter.
export const Hud: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const beatPulse = Math.exp(-(f % 30) * 0.18);
  const show = interpolate(f, [0, 20, durationInFrames - 30, durationInFrames - 12], [0, 1, 1, 0], clamp);
  const corner = (pos: React.CSSProperties, rot: number) => (
    <div style={{ position: "absolute", width: 44, height: 44, borderTop: `3px solid ${C.paper}`, borderLeft: `3px solid ${C.paper}`, rotate: `${rot}deg`, ...pos }} />
  );
  return (
    <AbsoluteFill style={{ opacity: show * 0.85, mixBlendMode: "difference" }}>
      {corner({ left: 50, top: 50 }, 0)}
      {corner({ right: 50, top: 50 }, 90)}
      {corner({ right: 50, bottom: 50 }, 180)}
      {corner({ left: 50, bottom: 50 }, 270)}
      <div style={{ position: "absolute", right: 120, bottom: 112, fontFamily: MONO, fontSize: 24, color: C.paper, letterSpacing: 2, display: "flex", gap: 28, alignItems: "center" }}>
        <span style={{ width: 14, height: 14, borderRadius: 9, background: C.paper, opacity: 0.4 + beatPulse * 0.6 }} />
        <span>TC {tc(f, fps)}</span>
        <span>FR {String(f).padStart(3, "0")}/{durationInFrames}</span>
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, bottom: 84, height: 3, background: "rgba(255,255,255,.25)" }}>
        <div style={{ width: `${(f / (durationInFrames - 1)) * 100}%`, height: "100%", background: C.paper }} />
      </div>
    </AbsoluteFill>
  );
};

// Per-frame film grain: the SVG turbulence seed is the frame number, so it is deterministic.
export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay", opacity: 0.22 }}>
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 97} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.55) 100%)", pointerEvents: "none" }} />
);

// Cut accent: a white flash plus RGB-split bars, used as a TransitionSeries overlay.
export const CutFlash: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const mid = durationInFrames / 2;
  const flash = interpolate(f, [mid - 2, mid, mid + 6], [0, 0.9, 0], clamp);
  const bars = interpolate(f, [mid - 1, mid + 8], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: C.paper, opacity: flash, mixBlendMode: "screen" }} />
      {[C.red, C.cyan, C.lime].map((c, i) => (
        <div key={c} style={{ position: "absolute", left: 0, right: 0, top: 160 + i * 330 + ((f * 37) % 90), height: 26 + i * 14, background: c, opacity: f >= mid - 1 ? bars * 0.9 : 0, translate: `${(i - 1) * 60 * bars}px 0`, mixBlendMode: "screen" }} />
      ))}
    </AbsoluteFill>
  );
};
