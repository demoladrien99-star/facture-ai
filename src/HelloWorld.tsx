import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Smoke-test composition: a spring-in title, useful to check the toolchain renders.
export const HelloWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0b0f", justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          color: "white",
          fontFamily: "sans-serif",
          fontSize: 140,
          fontWeight: 800,
          transform: `translateY(${interpolate(enter, [0, 1], [80, 0])}px) scale(${enter})`,
          opacity: enter,
        }}
      >
        Remotion is ready
      </div>
    </AbsoluteFill>
  );
};
