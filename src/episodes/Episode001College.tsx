import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { CollegeScene1 } from "../scenes/college/CollegeScene1";
import { CollegeScene2 } from "../scenes/college/CollegeScene2";
import { CollegeScene3 } from "../scenes/college/CollegeScene3";
import { CollegeScene4 } from "../scenes/college/CollegeScene4";
import { CollegeScene5 } from "../scenes/college/CollegeScene5";
import { CollegeScene6 } from "../scenes/college/CollegeScene6";

export const Episode001College: React.FC = () => {
  return (
    <>
      <Audio
        src={staticFile("audio/background-music.mp3")}
        volume={0.1}
        startFrom={0}
      />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <CollegeScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <CollegeScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <CollegeScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <CollegeScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <CollegeScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <CollegeScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
