import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { C, fontsReady } from "./theme";
import { Bolt, Flash, Grain, useShake } from "./fx";
import { Captions } from "./Captions";
import { Hook } from "./Hook";
import { Candle, START as CANDLE } from "./Candle";
import { Absorption, START as ABS } from "./Absorption";
import { Cta } from "./Cta";
import { at } from "./theme";

void fontsReady;

// 960 frames @ 60 fps (16 s). Scene cuts land on the voice-over: hook → candle → absorption → CTA.
export const CTA = 870;
const STRIKES = [0, CANDLE, at("Déséquilibre"), ABS, at("Absorption"), CTA];

export const FootprintTikTok: React.FC = () => {
  const shake = useShake([...STRIKES, at("delta"), at("frappent"), at("fort")]);
  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <AbsoluteFill style={{ translate: shake }}>
        <Sequence durationInFrames={CANDLE} name="Hook">
          <Hook />
        </Sequence>
        <Sequence from={CANDLE} durationInFrames={ABS - CANDLE} name="Footprint candle">
          <Candle />
        </Sequence>
        <Sequence from={ABS} durationInFrames={CTA - ABS} name="Absorption">
          <Absorption />
        </Sequence>
        <Sequence from={CTA} name="CTA">
          <Cta />
        </Sequence>
        <Captions from={CANDLE} to={CTA} />
      </AbsoluteFill>
      <Bolt from={[860, -40]} to={[700, 1250]} seed="hook" start={0} life={10} />
      <Bolt from={[200, -40]} to={[520, 900]} seed="cut1" start={CANDLE} />
      <Bolt from={[980, -40]} to={[760, 560]} seed="imb" start={at("Déséquilibre")} life={7} />
      <Bolt from={[540, -40]} to={[460, 1000]} seed="abs" start={at("Absorption")} life={10} />
      <Bolt from={[880, -40]} to={[720, 1300]} seed="cta" start={CTA} />
      {STRIKES.map((s) => (
        <Flash key={s} at={s} strength={s === 0 || s === CTA ? 1 : 0.6} />
      ))}
      <Grain />
      <Audio src={staticFile("footprint/audio.wav")} name="VO + SFX" />
    </AbsoluteFill>
  );
};
