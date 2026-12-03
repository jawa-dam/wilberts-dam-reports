import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { Wilbert } from "../../components/Wilbert";
import { Subtitle } from "../../components/Subtitle";

const ReassuranceCard: React.FC<{
  icon: string;
  text: string;
  delay: number;
  y: number;
}> = ({ icon, text, delay, y }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - delay;
  if (f < 0) return null;

  const scale = spring({
    frame: f,
    fps,
    config: { damping: 10, mass: 0.6 },
  });

  const opacity = interpolate(f, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 50,
        right: 50,
        opacity,
        transform: `scale(${scale})`,
        display: "flex",
        alignItems: "center",
        gap: 18,
        background: "rgba(255,183,77,0.04)",
        borderRadius: 18,
        padding: "18px 22px",
        border: "1px solid rgba(255,183,77,0.1)",
      }}
    >
      <div
        style={{
          fontSize: 42,
          flexShrink: 0,
          filter: "drop-shadow(0 0 8px rgba(255,183,77,0.25))",
        }}
      >
        {icon}
      </div>
      <div
        style={{
          fontSize: 26,
          fontWeight: 600,
          color: "#FFF0E6",
          fontFamily: "'Georgia', serif",
          lineHeight: 1.3,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const ParentsScene5: React.FC = () => {
  const frame = useCurrentFrame();

  const headerOpacity = interpolate(frame, [5, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #1a1210 0%, #221816 50%, #1a1210 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 500,
          left: "50%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,138,101,0.05), transparent 70%)",
          transform: "translateX(-50%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 160,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: headerOpacity,
        }}
      >
        <div
          style={{
            fontSize: 44,
            fontWeight: 700,
            fontFamily: "'Georgia', serif",
            color: "#FFF0E6",
          }}
        >
          Made for parents
          <br />
          <span style={{ color: "#FFB74D" }}>who are already busy</span>
        </div>
      </div>

      <ReassuranceCard
        icon="🏠"
        text="Work from home — always"
        delay={25}
        y={370}
      />
      <ReassuranceCard
        icon="⏰"
        text="Your hours. Nap time. After bedtime."
        delay={50}
        y={488}
      />
      <ReassuranceCard
        icon="🆓"
        text="Completely free to start"
        delay={75}
        y={606}
      />
      <ReassuranceCard
        icon="🤝"
        text="Share things you already recommend"
        delay={100}
        y={724}
      />

      <Wilbert animate="idle" scale={0.48} x={320} y={180} flip />

      <Subtitle
        text="NO DAYCARE NEEDED. NO MISSING RECITALS. EARN ON YOUR OWN TIME."
        startFrame={130}
        fontSize={32}
        color="#F0C8A8"
      />
    </AbsoluteFill>
  );
};
