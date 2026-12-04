import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { NursesScene1 } from "../scenes/nurses/NursesScene1";
import { NursesScene2 } from "../scenes/nurses/NursesScene2";
import { NursesScene3 } from "../scenes/nurses/NursesScene3";
import { NursesScene4 } from "../scenes/nurses/NursesScene4";
import { NursesScene5 } from "../scenes/nurses/NursesScene5";
import { NursesScene6 } from "../scenes/nurses/NursesScene6";

export const Episode001Nurses: React.FC = () => {
  return (
    <>
      <Audio
        src={staticFile("audio/background-music.mp3")}
        volume={0.1}
        startFrom={0}
      />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <NursesScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <NursesScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <NursesScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <NursesScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <NursesScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <NursesScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
