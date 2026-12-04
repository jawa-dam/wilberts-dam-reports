import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const FallingResumes: React.FC = () => {
  const frame = useCurrentFrame();
  const items = Array.from({ length: 12 }, (_, i) => {
    const seed = i * 31 + 7;
    const x = (seed * 137) % 1080;
    const speed = 1.5 + (seed % 5) * 0.5;
    const y = -100 + frame * speed + ((seed * 73) % 300);
    const rot = Math.sin(frame * 0.03 + i) * 20;
    const opacity = interpolate(
      y,
      [-100, 200, 1600, 1920],
      [0, 0.3, 0.3, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x,
          top: y % 2200 - 200,
          fontSize: 40,
          opacity,
          transform: `rotate(${rot}deg)`,
          filter: "grayscale(0.8)",
        }}
      >
        📄
      </div>
    );
  });
  return <>{items}</>;
};

const ClockTicking: React.FC = () => {
  const frame = useCurrentFrame();
  const swing = Math.sin(frame * 0.08) * 15;
  const opacity = interpolate(frame, [0, 30], [0, 0.7], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 200,
        left: "50%",
        transform: `translateX(-50%) rotate(${swing}deg)`,
        fontSize: 120,
        opacity,
        filter: "drop-shadow(0 0 20px rgba(150,100,200,0.3))",
      }}
    >
      ⏰
    </div>
  );
};

export const WonderlandScene1: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [20, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [20, 50], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const fadeToWonder = interpolate(frame, [140, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg,
            hsl(240, 20%, ${8 + fadeToWonder * 5}%) 0%,
            hsl(260, 25%, ${6 + fadeToWonder * 8}%) 50%,
            hsl(230, 20%, ${5 + fadeToWonder * 5}%) 100%)`,
        }}
      />

      <FallingResumes />
      <ClockTicking />

      <div
        style={{
          position: "absolute",
          top: 400,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          padding: "0 60px",
        }}
      >
        <div
          style={{
            fontSize: 68,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#C8B8D8",
            lineHeight: 1.5,
            letterSpacing: 2,
          }}
        >
          Tired of sending
        </div>
        <div
          style={{
            fontSize: 82,
            fontWeight: 700,
            fontFamily: "'Georgia', serif",
            color: "#E8D8F8",
            lineHeight: 1.3,
            marginTop: 10,
          }}
        >
          résumés into
          <br />
          the void?
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 750,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: interpolate(frame, [70, 100], [0, 0.6], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            fontSize: 44,
            color: "#9988AA",
            fontFamily: "'Georgia', serif",
            fontStyle: "italic",
          }}
        >
          No callbacks. No offers.
          <br />
          Bills don't wait.
        </div>
      </div>

      <Subtitle
        text="WHAT IF THERE WAS ANOTHER WAY?"
        startFrame={110}
        fontSize={54}
        color="#D8C8E8"
      />
    </AbsoluteFill>
  );
};
