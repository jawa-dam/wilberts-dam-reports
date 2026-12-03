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

const HeartRain: React.FC = () => {
  const frame = useCurrentFrame();
  const hearts = Array.from({ length: 15 }, (_, i) => {
    const seed = i * 47 + 23;
    const x = (seed * 79) % 1080;
    const speed = 1.5 + (seed % 3);
    const startDelay = 35 + (seed % 25);
    const f = frame - startDelay;
    if (f < 0) return null;
    const y = -40 + f * speed;
    const sway = Math.sin(f * 0.05 + i) * 25;
    const opacity = interpolate(y, [-40, 100, 1700, 1920], [0, 0.5, 0.3, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x + sway,
          top: y,
          fontSize: 28,
          opacity,
        }}
      >
        💛
      </div>
    );
  });
  return <>{hearts}</>;
};

const BigCommission: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 8, mass: 0.7 },
  });

  const glow = 0.4 + Math.sin(frame * 0.07) * 0.2;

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
          background: "linear-gradient(135deg, #FFB74D, #FF8A65, #FFD700)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: `drop-shadow(0 0 ${35 * glow}px rgba(255,183,77,0.4))`,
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
          color: "#F0C8A8",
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

  const opacity = interpolate(f, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  const slideX = interpolate(f, [0, 15], [300, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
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
        background: "rgba(255,240,230,0.03)",
        borderRadius: 14,
        borderLeft: `4px solid ${color}`,
      }}
    >
      <div
        style={{
          fontSize: 22,
          color: "#B8988A",
          fontFamily: "'Helvetica Neue', sans-serif",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 26,
          fontWeight: 800,
          color,
          fontFamily: "'Georgia', serif",
        }}
      >
        {value}
      </div>
    </div>
  );
};

export const ParentsScene4: React.FC = () => {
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

      <ScreenShake startFrame={20} intensity={6} duration={15}>
        <BigCommission />
        <HeartRain />
      </ScreenShake>

      <CompareRow
        label="Part-time retail job"
        value="~$12/hr"
        color="#6B5B4B"
        delay={70}
        y={560}
      />
      <CompareRow
        label="Typical affiliate"
        value="5-10%"
        color="#A08878"
        delay={85}
        y={640}
      />
      <CompareRow
        label="Y'ALL TOO eligible products"
        value="50%"
        color="#FFB74D"
        delay={100}
        y={720}
      />

      <Wilbert animate="celebrate" scale={0.55} y={180} />

      <Sequence from={15}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.35} />
      </Sequence>

      <Subtitle
        text="HALF OF EVERY SALE. AND YOU NEVER HAVE TO LEAVE THE HOUSE."
        startFrame={120}
        fontSize={34}
        color="#F0C8A8"
      />
    </AbsoluteFill>
  );
};
