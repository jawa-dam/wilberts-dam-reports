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

const StepLine: React.FC<{
  number: string;
  title: string;
  desc: string;
  delay: number;
  y: number;
  accent: string;
}> = ({ number, title, desc, delay, y, accent }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;
  if (f < 0) return null;

  const slideX = interpolate(f, [0, 20], [500, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const opacity = interpolate(f, [0, 14], [0, 1], {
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
      }}
    >
      <div
        style={{
          width: 58,
          height: 58,
          borderRadius: "50%",
          border: `3px solid ${accent}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 26,
          fontWeight: 700,
          fontFamily: "'Georgia', serif",
          color: accent,
          flexShrink: 0,
        }}
      >
        {number}
      </div>
      <div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            fontFamily: "'Georgia', serif",
            color: "#F5EDE0",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 20,
            color: "#8B7B6B",
            fontFamily: "'Georgia', serif",
            marginTop: 3,
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
};

export const RetireesScene3: React.FC = () => {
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
            "linear-gradient(180deg, #1a1412 0%, #1e1614 50%, #1a1412 100%)",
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
            fontSize: 34,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#8B7B6B",
            letterSpacing: 5,
          }}
        >
          HOW IT WORKS
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 700,
            fontFamily: "'Georgia', serif",
            color: "#F5EDE0",
            marginTop: 8,
          }}
        >
          Straightforward.
          <br />
          No tricks.
        </div>
      </div>

      <StepLine
        number="1"
        title="Sign up for free"
        desc="No fees. No fine print surprises."
        delay={30}
        y={420}
        accent="#C5963A"
      />
      <StepLine
        number="2"
        title="Browse products you trust"
        desc="Books, courses, helpful tools."
        delay={55}
        y={555}
        accent="#8B6B2A"
      />
      <StepLine
        number="3"
        title="Share with people you know"
        desc="Email, Facebook, word of mouth."
        delay={80}
        y={690}
        accent="#6B8B5A"
      />
      <StepLine
        number="4"
        title="Earn 50% on each sale"
        desc="Deposited right to your account."
        delay={105}
        y={825}
        accent="#D4A84A"
      />

      <Wilbert animate="idle" scale={0.48} x={310} y={180} />

      <Sequence from={50}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.15} />
      </Sequence>

      <Subtitle
        text="SHARE WHAT YOU BELIEVE IN. GET PAID WHEN PEOPLE BUY."
        startFrame={132}
        fontSize={34}
        color="#D4B896"
      />
    </AbsoluteFill>
  );
};
