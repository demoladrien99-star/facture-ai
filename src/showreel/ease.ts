import { Easing, interpolate } from "remotion";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const expoOut = Easing.bezier(0.16, 1, 0.3, 1);
export const expoIn = Easing.bezier(0.7, 0, 0.84, 0);
export const inOut = Easing.bezier(0.83, 0, 0.17, 1);
export const backOut = Easing.bezier(0.34, 1.56, 0.64, 1);

/** 0→1 over [start, start+dur] with an easing, clamped. */
export const ramp = (frame: number, start: number, dur: number, easing = expoOut) =>
  interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing });

/** Closed-form damped spring (zeta < 1), value 0→1 with overshoot. */
export const springy = (frame: number, start: number, omega = 0.28, zeta = 0.38) => {
  const t = frame - start;
  if (t <= 0) return 0;
  const wd = omega * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + ((zeta * omega) / wd) * Math.sin(wd * t));
};
