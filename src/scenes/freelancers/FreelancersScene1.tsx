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
    const speed = 0.55 + (seed % 3) * 0.28;
    const y = -60 + frame * speed + ((seed * 71) % 500);
    const sway = Math.sin(frame * 0.02 + i) * 14;
    const opacity = interpolate(
      y,
      [-60, 300, 1600, 1920],
      [0, 0.2, 0.2, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    const emojis = ["\u{1F4BB}", "\u{1F3A8}", "\u{1F4F1}", "✏️", "\u{1F3AF}", "☕"];
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x + sway,
          top: y % 2200 - 200,
          fontSize: 30,
          opacity,
        }}
      >
        {emojis[i % emojis.length]}
      </div>
    );
  });
  return <>{items}</>;
};

export const FreelancersScene1: React.FC = () => {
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
            "linear-gradient(180deg, #12111e 0%, #181726 50%, #12111e 100%)",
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
            fontSize: 56,
            fontWeight: 300,
            color: "#9B8EC4",
            lineHeight: 1.4,
          }}
        >
          Clients dry up.
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#EDE8F5",
            lineHeight: 1.3,
            marginTop: 10,
          }}
        >
          Income shouldn{"'"}t.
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
            fontSize: 36,
            color: "#6E6594",
            fontStyle: "italic",
            lineHeight: 1.5,
          }}
        >
          A revenue stream that works
          <br />
          while you work on everything else.
        </div>
      </div>

      <Subtitle
        text="WHAT IF YOUR NEXT GIG PAID YOU FOREVER?"
        startFrame={112}
        fontSize={44}
        color="#56C8C8"
      />
    </AbsoluteFill>
  );
};
