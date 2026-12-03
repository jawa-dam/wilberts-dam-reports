import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const FloatingEmojis: React.FC = () => {
  const frame = useCurrentFrame();
  const items = Array.from({ length: 14 }, (_, i) => {
    const seed = i * 43 + 13;
    const x = (seed * 113) % 1080;
    const speed = 0.8 + (seed % 4) * 0.3;
    const y = -60 + frame * speed + ((seed * 67) % 500);
    const sway = Math.sin(frame * 0.025 + i) * 20;
    const opacity = interpolate(
      y,
      [-60, 200, 1600, 1920],
      [0, 0.25, 0.25, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    const emojis = ["🧸", "🍼", "📚", "🧹", "🍳", "🧺", "🎒", "🩹"];
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x + sway,
          top: y % 2200 - 200,
          fontSize: 34,
          opacity,
        }}
      >
        {emojis[i % emojis.length]}
      </div>
    );
  });
  return <>{items}</>;
};

export const ParentsScene1: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [15, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [15, 40], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subOpacity = interpolate(frame, [60, 85], [0, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #1a1210 0%, #2a1a18 50%, #1a1210 100%)",
        }}
      />

      <FloatingEmojis />

      <div
        style={{
          position: "absolute",
          top: 370,
          left: 0,
          right: 0,
          textAlign: "center",
          padding: "0 50px",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 62,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#D4A88C",
            lineHeight: 1.4,
          }}
        >
          You already run
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            fontFamily: "'Georgia', serif",
            color: "#FFF0E6",
            lineHeight: 1.3,
            marginTop: 10,
          }}
        >
          the hardest
          <br />
          business there is.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 720,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: subOpacity,
          padding: "0 60px",
        }}
      >
        <div
          style={{
            fontSize: 40,
            color: "#A08878",
            fontFamily: "'Georgia', serif",
            fontStyle: "italic",
            lineHeight: 1.5,
          }}
        >
          Breakfast. School run. Laundry.
          <br />
          Repeat. You deserve more.
        </div>
      </div>

      <Subtitle
        text="WHAT IF YOU COULD EARN MONEY WITHOUT MISSING A SINGLE MOMENT?"
        startFrame={110}
        fontSize={52}
        color="#F0C8A8"
      />
    </AbsoluteFill>
  );
};
