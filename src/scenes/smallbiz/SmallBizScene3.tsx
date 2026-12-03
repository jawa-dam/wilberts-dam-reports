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

const StepRow: React.FC<{
  icon: string;
  title: string;
  desc: string;
  delay: number;
  y: number;
  accent: string;
}> = ({ icon, title, desc, delay, y, accent }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;
  if (f < 0) return null;

  const slideX = interpolate(f, [0, 18], [600, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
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
        transform: `translateX(${slideX}px)`,
        display: "flex",
        alignItems: "center",
        gap: 18,
        background: "rgba(255,255,255,0.03)",
        borderRadius: 16,
        padding: "16px 20px",
        borderLeft: `4px solid ${accent}`,
      }}
    >
      <div style={{ fontSize: 44, flexShrink: 0 }}>{icon}</div>
      <div>
        <div
          style={{
            fontSize: 30,
            fontWeight: 700,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#E8F0F8",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 20,
            color: "#7B9BB8",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            marginTop: 4,
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
};

export const SmallBizScene3: React.FC = () => {
  const frame = useCurrentFrame();

  const headerOpacity = interpolate(frame, [5, 20], [0, 1], {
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
          top: 160,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: headerOpacity,
        }}
      >
        <div
          style={{
            fontSize: 36,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#6B8FA8",
            letterSpacing: 5,
          }}
        >
          HOW IT WORKS
        </div>
        <div
          style={{
            fontSize: 46,
            fontWeight: 700,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#E8F0F8",
            marginTop: 6,
          }}
        >
          Four simple steps
        </div>
      </div>

      <StepRow
        icon="✍️"
        title="Sign up free"
        desc="No franchise fees. No contracts."
        delay={30}
        y={380}
        accent="#00C9A7"
      />
      <StepRow
        icon="🛍️"
        title="Choose products"
        desc="Digital goods your customers already want."
        delay={55}
        y={510}
        accent="#4A90D9"
      />
      <StepRow
        icon="🔗"
        title="Share your link"
        desc="Website, social media, email list."
        delay={80}
        y={640}
        accent="#6BA3D9"
      />
      <StepRow
        icon="💰"
        title="Earn 50% per sale"
        desc="Deposited to your account. That simple."
        delay={105}
        y={770}
        accent="#FFD700"
      />

      <Wilbert animate="idle" scale={0.5} x={300} y={200} />

      <Sequence from={50}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.15} />
      </Sequence>

      <Subtitle
        text="NO INVENTORY. NO SHIPPING. NO CUSTOMER SERVICE HEADACHES."
        startFrame={130}
        fontSize={34}
        color="#A0C4E8"
      />
    </AbsoluteFill>
  );
};
