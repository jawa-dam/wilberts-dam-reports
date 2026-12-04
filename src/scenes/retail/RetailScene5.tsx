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

const ConcernCard: React.FC<{
  concern: string;
  answer: string;
  delay: number;
  y: number;
}> = ({ concern, answer, delay, y }) => {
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
            fontSize: 38,
            color: "#64748B",
            fontFamily: "'Helvetica Neue', sans-serif",
            fontStyle: "italic",
          }}
        >
          {"“"}{concern}{"”"}
        </div>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            width: `${strikeProgress}%`,
            height: 3,
            background: "linear-gradient(90deg, #EF4444, #DC2626)",
            borderRadius: 2,
          }}
        />
      </div>
      <div
        style={{
          fontSize: 38,
          fontWeight: 600,
          color: "#E2E8F0",
          fontFamily: "'Helvetica Neue', sans-serif",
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

const StoreIcon: React.FC = () => {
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
        filter: "drop-shadow(0 0 25px rgba(220,38,38,0.3))",
      }}
    >
      {"🏪"}
    </div>
  );
};

export const RetailScene5: React.FC = () => {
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
            "linear-gradient(180deg, #1A1A2E 0%, #16213E 50%, #1A1A2E 100%)",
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
            "radial-gradient(circle, rgba(220,38,38,0.06), transparent 70%)",
          transform: "translateX(-50%)",
        }}
      />

      <StoreIcon />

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
            fontSize: 60,
            fontWeight: 600,
            fontFamily: "'Impact', sans-serif",
            color: "#E2E8F0",
          }}
        >
          {"“"}I already sell
          <br />
          stuff all day...{"”"}
        </div>
      </div>

      <ConcernCard
        concern="I'm on my feet all shift"
        answer="Share from your phone. 10 seconds between customers."
        delay={35}
        y={500}
      />
      <ConcernCard
        concern="I sell stuff but get zero commission"
        answer="Now you finally earn 50% on eligible sales."
        delay={65}
        y={650}
      />
      <ConcernCard
        concern={"I don’t want another job"}
        answer="It's not a job. It's a link you share."
        delay={95}
        y={800}
      />

      <Wilbert animate="idle" scale={0.75} x={320} y={0} flip />

      <Subtitle
        text="YOU ALREADY RECOMMEND PRODUCTS. NOW GET PAID FOR IT."
        startFrame={130}
        fontSize={52}
        color="#DC2626"
      />
    </AbsoluteFill>
  );
};
