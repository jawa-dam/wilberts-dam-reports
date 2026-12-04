import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { FedExScene1 } from "../scenes/fedex/FedExScene1";
import { FedExScene2 } from "../scenes/fedex/FedExScene2";
import { FedExScene3 } from "../scenes/fedex/FedExScene3";
import { FedExScene4 } from "../scenes/fedex/FedExScene4";
import { FedExScene5 } from "../scenes/fedex/FedExScene5";
import { FedExScene6 } from "../scenes/fedex/FedExScene6";

export const Episode001FedEx: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <FedExScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <FedExScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <FedExScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <FedExScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <FedExScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <FedExScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
