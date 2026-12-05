import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { NBAScene1 } from "../scenes/nba/NBAScene1";
import { NBAScene2 } from "../scenes/nba/NBAScene2";
import { NBAScene3 } from "../scenes/nba/NBAScene3";
import { NBAScene4 } from "../scenes/nba/NBAScene4";
import { NBAScene5 } from "../scenes/nba/NBAScene5";
import { NBAScene6 } from "../scenes/nba/NBAScene6";

export const Episode001NBA: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <NBAScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <NBAScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <NBAScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <NBAScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <NBAScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <NBAScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
