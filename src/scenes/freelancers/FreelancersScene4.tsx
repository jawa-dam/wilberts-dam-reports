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

const CyanShimmer: React.FC = () => {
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
          background: i % 2 === 0 ? "#56C8C8" : "#8B6EC8",
          opacity: twinkle,
          boxShadow: `0 0 ${size * 3}px rgba(86,200,200,0.4)`,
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
          fontSize: 200,
          fontWeight: 900,
          background: "linear-gradient(135deg, #8B6EC8, #56C8C8)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: `drop-shadow(0 0 ${35 * glow}px rgba(86,200,200,0.4))`,
          lineHeight: 1,
        }}
      >
        50%
      </div>
      <div
        style={{
          fontSize: 46,
          fontWeight: 300,
          color: "#9B8EC4",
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
        background: "rgba(237,232,245,0.03)",
        borderRadius: 12,
        borderLeft: `3px solid ${color}`,
      }}
    >
      <div
        style={{
          fontSize: 28,
          color: "#6E6594",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 32,
          fontWeight: 700,
          color,
        }}
      >
        {value}
      </div>
    </div>
  );
};

export const FreelancersScene4: React.FC = () => {
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #12111e 0%, #181726 40%, #12111e 100%)",
        }}
      />

      <ScreenShake startFrame={22} intensity={5} duration={14}>
        <BigCommission />
        <CyanShimmer />
      </ScreenShake>

      <CompareRow
        label="Fiverr gig average"
        value="$5-50"
        color="#3B3560"
        delay={70}
        y={560}
      />
      <CompareRow
        label="Typical affiliate"
        value="5-10%"
        color="#6E6594"
        delay={85}
        y={640}
      />
      <CompareRow
        label={"Y'ALL TOO eligible products"}
        value="50%"
        color="#56C8C8"
        delay={100}
        y={720}
      />

      <Wilbert animate="celebrate" scale={0.55} y={190} />

      <Sequence from={18}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.35} />
      </Sequence>

      <Subtitle
        text="NO INVOICES. NO NET-30. JUST STRAIGHT COMMISSION."
        startFrame={122}
        fontSize={44}
        color="#56C8C8"
      />
    </AbsoluteFill>
  );
};
