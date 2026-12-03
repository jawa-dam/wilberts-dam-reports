import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { WonderlandScene1 } from "../scenes/wonderland/WonderlandScene1";
import { WonderlandScene2 } from "../scenes/wonderland/WonderlandScene2";
import { WonderlandScene3 } from "../scenes/wonderland/WonderlandScene3";
import { WonderlandScene4 } from "../scenes/wonderland/WonderlandScene4";
import { WonderlandScene5 } from "../scenes/wonderland/WonderlandScene5";
import { WonderlandScene6 } from "../scenes/wonderland/WonderlandScene6";

export const Episode001Wonderland: React.FC = () => {
  return (
    <>
      <Audio
        src={staticFile("audio/background-music.mp3")}
        volume={0.1}
        startFrom={0}
      />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <WonderlandScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <WonderlandScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <WonderlandScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <WonderlandScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <WonderlandScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <WonderlandScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
