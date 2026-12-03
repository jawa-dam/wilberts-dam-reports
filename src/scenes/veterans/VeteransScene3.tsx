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
            color: "#E8EDF4",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 20,
            color: "#6B7F99",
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

export const VeteransScene3: React.FC = () => {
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
            "linear-gradient(180deg, #0a1628 0%, #0e1e36 50%, #0a1628 100%)",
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
            color: "#6B7F99",
            letterSpacing: 5,
          }}
        >
          MISSION BRIEFING
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 700,
            fontFamily: "'Georgia', serif",
            color: "#E8EDF4",
            marginTop: 8,
          }}
        >
          Simple ops.
          <br />
          Clear objectives.
        </div>
      </div>

      <StepLine
        number="1"
        title="Enlist for free"
        desc="No fees. No catches. Sign up in minutes."
        delay={30}
        y={420}
        accent="#B8945A"
      />
      <StepLine
        number="2"
        title="Recon the products"
        desc="Books, courses, tools worth recommending."
        delay={55}
        y={555}
        accent="#7A8FA8"
      />
      <StepLine
        number="3"
        title="Share with your network"
        desc="Email, social media, word of mouth."
        delay={80}
        y={690}
        accent="#5A8A6B"
      />
      <StepLine
        number="4"
        title="Collect 50% per sale"
        desc="Deposited straight to your account."
        delay={105}
        y={825}
        accent="#D4B06A"
      />

      <Wilbert animate="idle" scale={0.48} x={310} y={180} />

      <Sequence from={50}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.15} />
      </Sequence>

      <Subtitle
        text="FOUR STEPS. ONE MISSION. EARN ON YOUR TERMS."
        startFrame={132}
        fontSize={34}
        color="#B8945A"
      />
    </AbsoluteFill>
  );
};
