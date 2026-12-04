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
import { ScreenShake } from "../../components/ScreenShake";

const FallingTags: React.FC = () => {
  const frame = useCurrentFrame();
  const items = Array.from({ length: 18 }, (_, i) => {
    const seed = i * 53 + 29;
    const x = (seed * 83) % 1080;
    const speed = 2 + (seed % 4);
    const startDelay = 40 + (seed % 30);
    const f = frame - startDelay;
    if (f < 0) return null;
    const y = -50 + f * speed;
    const spin = f * 3 + i * 45;
    const opacity = interpolate(y, [-50, 100, 1700, 1920], [0, 0.6, 0.4, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const sway = Math.sin(f * 0.06 + i) * 25;
    const emojis = ["💰", "⭐", "\uD83Cｿ️", "🪙"];

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x + sway,
          top: y,
          fontSize: 32,
          opacity,
          transform: `rotateY(${spin}deg)`,
        }}
      >
        {emojis[i % emojis.length]}
      </div>
    );
  });
  return <>{items}</>;
};

const FiftyPercentReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: { damping: 8, mass: 0.7 },
  });

  const glow = 0.5 + Math.sin(frame * 0.08) * 0.3;

  return (
    <div
      style={{
        position: "absolute",
        top: 220,
        left: "50%",
        transform: `translateX(-50%) scale(${scale})`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 220,
          fontWeight: 900,
          fontFamily: "'Impact', sans-serif",
          background:
            "linear-gradient(135deg, #DC2626, #FACC15, #DC2626)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: `drop-shadow(0 0 ${50 * glow}px rgba(220,38,38,0.5))`,
          lineHeight: 1,
        }}
      >
        50%
      </div>
      <div
        style={{
          fontSize: 56,
          fontWeight: 300,
          fontFamily: "'Helvetica Neue', sans-serif",
          color: "#FACC15",
          letterSpacing: 8,
          marginTop: 10,
          textShadow: "0 0 20px rgba(250,204,21,0.3)",
        }}
      >
        OF EVERY SALE
      </div>
    </div>
  );
};

const ComparisonBar: React.FC<{
  label: string;
  pct: number;
  color: string;
  delay: number;
  y: number;
}> = ({ label, pct, color, delay, y }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;
  if (f < 0) return null;

  const width = interpolate(f, [0, 25], [0, pct], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const opacity = interpolate(f, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{ position: "absolute", top: y, left: 60, right: 60, opacity }}
    >
      <div
        style={{
          fontSize: 30,
          color: "#94A3B8",
          fontFamily: "'Helvetica Neue', sans-serif",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          height: 36,
          background: "rgba(255,255,255,0.05)",
          borderRadius: 18,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}, ${color}CC)`,
            borderRadius: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingRight: 12,
          }}
        >
          <span
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: "#FFF",
              fontFamily: "'Helvetica Neue', sans-serif",
            }}
          >
            {Math.round(width)}%
          </span>
        </div>
      </div>
    </div>
  );
};

export const RetailScene4: React.FC = () => {
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #1A1A2E 0%, #16213E 40%, #1A1A2E 100%)",
        }}
      />

      <ScreenShake startFrame={25} intensity={8} duration={20}>
        <FiftyPercentReveal />
        <FallingTags />
      </ScreenShake>

      <ComparisonBar
        label="Your retail commission"
        pct={0}
        color="#475569"
        delay={70}
        y={560}
      />
      <ComparisonBar
        label={"Y’ALL TOO on eligible products"}
        pct={50}
        color="#DC2626"
        delay={90}
        y={650}
      />

      <Wilbert animate="celebrate" scale={0.85} y={0} />

      <Sequence from={20}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.4} />
      </Sequence>

      <Subtitle
        text="YOUR STORE PAYS 0% COMMISSION. Y'ALL TOO PAYS 50% ON ELIGIBLE SALES."
        startFrame={100}
        fontSize={50}
        color="#DC2626"
      />
    </AbsoluteFill>
  );
};
