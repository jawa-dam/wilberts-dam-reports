import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { RestaurantScene1 } from "../scenes/restaurant/RestaurantScene1";
import { RestaurantScene2 } from "../scenes/restaurant/RestaurantScene2";
import { RestaurantScene3 } from "../scenes/restaurant/RestaurantScene3";
import { RestaurantScene4 } from "../scenes/restaurant/RestaurantScene4";
import { RestaurantScene5 } from "../scenes/restaurant/RestaurantScene5";
import { RestaurantScene6 } from "../scenes/restaurant/RestaurantScene6";

export const Episode001Restaurant: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <RestaurantScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <RestaurantScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <RestaurantScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <RestaurantScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <RestaurantScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <RestaurantScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
