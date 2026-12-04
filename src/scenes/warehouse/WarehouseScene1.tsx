import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const ConveyorDots: React.FC = () => {
  const frame = useCurrentFrame();
  const dots = Array.from({ length: 16 }, (_, i) => {
    const row = Math.floor(i / 4);
    const col = i % 4;
    const baseX = 120 + col * 250;
    const baseY = 400 + row * 350;
    const drift = (frame * 1.5 + i * 60) % 1080;
    const pulse = Math.sin(frame * 0.08 + i * 1.2) * 0.5 + 0.5;
    const size = 4 + pulse * 4;
    const colors = ["#EA580C", "#FBBF24", "#EA580C", "#FBBF24"];
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: (drift + baseX) % 1080,
          top: baseY,
          width: size,
          height: size,
          borderRadius: "50%",
          background: colors[i % colors.length],
          opacity: pulse * 0.25,
          boxShadow: `0 0 ${size}px ${colors[i % colors.length]}`,
        }}
      />
    );
  });
  return <>{dots}</>;
};

export const WarehouseScene1: React.FC = () => {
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
            "linear-gradient(180deg, #18181B 0%, #27272A 50%, #18181B 100%)",
        }}
      />

      <ConveyorDots />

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
            color: "#A1A1AA",
            lineHeight: 1.4,
          }}
        >
          10-hour shifts on your feet.
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#FAFAFA",
            lineHeight: 1.2,
            marginTop: 5,
          }}
        >
          300 PICKS
          <br />
          PER HOUR.
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', sans-serif",
            color: "#A1A1AA",
            lineHeight: 1.4,
            marginTop: 5,
          }}
        >
          Your body. Their quota. Their profit?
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
            color: "#EA580C",
            textShadow: "0 0 30px rgba(234,88,12,0.4)",
          }}
        >
          $17/HR
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#A1A1AA",
            fontFamily: "'Helvetica Neue', sans-serif",
            marginTop: 8,
          }}
        >
          Average warehouse wage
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
            color: "#71717A",
            fontFamily: "'Helvetica Neue', sans-serif",
            lineHeight: 1.5,
          }}
        >
          You move everyone's packages.
          <br />
          Time to move your own future.
        </div>
      </div>

      <Subtitle
        text="STOP BREAKING YOUR BACK FOR SOMEONE ELSE'S BOTTOM LINE."
        startFrame={120}
        fontSize={52}
        color="#EA580C"
      />
    </AbsoluteFill>
  );
};
