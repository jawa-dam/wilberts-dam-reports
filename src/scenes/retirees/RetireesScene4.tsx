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

const GoldShimmer: React.FC = () => {
  const frame = useCurrentFrame();
  const sparkles = Array.from({ length: 15 }, (_, i) => {
    const seed = i * 51 + 23;
    const x = (seed * 83) % 1080;
    const startDelay = 30 + (seed % 30);
    const f = frame - startDelay;
    if (f < 0) return null;
    const y = 200 + Math.sin(f * 0.04 + i * 2) * 60;
    const twinkle = Math.sin(f * 0.15 + i * 3) * 0.4 + 0.4;
    const size = 3 + (seed % 4);

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x,
          top: y + (seed % 200),
          width: size,
          height: size,
          borderRadius: "50%",
          background: "#C5963A",
          opacity: twinkle,
          boxShadow: `0 0 ${size * 3}px rgba(197,150,58,0.4)`,
        }}
      />
    );
  });
  return <>{sparkles}</>;
};

const BigCommission: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 9, mass: 0.7 },
  });

  const glow = 0.4 + Math.sin(frame * 0.06) * 0.2;

  return (
    <div
      style={{
        position: "absolute",
        top: 210,
        left: "50%",
        transform: `translateX(-50%) scale(${scale})`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 170,
          fontWeight: 900,
          fontFamily: "'Georgia', serif",
          background: "linear-gradient(135deg, #C5963A, #D4A84A, #E8C870)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: `drop-shadow(0 0 ${35 * glow}px rgba(197,150,58,0.4))`,
          lineHeight: 1,
        }}
      >
        50%
      </div>
      <div
        style={{
          fontSize: 36,
          fontWeight: 300,
          fontFamily: "'Georgia', serif",
          color: "#D4B896",
          letterSpacing: 6,
          marginTop: 8,
        }}
      >
        OF EVERY SALE
      </div>
    </div>
  );
};

const CompareRow: React.FC<{
  label: string;
  value: string;
  color: string;
  delay: number;
  y: number;
}> = ({ label, value, color, delay, y }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;
  if (f < 0) return null;

  const slideX = interpolate(f, [0, 15], [350, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const opacity = interpolate(f, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 60,
        right: 60,
        opacity,
        transform: `translateX(${slideX}px)`,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 20px",
        background: "rgba(245,237,224,0.03)",
        borderRadius: 12,
        borderLeft: `3px solid ${color}`,
      }}
    >
      <div
        style={{
          fontSize: 21,
          color: "#8B7B6B",
          fontFamily: "'Georgia', serif",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 24,
          fontWeight: 700,
          color,
          fontFamily: "'Georgia', serif",
        }}
      >
        {value}
      </div>
    </div>
  );
};

export const RetireesScene4: React.FC = () => {
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #1a1412 0%, #1e1614 40%, #1a1412 100%)",
        }}
      />

      <ScreenShake startFrame={22} intensity={5} duration={14}>
        <BigCommission />
        <GoldShimmer />
      </ScreenShake>

      <CompareRow
        label="Part-time greeter"
        value="~$12/hr"
        color="#5B4B3B"
        delay={70}
        y={560}
      />
      <CompareRow
        label="Typical affiliate"
        value="5-10%"
        color="#8B7B6B"
        delay={85}
        y={640}
      />
      <CompareRow
        label="Y'ALL TOO eligible products"
        value="50%"
        color="#C5963A"
        delay={100}
        y={720}
      />

      <Wilbert animate="celebrate" scale={0.55} y={190} />

      <Sequence from={18}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.35} />
      </Sequence>

      <Subtitle
        text="NO CLOCK TO PUNCH. NO MANAGER. JUST HONEST INCOME ON YOUR TERMS."
        startFrame={122}
        fontSize={33}
        color="#D4B896"
      />
    </AbsoluteFill>
  );
};
