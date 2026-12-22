import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, WORDS } from "./theme";
import { springy } from "./ease";

// Phrases shown as TikTok captions; the spoken word lights up white.
const GROUPS: [number, number][] = [
  [4, 9], [9, 14], [14, 18], [18, 23], [23, 32], [32, 33],
];

export const Captions: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const t = f / fps;
  const g = GROUPS.find(([a, b], i) => t >= WORDS[a].start - 0.05 && (i === GROUPS.length - 1 || t < WORDS[GROUPS[i + 1][0]].start - 0.05) && b > a);
  if (!g) return null;
  const words = WORDS.slice(g[0], g[1]);
  return (
    <div style={{ position: "absolute", left: 90, right: 150, top: 1460, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 18px" }}>
      {words.map((w, i) => {
        const on = t >= w.start;
        const s = springy(f, Math.round(w.start * fps), 0.5, 0.5);
        return (
          <span
            key={i}
            style={{
              fontFamily: FONT,
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: 58,
              textTransform: "uppercase",
              color: on ? C.white : C.dim,
              scale: String(on ? 0.85 + 0.15 * s : 0.85),
              display: "inline-block",
              textShadow: on ? "0 0 24px rgba(255,255,255,.35)" : undefined,
            }}
          >
            {w.text.replace(/[.,:?]/g, "").trim()}
          </span>
        );
      })}
    </div>
  );
};
