import { Easing, interpolate } from "remotion";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const expoOut = Easing.bezier(0.16, 1, 0.3, 1);
export const expoIn = Easing.bezier(0.7, 0, 0.84, 0);
export const ramp = (f: number, start: number, dur: number, easing = expoOut) =>
  interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing });
/** Damped spring 0→1 with overshoot (closed form, seek-safe). */
export const springy = (f: number, start: number, omega = 0.3, zeta = 0.45) => {
  const t = f - start;
  if (t <= 0) return 0;
  const wd = omega * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + ((zeta * omega) / wd) * Math.sin(wd * t));
};
/** Decaying kick 1→0 used for punches, flashes and shakes. */
export const kick = (f: number, start: number, decay = 0.18) => (f < start ? 0 : Math.exp(-(f - start) * decay));
