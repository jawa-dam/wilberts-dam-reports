import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const FlameParticles: React.FC = () => {
  const frame = useCurrentFrame();
  const sparks = Array.from({ length: 14 }, (_, i) => {
    const seed = i * 61 + 17;
    const baseX = (seed * 79) % 1080;
    const baseY = (seed * 103) % 1920;
    const delay = seed % 50;
    const f = frame - delay;
    if (f < 0) return null;
    const flicker = Math.sin(f * 0.12 + i * 1.7) * 0.5 + 0.5;
    const size = 5 + flicker * 5;
    const colors = ["#EF4444", "#F59E0B", "#EF4444", "#F59E0B"];
    const color = colors[i % colors.length];
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: baseX,
          top: baseY - f * 0.3,
          width: size,
          height: size,
          borderRadius: "50%",
          background: color,
          opacity: flicker * 0.25,
          boxShadow: `0 0 ${size}px ${color}`,
        }}
      />
    );
  });
  return <>{sparks}</>;
};

export const RestaurantScene1: React.FC = () => {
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
            "linear-gradient(180deg, #1A1A1A 0%, #292524 50%, #1A1A1A 100%)",
        }}
      />

      <FlameParticles />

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
            color: "#A8A29E",
            lineHeight: 1.4,
          }}
        >
          Double shifts. Split shifts. No breaks.
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#FAFAF9",
            lineHeight: 1.2,
            marginTop: 5,
          }}
        >
          $2.13/HR
          <br />
          BASE PAY.
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', sans-serif",
            color: "#A8A29E",
            lineHeight: 1.4,
            marginTop: 5,
          }}
        >
          Your smile earns their tips. Their profit?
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
            color: "#EF4444",
            textShadow: "0 0 30px rgba(239,68,68,0.4)",
          }}
        >
          60% TURNOVER
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#A8A29E",
            fontFamily: "'Helvetica Neue', sans-serif",
            marginTop: 8,
          }}
        >
          Industry annual turnover rate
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
            color: "#78716C",
            fontFamily: "'Helvetica Neue', sans-serif",
            lineHeight: 1.5,
          }}
        >
          You serve everyone's table.
          <br />
          Time someone served yours.
        </div>
      </div>

      <Subtitle
        text="STOP LIVING ON TIPS. YOUR HUSTLE IS WORTH 50%."
        startFrame={120}
        fontSize={52}
        color="#EF4444"
      />
    </AbsoluteFill>
  );
};
