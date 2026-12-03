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

const MoneyBurst: React.FC = () => {
  const frame = useCurrentFrame();
  const bills = Array.from({ length: 18 }, (_, i) => {
    const seed = i * 53 + 31;
    const angle = (i / 18) * Math.PI * 2;
    const startDelay = 25 + (seed % 15);
    const f = frame - startDelay;
    if (f < 0) return null;
    const dist = f * 4;
    const x = 540 + Math.cos(angle) * dist;
    const y = 350 + Math.sin(angle) * dist * 0.7;
    const opacity = interpolate(f, [0, 5, 40, 60], [0, 0.8, 0.5, 0], {
      extrapolateRight: "clamp",
    });
    const rot = f * 3 + i * 30;

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x,
          top: y,
          fontSize: 30,
          opacity,
          transform: `rotate(${rot}deg)`,
        }}
      >
        💵
      </div>
    );
  });
  return <>{bills}</>;
};

const BigFifty: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 7, mass: 0.6 },
  });

  const glow = 0.5 + Math.sin(frame * 0.08) * 0.3;

  return (
    <div
      style={{
        position: "absolute",
        top: 200,
        left: "50%",
        transform: `translateX(-50%) scale(${scale})`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 190,
          fontWeight: 900,
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          background: "linear-gradient(135deg, #4A7CFF, #00E676, #FFD600)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: `drop-shadow(0 0 ${40 * glow}px rgba(74,124,255,0.4))`,
          lineHeight: 1,
        }}
      >
        50%
      </div>
      <div
        style={{
          fontSize: 36,
          fontWeight: 400,
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          color: "#8BB8FF",
          letterSpacing: 6,
          marginTop: 6,
        }}
      >
        COMMISSION
      </div>
    </div>
  );
};

const CompareCard: React.FC<{
  label: string;
  value: string;
  color: string;
  delay: number;
  y: number;
}> = ({ label, value, color, delay, y }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;
  if (f < 0) return null;

  const slideX = interpolate(f, [0, 15], [400, 0], {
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
        padding: "12px 20px",
        background: "rgba(255,255,255,0.03)",
        borderRadius: 14,
        borderLeft: `4px solid ${color}`,
      }}
    >
      <div
        style={{
          fontSize: 21,
          color: "#7B8FA8",
          fontFamily: "'Helvetica Neue', sans-serif",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 24,
          fontWeight: 800,
          color,
          fontFamily: "'Helvetica Neue', sans-serif",
        }}
      >
        {value}
      </div>
    </div>
  );
};

export const CollegeScene4: React.FC = () => {
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #0a0e1a 0%, #111827 40%, #0a0e1a 100%)",
        }}
      />

      <ScreenShake startFrame={20} intensity={8} duration={18}>
        <BigFifty />
        <MoneyBurst />
      </ScreenShake>

      <CompareCard
        label="Campus dining job"
        value="~$11/hr"
        color="#4A5568"
        delay={70}
        y={560}
      />
      <CompareCard
        label="Typical affiliate"
        value="5-10%"
        color="#6B7FA0"
        delay={85}
        y={640}
      />
      <CompareCard
        label="Y'ALL TOO eligible products"
        value="50%"
        color="#00E676"
        delay={100}
        y={720}
      />

      <Wilbert animate="celebrate" scale={0.55} y={190} />

      <Sequence from={15}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.4} />
      </Sequence>

      <Subtitle
        text="THAT'S 5X MORE THAN MOST PROGRAMS. AND YOU SET YOUR OWN HOURS."
        startFrame={120}
        fontSize={33}
        color="#8BB8FF"
      />
    </AbsoluteFill>
  );
};
