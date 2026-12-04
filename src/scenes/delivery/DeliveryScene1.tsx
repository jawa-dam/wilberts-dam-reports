import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const TrackingDots: React.FC = () => {
  const frame = useCurrentFrame();
  const dots = Array.from({ length: 12 }, (_, i) => {
    const seed = i * 61 + 17;
    const baseX = (seed * 73) % 1080;
    const baseY = (seed * 97) % 1920;
    const delay = (seed % 50);
    const f = frame - delay;
    if (f < 0) return null;
    const pulse = Math.sin(f * 0.1 + i * 1.5) * 0.5 + 0.5;
    const size = 6 + pulse * 6;
    const colors = ["#3B82F6", "#22C55E", "#3B82F6", "#22C55E"];
    const color = colors[i % colors.length];
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: baseX,
          top: baseY,
          width: size,
          height: size,
          borderRadius: "50%",
          background: color,
          opacity: pulse * 0.3,
          boxShadow: `0 0 ${size}px ${color}`,
        }}
      />
    );
  });
  return <>{dots}</>;
};

export const DeliveryScene1: React.FC = () => {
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
            "linear-gradient(180deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)",
        }}
      />

      <TrackingDots />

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
            color: "#94A3B8",
            lineHeight: 1.4,
          }}
        >
          200 stops a day.
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#F1F5F9",
            lineHeight: 1.2,
            marginTop: 5,
          }}
        >
          $3 PER
          <br />
          PACKAGE.
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', sans-serif",
            color: "#94A3B8",
            lineHeight: 1.4,
            marginTop: 5,
          }}
        >
          Your car. Your gas. Their profit?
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
            color: "#3B82F6",
            textShadow: "0 0 30px rgba(59,130,246,0.4)",
          }}
        >
          $0.50/MILE
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#94A3B8",
            fontFamily: "'Helvetica Neue', sans-serif",
            marginTop: 8,
          }}
        >
          Average after expenses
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
            color: "#64748B",
            fontFamily: "'Helvetica Neue', sans-serif",
            lineHeight: 1.5,
          }}
        >
          You deliver everyone's orders.
          <br />
          Time someone delivered for you.
        </div>
      </div>

      <Subtitle
        text="STOP RUNNING ROUTES FOR PENNIES. YOUR HUSTLE DESERVES MORE."
        startFrame={120}
        fontSize={52}
        color="#3B82F6"
      />
    </AbsoluteFill>
  );
};
