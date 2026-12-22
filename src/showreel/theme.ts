import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// 120 BPM at 60 fps: one beat is exactly 30 frames, so every cut lands on the grid.
export const FPS = 60;
export const BEAT = 30;
export const beats = (n: number) => Math.round(n * BEAT);

export const C = {
  ink: "#07070B",
  paper: "#F2F0EA",
  red: "#FF3B1F",
  lime: "#D7FF3A",
  violet: "#7B5CFF",
  cyan: "#22E4FF",
  grey: "#2A2A33",
};

export const DISPLAY = "Space Grotesk";
export const BLACK = "Inter";
export const MONO = "JetBrains Mono";

const fonts = [
  { family: DISPLAY, url: "fonts/space-grotesk-latin-500-normal.woff2", weight: "500" },
  { family: DISPLAY, url: "fonts/space-grotesk-latin-700-normal.woff2", weight: "700" },
  { family: BLACK, url: "fonts/inter-latin-900-normal.woff2", weight: "900" },
  { family: MONO, url: "fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500" },
  { family: MONO, url: "fonts/jetbrains-mono-latin-700-normal.woff2", weight: "700" },
];

// loadFont() holds the render (delayRender) until every face is ready.
export const fontsReady = Promise.all(
  fonts.map((f) => loadFont({ family: f.family, url: staticFile(f.url), weight: f.weight })),
);
