import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
  Audio,
  staticFile,
  Sequence,
} from "remotion";
import { Wilbert } from "../components/Wilbert";
import { Subtitle } from "../components/Subtitle";
import { WaterParticles } from "../components/WaterParticles";
import { ScreenShake } from "../components/ScreenShake";
import { FlashTransition } from "../components/FlashTransition";

const EmergencyLight: React.FC = () => {
  const frame = useCurrentFrame();
  const flash = Math.sin(frame * 0.4) > 0;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: flash
          ? "radial-gradient(ellipse at top, rgba(255,0,0,0.15), transparent 70%)"
          : "transparent",
        transition: "background 0.1s",
      }}
    />
  );
};

const CreatorSetup: React.FC = () => {
  const frame = useCurrentFrame();
  const items = ["📷", "🎙️", "💻", "🔴", "📱"];
  return (
    <>
      {items.map((emoji, i) => {
        const angle = (i / items.length) * Math.PI * 2 + frame * 0.02;
        const radius = 250 + Math.sin(frame * 0.05 + i) * 30;
        const x = 540 + Math.cos(angle) * radius;
        const y = 600 + Math.sin(angle) * radius * 0.5;
        const opacity = interpolate(frame, [0, 20], [0, 0.7], {
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - 40,
              top: y - 40,
              fontSize: 70,
              opacity,
              filter: `blur(${Math.max(0, 3 - frame * 0.2)}px)`,
              transform: `rotate(${frame * 2 + i * 60}deg)`,
            }}
          >
            {emoji}
          </div>
        );
      })}
    </>
  );
};

export const Scene1CreatorEmergency: React.FC = () => {
  const frame = useCurrentFrame();

  const bgGradient = interpolate(frame, [0, 60, 90], [0, 0, 1], {
    extrapolateRight: "clamp",
  });

  const zoomScale = interpolate(frame, [80, 120], [1, 1.15], {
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
          background: interpolate(bgGradient, [0, 1], [0, 1]).toString()
            ? `linear-gradient(180deg,
              hsl(${220 + bgGradient * 10}, 60%, ${12 + bgGradient * 5}%) 0%,
              hsl(${200 + bgGradient * 20}, 70%, ${8 + bgGradient * 8}%) 100%)`
            : "#0a0a2a",
        }}
      />

      <ScreenShake startFrame={80} intensity={15} duration={30}>
        <div style={{ transform: `scale(${zoomScale})`, transformOrigin: "center 60%" }}>
          <CreatorSetup />

          {frame >= 60 && (
            <div
              style={{
                position: "absolute",
                top: 200,
                left: "50%",
                transform: "translateX(-50%)",
                fontSize: 120,
                fontWeight: 900,
                fontFamily: "'Impact', sans-serif",
                color: "#FF3333",
                textShadow: "0 0 40px rgba(255,0,0,0.6), 0 4px 8px rgba(0,0,0,0.8)",
                opacity: interpolate(frame, [60, 70], [0, 1], {
                  extrapolateRight: "clamp",
                }),
                textAlign: "center",
                letterSpacing: 6,
                lineHeight: 1.1,
              }}
            >
              🚨
              <br />
              CREATOR
              <br />
              EMERGENCY
            </div>
          )}

          <Sequence from={80}>
            <WaterParticles count={40} intensity={2} color="#00BFFF" />
          </Sequence>

          <Wilbert
            animate="entrance"
            entranceDelay={80}
            scale={0.9}
            y={100}
          />
        </div>
      </ScreenShake>

      <EmergencyLight />
      <FlashTransition startFrame={78} color="#00BFFF" />

      <Sequence from={80}>
        <Audio src={staticFile("audio/water-splash.mp3")} volume={0.6} />
      </Sequence>

      <Subtitle
        text="STOP THE SCROLL! WE HAVE A CREATOR EMERGENCY!"
        startFrame={90}
        fontSize={42}
      />
    </AbsoluteFill>
  );
};
