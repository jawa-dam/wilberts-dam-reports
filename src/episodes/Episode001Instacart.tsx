import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { InstacartScene1 } from "../scenes/instacart/InstacartScene1";
import { InstacartScene2 } from "../scenes/instacart/InstacartScene2";
import { InstacartScene3 } from "../scenes/instacart/InstacartScene3";
import { InstacartScene4 } from "../scenes/instacart/InstacartScene4";
import { InstacartScene5 } from "../scenes/instacart/InstacartScene5";
import { InstacartScene6 } from "../scenes/instacart/InstacartScene6";

export const Episode001Instacart: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <InstacartScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <InstacartScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <InstacartScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <InstacartScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <InstacartScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <InstacartScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
