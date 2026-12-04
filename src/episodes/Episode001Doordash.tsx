import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { DoordashScene1 } from "../scenes/doordash/DoordashScene1";
import { DoordashScene2 } from "../scenes/doordash/DoordashScene2";
import { DoordashScene3 } from "../scenes/doordash/DoordashScene3";
import { DoordashScene4 } from "../scenes/doordash/DoordashScene4";
import { DoordashScene5 } from "../scenes/doordash/DoordashScene5";
import { DoordashScene6 } from "../scenes/doordash/DoordashScene6";

export const Episode001Doordash: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <DoordashScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <DoordashScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <DoordashScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <DoordashScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <DoordashScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <DoordashScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
