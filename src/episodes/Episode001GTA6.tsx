import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { GTA6Scene1 } from "../scenes/gta6/GTA6Scene1";
import { GTA6Scene2 } from "../scenes/gta6/GTA6Scene2";
import { GTA6Scene3 } from "../scenes/gta6/GTA6Scene3";
import { GTA6Scene4 } from "../scenes/gta6/GTA6Scene4";
import { GTA6Scene5 } from "../scenes/gta6/GTA6Scene5";
import { GTA6Scene6 } from "../scenes/gta6/GTA6Scene6";

export const Episode001GTA6: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <GTA6Scene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <GTA6Scene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <GTA6Scene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <GTA6Scene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <GTA6Scene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <GTA6Scene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
