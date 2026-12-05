import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { NFLScene1 } from "../scenes/nfl/NFLScene1";
import { NFLScene2 } from "../scenes/nfl/NFLScene2";
import { NFLScene3 } from "../scenes/nfl/NFLScene3";
import { NFLScene4 } from "../scenes/nfl/NFLScene4";
import { NFLScene5 } from "../scenes/nfl/NFLScene5";
import { NFLScene6 } from "../scenes/nfl/NFLScene6";

export const Episode001NFL: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <NFLScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <NFLScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <NFLScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <NFLScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <NFLScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <NFLScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
