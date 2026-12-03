import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { SmallBizScene1 } from "../scenes/smallbiz/SmallBizScene1";
import { SmallBizScene2 } from "../scenes/smallbiz/SmallBizScene2";
import { SmallBizScene3 } from "../scenes/smallbiz/SmallBizScene3";
import { SmallBizScene4 } from "../scenes/smallbiz/SmallBizScene4";
import { SmallBizScene5 } from "../scenes/smallbiz/SmallBizScene5";
import { SmallBizScene6 } from "../scenes/smallbiz/SmallBizScene6";

export const Episode001SmallBiz: React.FC = () => {
  return (
    <>
      <Audio
        src={staticFile("audio/background-music.mp3")}
        volume={0.1}
        startFrom={0}
      />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <SmallBizScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <SmallBizScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <SmallBizScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <SmallBizScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <SmallBizScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <SmallBizScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
