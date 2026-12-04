import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { WarehouseScene1 } from "../scenes/warehouse/WarehouseScene1";
import { WarehouseScene2 } from "../scenes/warehouse/WarehouseScene2";
import { WarehouseScene3 } from "../scenes/warehouse/WarehouseScene3";
import { WarehouseScene4 } from "../scenes/warehouse/WarehouseScene4";
import { WarehouseScene5 } from "../scenes/warehouse/WarehouseScene5";
import { WarehouseScene6 } from "../scenes/warehouse/WarehouseScene6";

export const Episode001Warehouse: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <WarehouseScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <WarehouseScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <WarehouseScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <WarehouseScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <WarehouseScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <WarehouseScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
