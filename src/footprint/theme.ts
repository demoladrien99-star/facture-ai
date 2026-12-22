import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Art direction from the cover: pure black, white line art, Poppins italic, greys for hierarchy.
export const C = { black: "#000000", white: "#FFFFFF", grey: "#9A9A9A", dim: "#4A4A4A" };
export const FONT = "Poppins";

export const fontsReady = Promise.all(
  [
    ["300", "italic", "poppins-latin-300-italic.woff2"],
    ["400", "italic", "poppins-latin-400-italic.woff2"],
    ["500", "italic", "poppins-latin-500-italic.woff2"],
    ["600", "italic", "poppins-latin-600-italic.woff2"],
    ["500", "normal", "poppins-latin-500-normal.woff2"],
  ].map(([weight, style, file]) => loadFont({ family: FONT, url: staticFile(`fonts/${file}`), weight, style })),
);

// ElevenLabs voice-over is played 8 % faster (atempo=1.08), so its word timestamps are divided by TEMPO.
export const TEMPO = 1.08;
const RAW: [string, number, number][] = [
  ["Le", 0.12, 0.16], ["footprint,", 0.24, 0.92], ["expliqué", 1.04, 1.52], ["simplement.", 1.6, 2.12],
  ["À", 2.8, 2.88], ["gauche :", 2.96, 3.56], ["les", 3.6, 3.68], ["vendeurs", 3.76, 4.08], ["agressifs.", 4.16, 4.96],
  ["À", 5.12, 5.2], ["droite :", 5.28, 5.97], ["les", 6.03, 6.08], ["acheteurs", 6.16, 6.48], ["agressifs.", 6.56, 7.16],
  ["La", 7.64, 7.68], ["différence ?", 7.76, 8.59], ["Le", 8.61, 8.64], ["delta.", 8.72, 9.16],
  ["Un", 9.76, 9.84], ["camp", 9.96, 10.08], ["écrase", 10.16, 10.48], ["l'autre ?", 10.53, 11.16], ["Déséquilibre.", 11.2, 12.08],
  ["Ils", 12.32, 12.4], ["frappent", 12.48, 12.72], ["fort,", 12.88, 13.12], ["mais", 13.16, 13.24], ["le", 13.28, 13.32],
  ["prix", 13.36, 13.52], ["ne", 13.56, 13.6], ["bouge", 13.68, 13.84], ["plus ?", 13.96, 14.56], ["Absorption.", 14.64, 15.2],
  ["Abonne-toi.", 15.76, 16.56],
];
export const WORDS = RAW.map(([text, s, e]) => ({ text, start: s / TEMPO, end: e / TEMPO }));
/** Frame at which the n-th occurrence of a word starts (60 fps). */
export const at = (word: string, nth = 0, fps = 60) =>
  Math.round(WORDS.filter((w) => w.text.startsWith(word))[nth].start * fps);
