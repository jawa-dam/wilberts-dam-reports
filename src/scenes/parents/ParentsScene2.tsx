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

const WarmGlow: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.6 + Math.sin(frame * 0.04) * 0.15;

  return (
    <div
      style={{
        position: "absolute",
        top: 250,
        left: "50%",
        width: 500,
        height: 500,
        borderRadius: "50%",
        background: `radial-gradient(circle, rgba(255,138,101,${pulse * 0.15}), transparent 70%)`,
        transform: "translateX(-50%)",
      }}
    />
  );
};

const MoonIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: { damping: 10, mass: 0.8 },
  });

  const rock = Math.sin(frame * 0.04) * 5;

  return (
    <div
      style={{
        position: "absolute",
        top: 200,
        left: "50%",
        transform: `translateX(-50%) scale(${scale}) rotate(${rock}deg)`,
        fontSize: 110,
        filter: "drop-shadow(0 0 30px rgba(255,183,77,0.4))",
      }}
    >
      🌙
    </div>
  );
};

export const ParentsScene2: React.FC = () => {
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
            "linear-gradient(180deg, #1a1210 0%, #241a16 40%, #1a1210 100%)",
        }}
      />

      <WarmGlow />
      <MoonIcon />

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
            fontSize: 48,
            fontWeight: 600,
            fontFamily: "'Georgia', serif",
            color: "#FFF0E6",
            lineHeight: 1.3,
          }}
        >
          What if
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #FF8A65, #FFB74D)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            nap time
          </span>
          <br />
          was also payday?
        </div>
      </div>

      <Wilbert animate="entrance" entranceDelay={65} scale={0.65} y={180} />

      <Sequence from={25}>
        <Audio src={staticFile("audio/hydraulic.mp3")} volume={0.2} />
      </Sequence>

      <Subtitle
        text="EARN FROM HOME. ON YOUR SCHEDULE. AROUND YOUR KIDS."
        startFrame={85}
        fontSize={36}
        color="#F0C8A8"
      />
    </AbsoluteFill>
  );
};
