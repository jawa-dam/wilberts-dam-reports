import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const FallingStuff: React.FC = () => {
  const frame = useCurrentFrame();
  const items = Array.from({ length: 14 }, (_, i) => {
    const seed = i * 41 + 17;
    const x = (seed * 119) % 1080;
    const speed = 1.2 + (seed % 4) * 0.4;
    const y = -70 + frame * speed + ((seed * 73) % 400);
    const rot = Math.sin(frame * 0.03 + i) * 15;
    const opacity = interpolate(
      y,
      [-70, 200, 1600, 1920],
      [0, 0.25, 0.25, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    const emojis = ["📚", "💸", "🍜", "💳", "📝", "☕", "🎓", "😩"];
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x,
          top: y % 2200 - 200,
          fontSize: 34,
          opacity,
          transform: `rotate(${rot}deg)`,
        }}
      >
        {emojis[i % emojis.length]}
      </div>
    );
  });
  return <>{items}</>;
};

export const CollegeScene1: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [12, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [12, 35], [35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subOpacity = interpolate(frame, [55, 80], [0, 0.6], {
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
            "linear-gradient(180deg, #0a0e1a 0%, #111827 50%, #0a0e1a 100%)",
        }}
      />

      <FallingStuff />

      <div
        style={{
          position: "absolute",
          top: 360,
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
            fontSize: 46,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#8B9DC3",
            lineHeight: 1.4,
          }}
        >
          Textbooks cost
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#FFFFFF",
            lineHeight: 1.2,
            marginTop: 5,
          }}
        >
          HOW much?!
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 680,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: subOpacity,
          padding: "0 60px",
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: "#6B7FA0",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            lineHeight: 1.5,
          }}
        >
          Student loans. Ramen budget.
          <br />
          Part-time jobs that wreck your GPA.
        </div>
      </div>

      <Subtitle
        text="WHAT IF YOUR PHONE COULD PAY YOUR BILLS?"
        startFrame={105}
        fontSize={36}
        color="#8BB8FF"
      />
    </AbsoluteFill>
  );
};
