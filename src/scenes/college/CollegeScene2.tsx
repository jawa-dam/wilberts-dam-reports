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

const PhoneIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 8, mass: 0.7 },
  });

  const tilt = Math.sin(frame * 0.06) * 5;
  const glow = 0.5 + Math.sin(frame * 0.08) * 0.3;

  return (
    <div
      style={{
        position: "absolute",
        top: 180,
        left: "50%",
        transform: `translateX(-50%) scale(${scale}) rotate(${tilt}deg)`,
        fontSize: 120,
        filter: `drop-shadow(0 0 ${30 * glow}px rgba(74,124,255,0.5))`,
      }}
    >
      📱
    </div>
  );
};

const NotificationBubble: React.FC<{
  text: string;
  delay: number;
  x: number;
  y: number;
  color: string;
}> = ({ text, delay, x, y, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - delay;
  if (f < 0) return null;

  const scale = spring({
    frame: f,
    fps,
    config: { damping: 12, mass: 0.5 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `scale(${scale})`,
        background: color,
        borderRadius: 20,
        padding: "10px 18px",
        boxShadow: `0 4px 15px ${color}44`,
      }}
    >
      <div
        style={{
          fontSize: 18,
          fontWeight: 700,
          color: "#FFF",
          fontFamily: "'Helvetica Neue', sans-serif",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const CollegeScene2: React.FC = () => {
  const frame = useCurrentFrame();

  const headerOpacity = interpolate(frame, [30, 50], [0, 1], {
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
            "linear-gradient(180deg, #0a0e1a 0%, #0f1525 40%, #0a0e1a 100%)",
        }}
      />

      <PhoneIcon />

      <NotificationBubble text="💰 Sale! +$14.50" delay={45} x={120} y={260} color="#00C853" />
      <NotificationBubble text="💰 Sale! +$22.00" delay={65} x={620} y={320} color="#00C853" />
      <NotificationBubble text="💰 Sale! +$8.75" delay={85} x={200} y={380} color="#00C853" />

      <div
        style={{
          position: "absolute",
          top: 480,
          left: 0,
          right: 0,
          textAlign: "center",
          padding: "0 50px",
          opacity: headerOpacity,
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#FFFFFF",
            lineHeight: 1.3,
          }}
        >
          Your phone is
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #4A7CFF, #00E676)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            already in your hand.
          </span>
        </div>
      </div>

      <Wilbert animate="entrance" entranceDelay={60} scale={0.6} y={200} />

      <Sequence from={20}>
        <Audio src={staticFile("audio/hydraulic.mp3")} volume={0.25} />
      </Sequence>

      <Subtitle
        text="TURN SCREEN TIME INTO INCOME. SERIOUSLY."
        startFrame={90}
        fontSize={36}
        color="#8BB8FF"
      />
    </AbsoluteFill>
  );
};
