import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { TruckersScene1 } from "../scenes/truckers/TruckersScene1";
import { TruckersScene2 } from "../scenes/truckers/TruckersScene2";
import { TruckersScene3 } from "../scenes/truckers/TruckersScene3";
import { TruckersScene4 } from "../scenes/truckers/TruckersScene4";
import { TruckersScene5 } from "../scenes/truckers/TruckersScene5";
import { TruckersScene6 } from "../scenes/truckers/TruckersScene6";

export const Episode001Truckers: React.FC = () => {
  return (
    <>
      <Audio
        src={staticFile("audio/background-music.mp3")}
        volume={0.1}
        startFrom={0}
      />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <TruckersScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <TruckersScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <TruckersScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <TruckersScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <TruckersScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <TruckersScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
