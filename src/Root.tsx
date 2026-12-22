import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Showreel } from "./showreel/Showreel";
import { FootprintTikTok } from "./footprint/FootprintTikTok";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Showreel"
        component={Showreel}
        durationInFrames={900}
        fps={60}
        width={1920}
        height={1080}
        defaultProps={{ motionBlur: true }}
      />
      <Composition
        id="FootprintTikTok"
        component={FootprintTikTok}
        durationInFrames={960}
        fps={60}
        width={1080}
        height={1920}
      />
      <Folder name="Examples">
        <Composition
          id="HelloWorld"
          component={HelloWorld}
          durationInFrames={90}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
    </>
  );
};
