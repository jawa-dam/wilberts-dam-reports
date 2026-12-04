import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { RetailScene1 } from "../scenes/retail/RetailScene1";
import { RetailScene2 } from "../scenes/retail/RetailScene2";
import { RetailScene3 } from "../scenes/retail/RetailScene3";
import { RetailScene4 } from "../scenes/retail/RetailScene4";
import { RetailScene5 } from "../scenes/retail/RetailScene5";
import { RetailScene6 } from "../scenes/retail/RetailScene6";

export const Episode001Retail: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <RetailScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <RetailScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <RetailScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <RetailScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <RetailScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <RetailScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
