import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { FIFAScene1 } from "../scenes/fifa/FIFAScene1";
import { FIFAScene2 } from "../scenes/fifa/FIFAScene2";
import { FIFAScene3 } from "../scenes/fifa/FIFAScene3";
import { FIFAScene4 } from "../scenes/fifa/FIFAScene4";
import { FIFAScene5 } from "../scenes/fifa/FIFAScene5";
import { FIFAScene6 } from "../scenes/fifa/FIFAScene6";

export const Episode001FIFA: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <FIFAScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <FIFAScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <FIFAScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <FIFAScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <FIFAScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <FIFAScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
