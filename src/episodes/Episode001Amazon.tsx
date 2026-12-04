import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { AmazonScene1 } from "../scenes/amazon/AmazonScene1";
import { AmazonScene2 } from "../scenes/amazon/AmazonScene2";
import { AmazonScene3 } from "../scenes/amazon/AmazonScene3";
import { AmazonScene4 } from "../scenes/amazon/AmazonScene4";
import { AmazonScene5 } from "../scenes/amazon/AmazonScene5";
import { AmazonScene6 } from "../scenes/amazon/AmazonScene6";

export const Episode001Amazon: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <AmazonScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <AmazonScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <AmazonScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <AmazonScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <AmazonScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <AmazonScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
