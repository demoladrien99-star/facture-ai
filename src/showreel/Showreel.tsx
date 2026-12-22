import { Audio } from "@remotion/media";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, staticFile } from "remotion";
import { C, fontsReady } from "./theme";
import { CutFlash, Grain, Hud, Vignette } from "./Overlays";
import { Intro } from "./scenes/Intro";
import { Kinetic } from "./scenes/Kinetic";
import { Morph } from "./scenes/Morph";
import { Grid } from "./scenes/Grid";
import { Flow } from "./scenes/Flow";
import { Outro } from "./scenes/Outro";

void fontsReady;

export type ShowreelProps = { readonly motionBlur: boolean };

// 900 frames = 30 beats at 120 BPM. Scene lengths (in beats): 5 · 6 · 5 · 5 · 4 · 5.
const Scenes: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Intro" durationInFrames={150}>
      <Intro />
    </TransitionSeries.Sequence>
    <TransitionSeries.Overlay durationInFrames={16}>
      <CutFlash />
    </TransitionSeries.Overlay>
    <TransitionSeries.Sequence name="Kinetic type" durationInFrames={180}>
      <Kinetic />
    </TransitionSeries.Sequence>
    <TransitionSeries.Overlay durationInFrames={16}>
      <CutFlash />
    </TransitionSeries.Overlay>
    <TransitionSeries.Sequence name="Shape morph" durationInFrames={150}>
      <Morph />
    </TransitionSeries.Sequence>
    <TransitionSeries.Overlay durationInFrames={16}>
      <CutFlash />
    </TransitionSeries.Overlay>
    <TransitionSeries.Sequence name="3D grid" durationInFrames={150}>
      <Grid />
    </TransitionSeries.Sequence>
    <TransitionSeries.Overlay durationInFrames={16}>
      <CutFlash />
    </TransitionSeries.Overlay>
    <TransitionSeries.Sequence name="Flow field" durationInFrames={120}>
      <Flow />
    </TransitionSeries.Sequence>
    <TransitionSeries.Overlay durationInFrames={16}>
      <CutFlash />
    </TransitionSeries.Overlay>
    <TransitionSeries.Sequence name="Outro" durationInFrames={150}>
      <Outro />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

export const Showreel: React.FC<ShowreelProps> = ({ motionBlur }) => (
  <AbsoluteFill style={{ backgroundColor: C.ink }}>
    {motionBlur ? (
      <CameraMotionBlur shutterAngle={180} samples={6}>
        <Scenes />
      </CameraMotionBlur>
    ) : (
      <Scenes />
    )}
    <Vignette />
    <Grain />
    <Hud />
    <Audio src={staticFile("showreel/music.wav")} name="Soundtrack" />
  </AbsoluteFill>
);
