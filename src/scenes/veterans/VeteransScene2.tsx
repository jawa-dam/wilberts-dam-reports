import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
  spring,
  useVideoConfig,
  Sequence,
  Audio,
  staticFile,
} from "remotion";
import { Wilbert } from "../../components/Wilbert";
import { Subtitle } from "../../components/Subtitle";

const BrassGlow: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + Math.sin(frame * 0.04) * 0.15;

  return (
    <div
      style={{
        position: "absolute",
        top: 200,
        left: "50%",
        width: 500,
        height: 500,
        borderRadius: "50%",
        background: `radial-gradient(circle, rgba(184,148,90,${pulse * 0.12}), transparent 70%)`,
        transform: "translateX(-50%)",
      }}
    />
  );
};

const ShieldIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: { damping: 10, mass: 0.8 },
  });

  const glow = 0.5 + Math.sin(frame * 0.05) * 0.2;

  return (
    <div
      style={{
        position: "absolute",
        top: 190,
        left: "50%",
        transform: `translateX(-50%) scale(${scale})`,
        fontSize: 110,
        filter: `drop-shadow(0 0 ${25 * glow}px rgba(184,148,90,0.4))`,
      }}
    >
      {"\u{1F6E1}️"}
    </div>
  );
};

export const VeteransScene2: React.FC = () => {
  const frame = useCurrentFrame();

  const headerOpacity = interpolate(frame, [35, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerY = interpolate(frame, [35, 55], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #0a1628 0%, #0e1e36 40%, #0a1628 100%)",
        }}
      />

      <BrassGlow />
      <ShieldIcon />

      <div
        style={{
          position: "absolute",
          top: 380,
          left: 0,
          right: 0,
          textAlign: "center",
          padding: "0 50px",
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 46,
            fontWeight: 600,
            fontFamily: "'Georgia', serif",
            color: "#E8EDF4",
            lineHeight: 1.3,
          }}
        >
          Your
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #B8945A, #D4B06A)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            discipline
          </span>
          <br />
          is your edge.
        </div>
      </div>

      <Wilbert animate="entrance" entranceDelay={65} scale={0.6} y={200} />

      <Sequence from={25}>
        <Audio src={staticFile("audio/hydraulic.mp3")} volume={0.2} />
      </Sequence>

      <Subtitle
        text="RECOMMEND WHAT YOU TRUST. EARN WHEN PEOPLE BUY."
        startFrame={88}
        fontSize={36}
        color="#B8945A"
      />
    </AbsoluteFill>
  );
};
