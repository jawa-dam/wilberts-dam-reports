import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const GroceryParticles: React.FC = () => {
  const frame = useCurrentFrame();
  const dots = Array.from({ length: 16 }, (_, i) => {
    const seed = i * 67 + 41;
    const baseX = (seed * 79) % 1080;
    const baseY = (seed * 103) % 1920;
    const delay = seed % 40;
    const f = frame - delay;
    if (f < 0) return null;
    const drift = Math.sin(f * 0.07 + i * 2.3) * 0.5 + 0.5;
    const size = 4 + drift * 6;
    const colors = ["#43B02A", "#FF7009", "#43B02A", "#FFFFFF"];
    const color = colors[i % colors.length];
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: baseX + Math.sin(f * 0.03 + i) * 20,
          top: baseY - f * 0.5,
          width: size,
          height: size,
          borderRadius: "50%",
          background: color,
          opacity: drift * 0.2,
          boxShadow: `0 0 ${size}px ${color}`,
        }}
      />
    );
  });
  return <>{dots}</>;
};

export const InstacartScene1: React.FC = () => {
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
            "linear-gradient(180deg, #0A1A05 0%, #0D1F08 50%, #0A1A05 100%)",
        }}
      />

      <GroceryParticles />

      <div
        style={{
          position: "absolute",
          top: 300,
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
            fontFamily: "'Helvetica Neue', sans-serif",
            color: "#A3A3A3",
            lineHeight: 1.4,
          }}
        >
          Your car. Their groceries.
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#FFFFFF",
            lineHeight: 1.2,
            marginTop: 5,
          }}
        >
          $7 BATCH PAY
          <br />
          FOR 50 ITEMS.
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', sans-serif",
            color: "#A3A3A3",
            lineHeight: 1.4,
            marginTop: 5,
          }}
        >
          And they can remove the tip after.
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
            color: "#43B02A",
            textShadow: "0 0 30px rgba(67,176,42,0.4)",
          }}
        >
          $11/HR AVG
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#A3A3A3",
            fontFamily: "'Helvetica Neue', sans-serif",
            marginTop: 8,
          }}
        >
          Before gas, mileage, and your aching back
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
            color: "#737373",
            fontFamily: "'Helvetica Neue', sans-serif",
            lineHeight: 1.5,
          }}
        >
          You shop for them.
          <br />
          Time to shop for yourself.
        </div>
      </div>

      <Subtitle
        text="STOP HAULING GROCERIES FOR $7. YOUR HUSTLE IS WORTH 50%."
        startFrame={120}
        fontSize={52}
        color="#43B02A"
      />
    </AbsoluteFill>
  );
};
