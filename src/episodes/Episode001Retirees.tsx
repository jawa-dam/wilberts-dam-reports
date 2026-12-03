import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { RetireesScene1 } from "../scenes/retirees/RetireesScene1";
import { RetireesScene2 } from "../scenes/retirees/RetireesScene2";
import { RetireesScene3 } from "../scenes/retirees/RetireesScene3";
import { RetireesScene4 } from "../scenes/retirees/RetireesScene4";
import { RetireesScene5 } from "../scenes/retirees/RetireesScene5";
import { RetireesScene6 } from "../scenes/retirees/RetireesScene6";

export const Episode001Retirees: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <RetireesScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <RetireesScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <RetireesScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <RetireesScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <RetireesScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <RetireesScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
