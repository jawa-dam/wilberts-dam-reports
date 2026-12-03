import React from "react";
import { Series, Audio, staticFile } from "remotion";
import { FreelancersScene1 } from "../scenes/freelancers/FreelancersScene1";
import { FreelancersScene2 } from "../scenes/freelancers/FreelancersScene2";
import { FreelancersScene3 } from "../scenes/freelancers/FreelancersScene3";
import { FreelancersScene4 } from "../scenes/freelancers/FreelancersScene4";
import { FreelancersScene5 } from "../scenes/freelancers/FreelancersScene5";
import { FreelancersScene6 } from "../scenes/freelancers/FreelancersScene6";

export const Episode001Freelancers: React.FC = () => {
  return (
    <>
      <Audio src={staticFile("audio/background-music.mp3")} volume={0.1} startFrom={0} />
      <Series>
        <Series.Sequence durationInFrames={180}>
          <FreelancersScene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <FreelancersScene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <FreelancersScene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <FreelancersScene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <FreelancersScene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <FreelancersScene6 />
        </Series.Sequence>
      </Series>
    </>
  );
};
