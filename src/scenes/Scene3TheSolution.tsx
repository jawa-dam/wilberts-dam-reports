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
import { Wilbert } from "../components/Wilbert";
import { Subtitle } from "../components/Subtitle";
import { WaterParticles } from "../components/WaterParticles";
import { FlashTransition } from "../components/FlashTransition";

const DamGate: React.FC = () => {
  const frame = useCurrentFrame();
  const gateOpen = interpolate(frame, [40, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* Dam structure */}
      <div
        style={{
          position: "absolute",
          bottom: 400,
          left: 0,
          right: 0,
          height: 500,
          background: "linear-gradient(180deg, #2a2a3a 0%, #1a1a2a 100%)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Gate opening */}
        <div
          style={{
            width: 300,
            height: 400,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Left gate */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: "50%",
              height: "100%",
              background:
                "linear-gradient(90deg, #4a4a5a, #3a3a4a)",
              transform: `translateX(${-gateOpen * 100}%)`,
              borderRight: "4px solid #666",
              boxShadow: "inset -5px 0 15px rgba(0,0,0,0.5)",
            }}
          />
          {/* Right gate */}
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              width: "50%",
              height: "100%",
              background:
                "linear-gradient(270deg, #4a4a5a, #3a3a4a)",
              transform: `translateX(${gateOpen * 100}%)`,
              borderLeft: "4px solid #666",
              boxShadow: "inset 5px 0 15px rgba(0,0,0,0.5)",
            }}
          />
          {/* Water behind gate */}
          {gateOpen > 0.1 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(180deg,
                  rgba(0,100,200,${gateOpen * 0.8}),
                  rgba(0,180,255,${gateOpen * 0.6}))`,
                animation: "none",
              }}
            />
          )}
        </div>

        {/* Dam texture lines */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: i * 60 + 20,
              height: 2,
              background: "rgba(255,255,255,0.05)",
            }}
          />
        ))}
      </div>

      {/* Lever */}
      <div
        style={{
          position: "absolute",
          left: 180,
          bottom: 850,
          transformOrigin: "bottom center",
          transform: `rotate(${interpolate(frame, [30, 50], [30, -30], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          })}deg)`,
        }}
      >
        <div
          style={{
            width: 16,
            height: 200,
            background: "linear-gradient(90deg, #888, #aaa, #888)",
            borderRadius: 4,
          }}
        />
        <div
          style={{
            width: 60,
            height: 30,
            background: "#FF4444",
            borderRadius: 8,
            position: "absolute",
            top: -15,
            left: -22,
            boxShadow: "0 0 20px rgba(255,0,0,0.4)",
          }}
        />
      </div>
    </div>
  );
};

const AffiliateLinkIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const appear = interpolate(frame, [100, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(2)),
  });

  if (appear === 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 200,
        left: "50%",
        transform: `translateX(-50%) scale(${appear})`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 100,
          filter: "drop-shadow(0 0 30px rgba(0,212,255,0.6))",
        }}
      >
        🔗
      </div>
      <div
        style={{
          fontSize: 36,
          color: "#00D4FF",
          fontWeight: 900,
          fontFamily: "'Impact', sans-serif",
          textShadow: "0 0 20px rgba(0,212,255,0.5)",
          marginTop: 10,
        }}
      >
        AFFILIATE LINK
      </div>
    </div>
  );
};

export const Scene3TheSolution: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #0a1628 0%, #0a2a4a 50%, #0a1628 100%)",
        }}
      />

      <DamGate />

      <Sequence from={60}>
        <WaterParticles count={50} intensity={3} color="#00BFFF" />
      </Sequence>

      <AffiliateLinkIcon />

      <Wilbert animate="bounce" scale={0.75} y={150} x={-180} />

      <FlashTransition startFrame={45} color="#00BFFF" />

      <Sequence from={40}>
        <Audio src={staticFile("audio/hydraulic.mp3")} volume={0.5} />
      </Sequence>

      <Subtitle
        text="LISTEN UP! SHARE SOMETHING PEOPLE ACTUALLY WANT. GET YOURSELF AN AFFILIATE LINK!"
        startFrame={50}
        fontSize={36}
      />
    </AbsoluteFill>
  );
};
