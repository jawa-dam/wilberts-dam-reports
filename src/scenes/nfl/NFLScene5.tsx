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
            color: "#737373",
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
            background: "linear-gradient(90deg, #D50A0A, #FFB612)",
            borderRadius: 2,
          }}
        />
      </div>
      <div
        style={{
          fontSize: 38,
          fontWeight: 600,
          color: "#E5E5E5",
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

const FootballIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const spin = Math.sin(frame * 0.04) * 15;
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
        transform: `translateX(-50%) rotate(${spin}deg)`,
        fontSize: 100,
        opacity,
        filter: "drop-shadow(0 0 25px rgba(213,10,10,0.3))",
      }}
    >
      {"🏈"}
    </div>
  );
};

export const NFLScene5: React.FC = () => {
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
            "linear-gradient(180deg, #0A0A12 0%, #1A0A0A 50%, #0A0A12 100%)",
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
            "radial-gradient(circle, rgba(213,10,10,0.06), transparent 70%)",
          transform: "translateX(-50%)",
        }}
      />

      <FootballIcon />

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
            color: "#E5E5E5",
          }}
        >
          {"“"}I just want to
          <br />
          watch football...{"”"}
        </div>
      </div>

      <ConcernCard
        concern="I'm not a content creator"
        answer="Drop a link in your fantasy league group chat. They all buy gear."
        delay={35}
        y={500}
      />
      <ConcernCard
        concern="I spend all my money on tickets"
        answer="One sale could cover your next Sunday Ticket subscription."
        delay={65}
        y={650}
      />
      <ConcernCard
        concern="Nobody follows me"
        answer="Every NFL subreddit and Twitter thread has millions shopping for gear."
        delay={95}
        y={800}
      />

      <Wilbert animate="idle" scale={0.75} x={320} y={0} flip />

      <Subtitle
        text="DROP A LINK IN THE FANTASY CHAT. EASIER THAN A FIELD GOAL."
        startFrame={130}
        fontSize={52}
        color="#FFB612"
      />
    </AbsoluteFill>
  );
};
