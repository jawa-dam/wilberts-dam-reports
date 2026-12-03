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

const FactChip: React.FC<{
  icon: string;
  text: string;
  delay: number;
  y: number;
  accent: string;
}> = ({ icon, text, delay, y, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - delay;
  if (f < 0) return null;

  const scale = spring({
    frame: f,
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  const opacity = interpolate(f, [0, 10], [0, 1], {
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
        gap: 16,
        background: `linear-gradient(135deg, ${accent}12, ${accent}06)`,
        borderRadius: 20,
        padding: "18px 22px",
        border: `1px solid ${accent}20`,
      }}
    >
      <div
        style={{
          fontSize: 40,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div
        style={{
          fontSize: 25,
          fontWeight: 600,
          color: "#F0F4FF",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          lineHeight: 1.3,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const CollegeScene5: React.FC = () => {
  const frame = useCurrentFrame();

  const headerOpacity = interpolate(frame, [5, 22], [0, 1], {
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
            "linear-gradient(180deg, #0a0e1a 0%, #111827 50%, #0a0e1a 100%)",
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
            "radial-gradient(circle, rgba(74,124,255,0.05), transparent 70%)",
          transform: "translateX(-50%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 155,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: headerOpacity,
        }}
      >
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#F0F4FF",
          }}
        >
          Built for
          <br />
          <span style={{ color: "#00E676" }}>student life</span>
        </div>
      </div>

      <FactChip
        icon="🎓"
        text="No experience or degree needed"
        delay={22}
        y={360}
        accent="#4A7CFF"
      />
      <FactChip
        icon="⏰"
        text="Between classes. After study hall."
        delay={47}
        y={478}
        accent="#7C4DFF"
      />
      <FactChip
        icon="💸"
        text="Zero cost to join — always free"
        delay={72}
        y={596}
        accent="#00E676"
      />
      <FactChip
        icon="📱"
        text="All you need is your phone"
        delay={97}
        y={714}
        accent="#FFD600"
      />

      <Wilbert animate="idle" scale={0.48} x={320} y={170} flip />

      <Subtitle
        text="WORKS AROUND YOUR SCHEDULE. NOT THE OTHER WAY AROUND."
        startFrame={128}
        fontSize={33}
        color="#8BB8FF"
      />
    </AbsoluteFill>
  );
};
