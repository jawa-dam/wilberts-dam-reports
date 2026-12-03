import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { VeteransScene1 } from "../scenes/veterans/VeteransScene1";
import { VeteransScene2 } from "../scenes/veterans/VeteransScene2";
import { VeteransScene3 } from "../scenes/veterans/VeteransScene3";
import { VeteransScene4 } from "../scenes/veterans/VeteransScene4";
import { VeteransScene5 } from "../scenes/veterans/VeteransScene5";
import { VeteransScene6 } from "../scenes/veterans/VeteransScene6";

export const Episode001Veterans: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <VeteransScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <VeteransScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <VeteransScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <VeteransScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <VeteransScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <VeteransScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
