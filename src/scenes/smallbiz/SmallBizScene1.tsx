import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const ReceiptTicker: React.FC = () => {
  const frame = useCurrentFrame();
  const items = Array.from({ length: 10 }, (_, i) => {
    const seed = i * 37 + 11;
    const x = (seed * 127) % 1080;
    const speed = 1 + (seed % 4) * 0.4;
    const y = -80 + frame * speed + ((seed * 59) % 400);
    const rot = Math.sin(frame * 0.02 + i) * 12;
    const opacity = interpolate(
      y,
      [-80, 200, 1600, 1920],
      [0, 0.2, 0.2, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    const emojis = ["🧾", "📊", "💳", "📦", "🏪"];
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x,
          top: y % 2200 - 200,
          fontSize: 36,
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

export const SmallBizScene1: React.FC = () => {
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
            "linear-gradient(180deg, #0a1628 0%, #0f1d30 50%, #0a1628 100%)",
        }}
      />

      <ReceiptTicker />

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
            fontSize: 64,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#8BA4BE",
            lineHeight: 1.4,
          }}
        >
          Running a small business
        </div>
        <div
          style={{
            fontSize: 78,
            fontWeight: 700,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#E8F0F8",
            lineHeight: 1.3,
            marginTop: 10,
          }}
        >
          is hard enough.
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
            fontSize: 42,
            color: "#6B8099",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            lineHeight: 1.5,
          }}
        >
          Tight margins. Long hours.
          <br />
          Every dollar counts.
        </div>
      </div>

      <Subtitle
        text="WHAT IF THERE WAS A WAY TO ADD REVENUE WITHOUT ADDING OVERHEAD?"
        startFrame={110}
        fontSize={52}
        color="#A0C4E8"
      />
    </AbsoluteFill>
  );
};
