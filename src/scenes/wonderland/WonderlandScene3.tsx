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

const StepCard: React.FC<{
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

  const slideX = interpolate(f, [0, 20], [800, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const opacity = interpolate(f, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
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
        display: "flex",
        alignItems: "center",
        gap: 20,
      }}
    >
      <div
        style={{
          width: 70,
          height: 70,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${accent}, ${accent}88)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 32,
          fontWeight: 900,
          fontFamily: "'Impact', sans-serif",
          color: "#FFF",
          flexShrink: 0,
          boxShadow: `0 4px 20px ${accent}44`,
        }}
      >
        {number}
      </div>
      <div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            fontFamily: "'Georgia', serif",
            color: "#F0E8F8",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#A8A0B8",
            fontFamily: "'Helvetica Neue', sans-serif",
            marginTop: 4,
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
};

export const WonderlandScene3: React.FC = () => {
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
            "linear-gradient(180deg, #0a0520 0%, #12082e 50%, #0a0520 100%)",
        }}
      />

      {/* Subtle background glow */}
      <div
        style={{
          position: "absolute",
          top: 400,
          left: "50%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(180,100,255,0.08), transparent 70%)",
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
            fontSize: 38,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#B8A8C8",
            letterSpacing: 6,
          }}
        >
          HOW IT WORKS
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 700,
            fontFamily: "'Georgia', serif",
            color: "#E8D8F8",
            marginTop: 8,
          }}
        >
          It's simpler than
          <br />
          you think.
        </div>
      </div>

      <StepCard
        number="1"
        title="Sign up for free"
        desc="No fees. No experience required."
        delay={30}
        y={420}
        accent="#B464F8"
      />
      <StepCard
        number="2"
        title="Pick products you believe in"
        desc="Books, courses, digital tools."
        delay={55}
        y={560}
        accent="#8B64F8"
      />
      <StepCard
        number="3"
        title="Share your unique link"
        desc="Social media, blog, anywhere."
        delay={80}
        y={700}
        accent="#6484F8"
      />
      <StepCard
        number="4"
        title="Earn 50% on every sale"
        desc="Eligible products. Real commissions."
        delay={105}
        y={840}
        accent="#FFB347"
      />

      <Wilbert animate="idle" scale={0.55} x={280} y={200} />

      <Sequence from={50}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.2} />
      </Sequence>

      <Subtitle
        text="NO RÉSUMÉ NEEDED. NO INTERVIEW. JUST SIGN UP AND START SHARING."
        startFrame={120}
        fontSize={34}
        color="#D8C8E8"
      />
    </AbsoluteFill>
  );
};
