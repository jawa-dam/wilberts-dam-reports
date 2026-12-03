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
import { Wilbert } from "../components/Wilbert";
import { Subtitle } from "../components/Subtitle";
import { WaterParticles } from "../components/WaterParticles";
import { ScreenShake } from "../components/ScreenShake";

const FiftyPercentGraphic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 8, mass: 0.8 },
  });

  const glow = Math.sin(frame * 0.1) * 0.3 + 0.7;

  return (
    <div
      style={{
        position: "absolute",
        top: 180,
        left: "50%",
        transform: `translateX(-50%) scale(${scale})`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 200,
          fontWeight: 900,
          fontFamily: "'Impact', sans-serif",
          background: `linear-gradient(135deg, #FFD700, #FFA500, #FF6B00)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: `drop-shadow(0 0 ${40 * glow}px rgba(255,165,0,0.6))`,
          lineHeight: 1,
        }}
      >
        50%
      </div>
      <div
        style={{
          fontSize: 60,
          fontWeight: 900,
          fontFamily: "'Impact', sans-serif",
          color: "#FFD700",
          textShadow: "0 0 20px rgba(255,215,0,0.5), 0 4px 8px rgba(0,0,0,0.8)",
          letterSpacing: 8,
        }}
      >
        COMMISSION
      </div>
    </div>
  );
};

const FlyingProducts: React.FC = () => {
  const frame = useCurrentFrame();
  const items = ["📚", "🎓", "💡", "🎨", "📊", "🎯", "✨", "🏆"];

  return (
    <>
      {items.map((emoji, i) => {
        const delay = 50 + i * 8;
        const f = frame - delay;
        if (f < 0) return null;

        const angle = (i / items.length) * Math.PI * 2;
        const radius = 300 + f * 2;
        const x = 540 + Math.cos(angle + f * 0.03) * radius;
        const y = 500 + Math.sin(angle + f * 0.03) * radius * 0.4;

        const opacity = interpolate(f, [0, 10, 60, 80], [0, 1, 1, 0], {
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              fontSize: 60,
              opacity,
              transform: `rotate(${f * 3}deg)`,
            }}
          >
            {emoji}
          </div>
        );
      })}
    </>
  );
};

const DamSilhouette: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        bottom: 350,
        left: 0,
        right: 0,
        height: 300,
      }}
    >
      {/* Dam structure silhouette */}
      <svg width="1080" height="300" viewBox="0 0 1080 300">
        <defs>
          <linearGradient id="damGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a3a5a" />
            <stop offset="100%" stopColor="#1a2a4a" />
          </linearGradient>
        </defs>
        <path
          d="M0,300 L0,200 Q100,180 200,190 Q300,150 400,160 Q500,120 540,100 Q580,120 680,160 Q780,150 880,190 Q980,180 1080,200 L1080,300 Z"
          fill="url(#damGrad)"
          stroke="rgba(100,150,200,0.3)"
          strokeWidth="2"
        />
        {/* Water flowing over */}
        {[...Array(5)].map((_, i) => {
          const x = 440 + i * 50;
          const waveY = Math.sin(frame * 0.1 + i) * 10;
          return (
            <circle
              key={i}
              cx={x}
              cy={120 + waveY}
              r={4}
              fill="rgba(0,180,255,0.6)"
            />
          );
        })}
      </svg>
    </div>
  );
};

export const Scene4FiftyPercent: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #1a0a2e 0%, #0a1628 50%, #0a0a1a 100%)",
        }}
      />

      <ScreenShake startFrame={30} intensity={12} duration={25}>
        <DamSilhouette />
        <FiftyPercentGraphic />
        <FlyingProducts />

        <Wilbert animate="celebrate" scale={0.8} y={150} />
      </ScreenShake>

      <Sequence from={30}>
        <WaterParticles count={35} intensity={2} color="#FFD700" />
      </Sequence>

      <Sequence from={25}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.5} />
      </Sequence>

      <Subtitle
        text="FIFTY PERCENT COMMISSION ON ELIGIBLE SALES! NOW THAT'S A DAM GOOD FLOW!"
        startFrame={40}
        fontSize={38}
      />
    </AbsoluteFill>
  );
};
