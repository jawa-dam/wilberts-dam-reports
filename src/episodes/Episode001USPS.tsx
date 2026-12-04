import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { USPSScene1 } from "../scenes/usps/USPSScene1";
import { USPSScene2 } from "../scenes/usps/USPSScene2";
import { USPSScene3 } from "../scenes/usps/USPSScene3";
import { USPSScene4 } from "../scenes/usps/USPSScene4";
import { USPSScene5 } from "../scenes/usps/USPSScene5";
import { USPSScene6 } from "../scenes/usps/USPSScene6";

export const Episode001USPS: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <USPSScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <USPSScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <USPSScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <USPSScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <USPSScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <USPSScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
