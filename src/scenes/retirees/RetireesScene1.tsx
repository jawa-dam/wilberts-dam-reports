import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const FloatingIcons: React.FC = () => {
  const frame = useCurrentFrame();
  const items = Array.from({ length: 10 }, (_, i) => {
    const seed = i * 37 + 19;
    const x = (seed * 109) % 1080;
    const speed = 0.6 + (seed % 3) * 0.3;
    const y = -60 + frame * speed + ((seed * 71) % 500);
    const sway = Math.sin(frame * 0.02 + i) * 15;
    const opacity = interpolate(
      y,
      [-60, 300, 1600, 1920],
      [0, 0.2, 0.2, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    const emojis = ["📖", "🌿", "☕", "🎣", "🧩", "🌅"];
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x + sway,
          top: y % 2200 - 200,
          fontSize: 32,
          opacity,
        }}
      >
        {emojis[i % emojis.length]}
      </div>
    );
  });
  return <>{items}</>;
};

export const RetireesScene1: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [18, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [18, 45], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subOpacity = interpolate(frame, [65, 90], [0, 0.6], {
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
            "linear-gradient(180deg, #1a1412 0%, #201816 50%, #1a1412 100%)",
        }}
      />

      <FloatingIcons />

      <div
        style={{
          position: "absolute",
          top: 380,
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
            color: "#B8A898",
            lineHeight: 1.4,
          }}
        >
          You didn't retire
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            fontFamily: "'Georgia', serif",
            color: "#F5EDE0",
            lineHeight: 1.3,
            marginTop: 10,
          }}
        >
          to sit still.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 700,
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
            color: "#8B7B6B",
            fontFamily: "'Georgia', serif",
            fontStyle: "italic",
            lineHeight: 1.5,
          }}
        >
          A little extra income.
          <br />
          A lot of extra purpose.
        </div>
      </div>

      <Subtitle
        text="WHAT IF YOUR NEXT CHAPTER CAME WITH A PAYCHECK?"
        startFrame={112}
        fontSize={52}
        color="#D4B896"
      />
    </AbsoluteFill>
  );
};
