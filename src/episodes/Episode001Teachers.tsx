import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { TeachersScene1 } from "../scenes/teachers/TeachersScene1";
import { TeachersScene2 } from "../scenes/teachers/TeachersScene2";
import { TeachersScene3 } from "../scenes/teachers/TeachersScene3";
import { TeachersScene4 } from "../scenes/teachers/TeachersScene4";
import { TeachersScene5 } from "../scenes/teachers/TeachersScene5";
import { TeachersScene6 } from "../scenes/teachers/TeachersScene6";

export const Episode001Teachers: React.FC = () => {
  return (
    <>
      <Audio
        src={staticFile("audio/background-music.mp3")}
        volume={0.1}
        startFrom={0}
      />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <TeachersScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <TeachersScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <TeachersScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <TeachersScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <TeachersScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <TeachersScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
