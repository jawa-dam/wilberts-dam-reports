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
    const speed = 0.5 + (seed % 3) * 0.25;
    const y = -60 + frame * speed + ((seed * 71) % 500);
    const sway = Math.sin(frame * 0.02 + i) * 12;
    const opacity = interpolate(
      y,
      [-60, 300, 1600, 1920],
      [0, 0.18, 0.18, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    const emojis = ["\u{1F396}️", "⭐", "\u{1F6E1}️", "\u{1F985}", "\u{1F3C5}", "\u{1FA96}"];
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

export const VeteransScene1: React.FC = () => {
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
            "linear-gradient(180deg, #0a1628 0%, #0e1e36 50%, #0a1628 100%)",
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
            fontSize: 42,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#8A9BB5",
            lineHeight: 1.4,
          }}
        >
          You served with purpose.
        </div>
        <div
          style={{
            fontSize: 54,
            fontWeight: 700,
            fontFamily: "'Georgia', serif",
            color: "#E8EDF4",
            lineHeight: 1.3,
            marginTop: 10,
          }}
        >
          Why stop now?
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
            fontSize: 27,
            color: "#6B7F99",
            fontFamily: "'Georgia', serif",
            fontStyle: "italic",
            lineHeight: 1.5,
          }}
        >
          A new mission.
          <br />
          On your own terms.
        </div>
      </div>

      <Subtitle
        text="YOUR NEXT MISSION COULD PAY BETTER THAN YOUR LAST ONE."
        startFrame={112}
        fontSize={34}
        color="#B8945A"
      />
    </AbsoluteFill>
  );
};
