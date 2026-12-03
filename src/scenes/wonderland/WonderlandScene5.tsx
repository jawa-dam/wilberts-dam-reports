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

const FearCard: React.FC<{
  fear: string;
  answer: string;
  delay: number;
  y: number;
}> = ({ fear, answer, delay, y }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - delay;
  if (f < 0) return null;

  const slideX = interpolate(f, [0, 18], [-600, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const opacity = interpolate(f, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });

  const strikeProgress = interpolate(f, [20, 35], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const answerOpacity = interpolate(f, [30, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const answerScale = spring({
    frame: Math.max(0, f - 30),
    fps,
    config: { damping: 10, mass: 0.6 },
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
      }}
    >
      <div style={{ position: "relative", display: "inline-block" }}>
        <div
          style={{
            fontSize: 30,
            color: "#8B7898",
            fontFamily: "'Georgia', serif",
            fontStyle: "italic",
          }}
        >
          "{fear}"
        </div>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            width: `${strikeProgress}%`,
            height: 3,
            background: "linear-gradient(90deg, #B464F8, #FFD700)",
            borderRadius: 2,
          }}
        />
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 600,
          color: "#E8D8F8",
          fontFamily: "'Georgia', serif",
          marginTop: 10,
          opacity: answerOpacity,
          transform: `scale(${answerScale})`,
          transformOrigin: "left center",
        }}
      >
        {answer}
      </div>
    </div>
  );
};

const ShieldIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.9 + Math.sin(frame * 0.06) * 0.1;
  const opacity = interpolate(frame, [5, 25], [0, 0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 140,
        left: "50%",
        transform: `translateX(-50%) scale(${pulse})`,
        fontSize: 100,
        opacity,
        filter: "drop-shadow(0 0 25px rgba(180,100,248,0.4))",
      }}
    >
      🛡️
    </div>
  );
};

export const WonderlandScene5: React.FC = () => {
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
            "linear-gradient(180deg, #0a0520 0%, #0e0628 50%, #0a0520 100%)",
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
            "radial-gradient(circle, rgba(180,100,248,0.06), transparent 70%)",
          transform: "translateX(-50%)",
        }}
      />

      <ShieldIcon />

      <div
        style={{
          position: "absolute",
          top: 280,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: headerOpacity,
        }}
      >
        <div
          style={{
            fontSize: 44,
            fontWeight: 600,
            fontFamily: "'Georgia', serif",
            color: "#E8D8F8",
          }}
        >
          "But I have no
          <br />
          experience..."
        </div>
      </div>

      <FearCard
        fear="I don't know marketing"
        answer="You just share a link. That's it."
        delay={35}
        y={500}
      />
      <FearCard
        fear="I need money to start"
        answer="It's free. Zero startup cost."
        delay={65}
        y={650}
      />
      <FearCard
        fear="I need a website"
        answer="A phone and social media is enough."
        delay={95}
        y={800}
      />

      <Wilbert animate="idle" scale={0.5} x={320} y={250} flip />

      <Subtitle
        text="NO SKILLS TEST. NO STARTUP FEES. JUST YOU AND YOUR LINK."
        startFrame={130}
        fontSize={34}
        color="#D8C8E8"
      />
    </AbsoluteFill>
  );
};
