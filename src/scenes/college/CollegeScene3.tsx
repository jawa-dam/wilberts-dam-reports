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

const StepPill: React.FC<{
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

  const slideY = interpolate(f, [0, 16], [80, 0], {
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
        transform: `translateY(${slideY}px)`,
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: `linear-gradient(135deg, ${accent}15, ${accent}08)`,
        borderRadius: 24,
        padding: "16px 20px",
        border: `1px solid ${accent}25`,
      }}
    >
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: 16,
          background: accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 26,
          fontWeight: 900,
          fontFamily: "'Helvetica Neue', sans-serif",
          color: "#FFF",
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
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#F0F4FF",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 19,
            color: "#7B8FA8",
            fontFamily: "'Helvetica Neue', sans-serif",
            marginTop: 3,
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
};

export const CollegeScene3: React.FC = () => {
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
            "linear-gradient(180deg, #0a0e1a 0%, #111827 50%, #0a0e1a 100%)",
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
            fontSize: 32,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#6B7FA0",
            letterSpacing: 5,
          }}
        >
          HOW IT WORKS
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#F0F4FF",
            marginTop: 6,
          }}
        >
          Easier than registration.
        </div>
      </div>

      <StepPill
        number="1"
        title="Sign up free"
        desc="Faster than adding a class. No fees."
        delay={28}
        y={395}
        accent="#4A7CFF"
      />
      <StepPill
        number="2"
        title="Pick products"
        desc="Study guides, courses, digital tools."
        delay={52}
        y={530}
        accent="#7C4DFF"
      />
      <StepPill
        number="3"
        title="Post your link"
        desc="Stories, TikTok, group chats, anywhere."
        delay={76}
        y={665}
        accent="#00E676"
      />
      <StepPill
        number="4"
        title="Get 50% per sale"
        desc="Real cash. Not pizza coupons."
        delay={100}
        y={800}
        accent="#FFD600"
      />

      <Wilbert animate="idle" scale={0.48} x={310} y={180} />

      <Sequence from={45}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.15} />
      </Sequence>

      <Subtitle
        text="NO RESUME. NO INTERVIEW. NO SHIFTS. JUST SHARE AND EARN."
        startFrame={128}
        fontSize={34}
        color="#8BB8FF"
      />
    </AbsoluteFill>
  );
};
