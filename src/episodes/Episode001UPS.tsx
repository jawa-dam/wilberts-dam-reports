import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { UPSScene1 } from "../scenes/ups/UPSScene1";
import { UPSScene2 } from "../scenes/ups/UPSScene2";
import { UPSScene3 } from "../scenes/ups/UPSScene3";
import { UPSScene4 } from "../scenes/ups/UPSScene4";
import { UPSScene5 } from "../scenes/ups/UPSScene5";
import { UPSScene6 } from "../scenes/ups/UPSScene6";

export const Episode001UPS: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <UPSScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <UPSScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <UPSScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <UPSScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <UPSScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <UPSScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
