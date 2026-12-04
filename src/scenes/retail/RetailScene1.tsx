import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const PriceTagParticles: React.FC = () => {
  const frame = useCurrentFrame();
  const tags = Array.from({ length: 14 }, (_, i) => {
    const seed = i * 59 + 23;
    const baseX = (seed * 79) % 1080;
    const baseY = (seed * 97) % 1920;
    const delay = seed % 50;
    const f = frame - delay;
    if (f < 0) return null;
    const pulse = Math.sin(f * 0.1 + i * 1.5) * 0.5 + 0.5;
    const size = 5 + pulse * 5;
    const colors = ["#DC2626", "#FACC15", "#DC2626", "#FACC15"];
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
          opacity: pulse * 0.25,
          boxShadow: `0 0 ${size}px ${color}`,
        }}
      />
    );
  });
  return <>{tags}</>;
};

export const RetailScene1: React.FC = () => {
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
            "linear-gradient(180deg, #1A1A2E 0%, #16213E 50%, #1A1A2E 100%)",
        }}
      />

      <PriceTagParticles />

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
          8 hours on your feet.
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#F8FAFC",
            lineHeight: 1.2,
            marginTop: 5,
          }}
        >
          YOU SELL
          <br />
          EVERYTHING.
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
          Commission? Zero. Benefits? Barely.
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
            color: "#DC2626",
            textShadow: "0 0 30px rgba(220,38,38,0.4)",
          }}
        >
          $14/HR
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#94A3B8",
            fontFamily: "'Helvetica Neue', sans-serif",
            marginTop: 8,
          }}
        >
          Average retail wage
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
          You make the sales.
          <br />
          Time you made the money.
        </div>
      </div>

      <Subtitle
        text="STOP SELLING FOR FREE. YOUR RECOMMENDATIONS ARE WORTH 50%."
        startFrame={120}
        fontSize={52}
        color="#DC2626"
      />
    </AbsoluteFill>
  );
};
