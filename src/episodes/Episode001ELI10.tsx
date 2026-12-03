import { AbsoluteFill, Series, Audio, staticFile } from "remotion";
import { ELI10Scene1 } from "../scenes/eli10/ELI10Scene1";
import { ELI10Scene2 } from "../scenes/eli10/ELI10Scene2";
import { ELI10Scene3 } from "../scenes/eli10/ELI10Scene3";
import { ELI10Scene4 } from "../scenes/eli10/ELI10Scene4";
import { ELI10Scene5 } from "../scenes/eli10/ELI10Scene5";
import { ELI10Scene6 } from "../scenes/eli10/ELI10Scene6";

export const Episode001ELI10: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a1a" }}>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.12} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <ELI10Scene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <ELI10Scene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <ELI10Scene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <ELI10Scene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <ELI10Scene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <ELI10Scene6 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
