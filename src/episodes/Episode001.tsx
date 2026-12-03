import { AbsoluteFill, Series, Audio, staticFile } from "remotion";
import { Scene1CreatorEmergency } from "../scenes/Scene1CreatorEmergency";
import { Scene2UnpaidContent } from "../scenes/Scene2UnpaidContent";
import { Scene3TheSolution } from "../scenes/Scene3TheSolution";
import { Scene4FiftyPercent } from "../scenes/Scene4FiftyPercent";
import { Scene5CreatorRoast } from "../scenes/Scene5CreatorRoast";
import { Scene6DamFinale } from "../scenes/Scene6DamFinale";

export const Episode001: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a1a" }}>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.15} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <Scene1CreatorEmergency />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <Scene2UnpaidContent />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <Scene3TheSolution />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <Scene4FiftyPercent />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <Scene5CreatorRoast />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <Scene6DamFinale />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
