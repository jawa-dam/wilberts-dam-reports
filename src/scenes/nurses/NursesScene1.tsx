import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const FallingItems: React.FC = () => {
  const frame = useCurrentFrame();
  const items = Array.from({ length: 14 }, (_, i) => {
    const seed = i * 41 + 17;
    const x = (seed * 119) % 1080;
    const speed = 1 + (seed % 4) * 0.3;
    const y = -70 + frame * speed + ((seed * 73) % 400);
    const rot = Math.sin(frame * 0.03 + i) * 15;
    const opacity = interpolate(
      y,
      [-70, 200, 1600, 1920],
      [0, 0.2, 0.2, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    const emojis = [
      "🩺",
      "💉",
      "🏥",
      "❤️‍🩹",
      "💨",
      "🩺",
      "⏰",
      "💪",
    ];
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

export const NursesScene1: React.FC = () => {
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

  const statOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const statScale = interpolate(frame, [50, 70], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subOpacity = interpolate(frame, [85, 105], [0, 0.6], {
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
            "linear-gradient(180deg, #042F2E 0%, #0D3D3B 50%, #042F2E 100%)",
        }}
      />

      <FallingItems />

      <div
        style={{
          position: "absolute",
          top: 320,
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
            fontSize: 44,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#6EE7B7",
            lineHeight: 1.4,
          }}
        >
          12-hour shifts.
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 900,
            fontFamily: "'Georgia', serif",
            color: "#FFFFFF",
            lineHeight: 1.2,
            marginTop: 5,
          }}
        >
          MANDATORY
          <br />
          OVERTIME.
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#6EE7B7",
            lineHeight: 1.4,
            marginTop: 5,
          }}
        >
          And STILL underpaid?
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 680,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: statOpacity,
          transform: `scale(${statScale})`,
        }}
      >
        <div
          style={{
            fontSize: 90,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#F87171",
            textShadow: "0 0 30px rgba(248,113,113,0.4)",
          }}
        >
          62% BURNOUT
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#6EE7B7",
            fontFamily: "'Helvetica Neue', sans-serif",
            marginTop: 8,
          }}
        >
          Nurses reporting burnout nationwide
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 870,
          left: 60,
          right: 60,
          textAlign: "center",
          opacity: subOpacity,
        }}
      >
        <div
          style={{
            fontSize: 32,
            color: "#5AA89E",
            fontFamily: "'Helvetica Neue', sans-serif",
            lineHeight: 1.5,
          }}
        >
          You save lives every shift.
          <br />
          Who{"’"}s saving your bank account?
        </div>
      </div>

      <Subtitle
        text="STOP RUNNING ON EMPTY. YOUR SKILLS DESERVE MORE THAN A PAYCHECK."
        startFrame={120}
        fontSize={52}
        color="#5EEAD4"
      />
    </AbsoluteFill>
  );
};
