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
import { WaterParticles } from "../../components/WaterParticles";
import { FlashTransition } from "../../components/FlashTransition";

const SpecialLink: React.FC = () => {
  const frame = useCurrentFrame();
  const appear = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(2)),
  });

  if (appear === 0) return null;

  const glow = 0.6 + Math.sin(frame * 0.1) * 0.4;

  return (
    <div
      style={{
        position: "absolute",
        top: 180,
        left: "50%",
        transform: `translateX(-50%) scale(${appear})`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 120,
          filter: `drop-shadow(0 0 ${30 * glow}px rgba(78,205,196,0.8))`,
        }}
      >
        🔗✨
      </div>
      <div
        style={{
          fontSize: 50,
          fontWeight: 900,
          fontFamily: "'Impact', sans-serif",
          color: "#4ECDC4",
          textShadow: "0 0 20px rgba(78,205,196,0.5)",
          marginTop: 10,
        }}
      >
        A SPECIAL LINK!
      </div>
    </div>
  );
};

const HowItWorks: React.FC = () => {
  const frame = useCurrentFrame();

  const steps = [
    { emoji: "📚", text: "FIND SOMETHING COOL", delay: 80 },
    { emoji: "🔗", text: "GET YOUR SPECIAL LINK", delay: 100 },
    { emoji: "📢", text: "SHARE IT!", delay: 120 },
    { emoji: "💰", text: "GET PAID!", delay: 140 },
  ];

  return (
    <>
      {steps.map((step, i) => {
        const f = frame - step.delay;
        if (f < 0) return null;
        const slideIn = interpolate(f, [0, 15], [600, 0], {
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.5)),
        });
        const opacity = interpolate(f, [0, 10], [0, 1], {
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 440 + i * 90,
              left: "50%",
              transform: `translateX(${-50 + (i % 2 === 0 ? -1 : 1) * slideIn * 0.1}%) translateX(${slideIn}px)`,
              opacity,
              display: "flex",
              alignItems: "center",
              gap: 15,
            }}
          >
            <div style={{ fontSize: 50 }}>{step.emoji}</div>
            <div
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: "#FFF",
                fontFamily: "'Helvetica Neue', sans-serif",
                textShadow: "0 2px 8px rgba(0,0,0,0.6)",
              }}
            >
              {step.text}
            </div>
          </div>
        );
      })}
    </>
  );
};

const PipeAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const f = frame - 50;
  if (f < 0) return null;

  const flowLength = interpolate(f, [0, 40], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <svg
      width="1080"
      height="300"
      viewBox="0 0 1080 300"
      style={{ position: "absolute", top: 850, left: 0 }}
    >
      <defs>
        <linearGradient id="pipeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4ECDC4" stopOpacity={0.8} />
          <stop offset="100%" stopColor="#45B7D1" stopOpacity={0.3} />
        </linearGradient>
      </defs>
      <rect x="100" y="130" width={880 * flowLength} height="40" rx="20" fill="url(#pipeGrad)" />
      {flowLength > 0.3 && (
        <circle
          cx={100 + 880 * flowLength}
          cy={150}
          r={15 + Math.sin(frame * 0.3) * 5}
          fill="#4ECDC4"
          opacity={0.6}
        />
      )}
    </svg>
  );
};

export const ELI10Scene3: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #0a2a3a 0%, #0d1b3e 50%, #0a1628 100%)",
        }}
      />

      <SpecialLink />
      <HowItWorks />
      <PipeAnimation />

      <Sequence from={50}>
        <WaterParticles count={25} intensity={1.5} color="#4ECDC4" />
      </Sequence>

      <Wilbert animate="bounce" scale={0.65} y={180} x={-200} />

      <FlashTransition startFrame={38} color="#4ECDC4" />

      <Sequence from={35}>
        <Audio src={staticFile("audio/hydraulic.mp3")} volume={0.4} />
      </Sequence>

      <Subtitle
        text="THERE'S A TRICK! YOU GET A SPECIAL LINK. WHEN SOMEONE BUYS THROUGH IT... YOU GET PAID!"
        startFrame={45}
        fontSize={36}
      />
    </AbsoluteFill>
  );
};
