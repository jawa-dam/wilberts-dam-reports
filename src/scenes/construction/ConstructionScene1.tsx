import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Subtitle } from "../../components/Subtitle";

const FallingSparks: React.FC = () => {
  const frame = useCurrentFrame();
  const sparks = Array.from({ length: 14 }, (_, i) => {
    const seed = i * 47 + 13;
    const x = (seed * 79) % 1080;
    const speed = 3 + (seed % 3);
    const startDelay = (seed % 40);
    const f = frame - startDelay;
    if (f < 0) return null;
    const y = -20 + f * speed;
    const drift = Math.sin(f * 0.1 + i) * 20;
    const opacity = interpolate(y, [-20, 100, 1600, 1920], [0, 0.7, 0.5, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const colors = ["#F97316", "#EAB308", "#F97316", "#FCD34D"];
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x + drift,
          top: y,
          width: 3,
          height: 12,
          borderRadius: 2,
          background: colors[i % colors.length],
          opacity,
          filter: `blur(${i % 2}px)`,
        }}
      />
    );
  });
  return <>{sparks}</>;
};

export const ConstructionScene1: React.FC = () => {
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
            "linear-gradient(180deg, #1C1917 0%, #292524 50%, #1C1917 100%)",
        }}
      />

      <FallingSparks />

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
          Up before dawn.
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
          BREAKING YOUR
          <br />
          BACK.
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
          But the check never matches the effort?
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
            color: "#F97316",
            textShadow: "0 0 30px rgba(249,115,22,0.4)",
          }}
        >
          $5.4B IN INJURIES
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#A8A29E",
            fontFamily: "'Helvetica Neue', sans-serif",
            marginTop: 8,
          }}
        >
          Annual cost to construction workers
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
          You build everything for everyone.
          <br />
          Time to build something for yourself.
        </div>
      </div>

      <Subtitle
        text="YOUR HANDS BUILD SKYSCRAPERS. LET YOUR PHONE BUILD INCOME."
        startFrame={120}
        fontSize={52}
        color="#F97316"
      />
    </AbsoluteFill>
  );
};
