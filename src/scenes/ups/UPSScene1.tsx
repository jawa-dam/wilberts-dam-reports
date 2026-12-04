import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const PackageParticles: React.FC = () => {
  const frame = useCurrentFrame();
  const dots = Array.from({ length: 16 }, (_, i) => {
    const seed = i * 61 + 41;
    const baseX = (seed * 79) % 1080;
    const baseY = (seed * 103) % 1920;
    const delay = seed % 40;
    const f = frame - delay;
    if (f < 0) return null;
    const drift = Math.sin(f * 0.07 + i * 2.3) * 0.5 + 0.5;
    const size = 4 + drift * 6;
    const colors = ["#FFB500", "#644117", "#FFB500", "#FFFFFF"];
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

export const UPSScene1: React.FC = () => {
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
            "linear-gradient(180deg, #1A0E05 0%, #2A1A0D 50%, #1A0E05 100%)",
        }}
      />

      <PackageParticles />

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
          300 packages a day.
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
          NO AC IN
          <br />
          THE TRUCK.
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
          And mandatory overtime in peak.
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
            color: "#FFB500",
            textShadow: "0 0 30px rgba(255,181,0,0.4)",
          }}
        >
          $21/HR
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#A3A3A3",
            fontFamily: "'Helvetica Neue', sans-serif",
            marginTop: 8,
          }}
        >
          Destroying your knees on 12-hour shifts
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
          You deliver their profits.
          <br />
          Time to deliver your own.
        </div>
      </div>

      <Subtitle
        text="STOP WRECKING YOUR KNEES FOR $21/HR. YOUR HUSTLE IS WORTH 50%."
        startFrame={120}
        fontSize={52}
        color="#FFB500"
      />
    </AbsoluteFill>
  );
};
