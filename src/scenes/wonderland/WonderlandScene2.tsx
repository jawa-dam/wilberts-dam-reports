import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
  Sequence,
  Audio,
  staticFile,
} from "remotion";
import { Wilbert } from "../../components/Wilbert";
import { Subtitle } from "../../components/Subtitle";

const MagicParticles: React.FC = () => {
  const frame = useCurrentFrame();
  const particles = Array.from({ length: 25 }, (_, i) => {
    const seed = i * 47 + 13;
    const x = (seed * 97) % 1080;
    const baseY = 1920 - ((seed * 61) % 1400);
    const y = baseY - frame * 0.8;
    const size = 3 + (seed % 6);
    const twinkle = Math.sin(frame * 0.15 + i * 2) * 0.5 + 0.5;
    const colors = ["#FFD700", "#E8B4F8", "#B8D4F8", "#F8D8B8"];
    const color = colors[i % colors.length];

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x + Math.sin(frame * 0.03 + i) * 20,
          top: ((y % 2200) + 2200) % 2200 - 200,
          width: size,
          height: size,
          borderRadius: "50%",
          background: color,
          opacity: twinkle * 0.7,
          boxShadow: `0 0 ${size * 3}px ${color}`,
        }}
      />
    );
  });
  return <>{particles}</>;
};

const PortalReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [30, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const glow = 0.5 + Math.sin(frame * 0.08) * 0.3;
  const rotate = frame * 0.3;

  return (
    <div
      style={{
        position: "absolute",
        top: 300,
        left: "50%",
        transform: `translateX(-50%) scale(${scale})`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: `conic-gradient(from ${rotate}deg,
            rgba(180,100,255,${glow}),
            rgba(255,215,0,${glow * 0.8}),
            rgba(100,180,255,${glow}),
            rgba(255,180,220,${glow * 0.8}),
            rgba(180,100,255,${glow}))`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 0 ${60 * glow}px rgba(180,100,255,0.4),
            inset 0 0 ${40 * glow}px rgba(255,215,0,0.2)`,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            width: 240,
            height: 240,
            borderRadius: "50%",
            background: "radial-gradient(circle, #1a0a2e 40%, #2a1a4e 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: 90,
              filter: `drop-shadow(0 0 20px rgba(255,215,0,0.5))`,
            }}
          >
            ✨
          </div>
        </div>
      </div>

      <div
        style={{
          fontSize: 44,
          fontWeight: 600,
          fontFamily: "'Georgia', serif",
          color: "#E8D4F8",
          marginTop: 30,
          letterSpacing: 3,
          opacity: interpolate(frame, [60, 85], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          textShadow: "0 0 20px rgba(180,100,255,0.4)",
        }}
      >
        WELCOME TO THE
        <br />
        <span
          style={{
            fontSize: 56,
            fontWeight: 800,
            background: "linear-gradient(135deg, #FFD700, #E8B4F8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          WONDERLAND
        </span>
      </div>
    </div>
  );
};

export const WonderlandScene2: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #0a0520 0%, #1a0a3e 40%, #0a0828 100%)",
        }}
      />

      <MagicParticles />
      <PortalReveal />

      <Wilbert animate="entrance" entranceDelay={70} scale={0.7} y={180} />

      <Sequence from={30}>
        <Audio src={staticFile("audio/hydraulic.mp3")} volume={0.3} />
      </Sequence>

      <Subtitle
        text="WELCOME TO THE 50% COMMISSION WONDERLAND"
        startFrame={80}
        fontSize={38}
        color="#E8D4F8"
      />
    </AbsoluteFill>
  );
};
