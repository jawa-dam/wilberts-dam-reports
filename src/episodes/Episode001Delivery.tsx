import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { DeliveryScene1 } from "../scenes/delivery/DeliveryScene1";
import { DeliveryScene2 } from "../scenes/delivery/DeliveryScene2";
import { DeliveryScene3 } from "../scenes/delivery/DeliveryScene3";
import { DeliveryScene4 } from "../scenes/delivery/DeliveryScene4";
import { DeliveryScene5 } from "../scenes/delivery/DeliveryScene5";
import { DeliveryScene6 } from "../scenes/delivery/DeliveryScene6";

export const Episode001Delivery: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <DeliveryScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <DeliveryScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <DeliveryScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <DeliveryScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <DeliveryScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <DeliveryScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
