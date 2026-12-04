import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { ConstructionScene1 } from "../scenes/construction/ConstructionScene1";
import { ConstructionScene2 } from "../scenes/construction/ConstructionScene2";
import { ConstructionScene3 } from "../scenes/construction/ConstructionScene3";
import { ConstructionScene4 } from "../scenes/construction/ConstructionScene4";
import { ConstructionScene5 } from "../scenes/construction/ConstructionScene5";
import { ConstructionScene6 } from "../scenes/construction/ConstructionScene6";

export const Episode001Construction: React.FC = () => {
  return (
    <>
      <Audio
        src={staticFile("audio/background-music.mp3")}
        volume={0.1}
        startFrom={0}
      />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <ConstructionScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <ConstructionScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <ConstructionScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <ConstructionScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <ConstructionScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <ConstructionScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
