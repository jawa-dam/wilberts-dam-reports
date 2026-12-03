import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { ParentsScene1 } from "../scenes/parents/ParentsScene1";
import { ParentsScene2 } from "../scenes/parents/ParentsScene2";
import { ParentsScene3 } from "../scenes/parents/ParentsScene3";
import { ParentsScene4 } from "../scenes/parents/ParentsScene4";
import { ParentsScene5 } from "../scenes/parents/ParentsScene5";
import { ParentsScene6 } from "../scenes/parents/ParentsScene6";

export const Episode001Parents: React.FC = () => {
  return (
    <>
      <Audio
        src={staticFile("audio/background-music.mp3")}
        volume={0.1}
        startFrom={0}
      />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <ParentsScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <ParentsScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <ParentsScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <ParentsScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <ParentsScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <ParentsScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
