import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const FallingSupplies: React.FC = () => {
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
      "✏️",
      "📚",
      "🍎",
      "📝",
      "💸",
      "✂️",
      "🖍️",
      "📐",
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

export const TeachersScene1: React.FC = () => {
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
            "linear-gradient(180deg, #0B1D0E 0%, #1B4332 50%, #0B1D0E 100%)",
        }}
      />

      <FallingSupplies />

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
            color: "#A8C5A0",
            lineHeight: 1.4,
          }}
        >
          Teachers spend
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
          THEIR OWN
          <br />
          MONEY
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#A8C5A0",
            lineHeight: 1.4,
            marginTop: 5,
          }}
        >
          on classroom supplies?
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
            color: "#E63946",
            textShadow: "0 0 30px rgba(230,57,70,0.4)",
          }}
        >
          $820/YEAR
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#8BAF88",
            fontFamily: "'Helvetica Neue', sans-serif",
            marginTop: 8,
          }}
        >
          Average out-of-pocket spending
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
            color: "#6B8F68",
            fontFamily: "'Helvetica Neue', sans-serif",
            lineHeight: 1.5,
          }}
        >
          Your wallet shouldn{"’"}t fund the classroom.
          <br />
          What if sharing could earn it back?
        </div>
      </div>

      <Subtitle
        text="STOP SPENDING YOUR PAYCHECK ON SUPPLIES. THERE'S A BETTER WAY."
        startFrame={120}
        fontSize={52}
        color="#E9C46A"
      />
    </AbsoluteFill>
  );
};
