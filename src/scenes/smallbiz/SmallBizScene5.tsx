import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
  spring,
  useVideoConfig,
} from "remotion";
import { Wilbert } from "../../components/Wilbert";
import { Subtitle } from "../../components/Subtitle";

const BenefitCard: React.FC<{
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
        gap: 20,
        background: "rgba(0,201,167,0.04)",
        borderRadius: 16,
        padding: "20px 24px",
        border: "1px solid rgba(0,201,167,0.12)",
      }}
    >
      <div
        style={{
          fontSize: 44,
          flexShrink: 0,
          filter: "drop-shadow(0 0 10px rgba(0,201,167,0.3))",
        }}
      >
        {icon}
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 600,
          color: "#E8F0F8",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          lineHeight: 1.3,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const SmallBizScene5: React.FC = () => {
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
            "linear-gradient(180deg, #0a1628 0%, #0d1a2e 50%, #0a1628 100%)",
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
            "radial-gradient(circle, rgba(0,201,167,0.05), transparent 70%)",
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
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#E8F0F8",
          }}
        >
          Built for business
          <br />
          <span style={{ color: "#00C9A7" }}>owners like you</span>
        </div>
      </div>

      <BenefitCard
        icon="🚫"
        text="No extra inventory to manage"
        delay={25}
        y={380}
      />
      <BenefitCard
        icon="🕐"
        text="Works alongside your existing business"
        delay={50}
        y={500}
      />
      <BenefitCard
        icon="📱"
        text="Run it from your phone"
        delay={75}
        y={620}
      />
      <BenefitCard
        icon="🆓"
        text="Zero startup cost — always free"
        delay={100}
        y={740}
      />

      <Wilbert animate="idle" scale={0.5} x={320} y={180} flip />

      <Subtitle
        text="YOUR BUSINESS ALREADY HAS CUSTOMERS. NOW EARN MORE FROM WHAT YOU RECOMMEND."
        startFrame={130}
        fontSize={32}
        color="#A0C4E8"
      />
    </AbsoluteFill>
  );
};
