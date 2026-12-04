import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { UberScene1 } from "../scenes/uber/UberScene1";
import { UberScene2 } from "../scenes/uber/UberScene2";
import { UberScene3 } from "../scenes/uber/UberScene3";
import { UberScene4 } from "../scenes/uber/UberScene4";
import { UberScene5 } from "../scenes/uber/UberScene5";
import { UberScene6 } from "../scenes/uber/UberScene6";

export const Episode001Uber: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <UberScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <UberScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <UberScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <UberScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <UberScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <UberScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
