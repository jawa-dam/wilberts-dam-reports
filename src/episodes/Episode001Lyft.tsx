import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { LyftScene1 } from "../scenes/lyft/LyftScene1";
import { LyftScene2 } from "../scenes/lyft/LyftScene2";
import { LyftScene3 } from "../scenes/lyft/LyftScene3";
import { LyftScene4 } from "../scenes/lyft/LyftScene4";
import { LyftScene5 } from "../scenes/lyft/LyftScene5";
import { LyftScene6 } from "../scenes/lyft/LyftScene6";

export const Episode001Lyft: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <LyftScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <LyftScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <LyftScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <LyftScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <LyftScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <LyftScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
