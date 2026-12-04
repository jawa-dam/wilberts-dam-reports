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
          width: 80,
          height: 80,
          borderRadius: 16,
          background: `linear-gradient(135deg, ${accent}, ${accent}88)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 40,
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
            fontSize: 40,
            fontWeight: 700,
            fontFamily: "'Helvetica Neue', sans-serif",
            color: "#E5E5E5",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#A3A3A3",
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

export const UberScene3: React.FC = () => {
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
            "linear-gradient(180deg, #000000 0%, #0A0A0A 50%, #000000 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 400,
          left: "50%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(39,110,241,0.06), transparent 70%)",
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
            fontSize: 48,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', sans-serif",
            color: "#A3A3A3",
            letterSpacing: 6,
          }}
        >
          THE DESTINATION
        </div>
        <div
          style={{
            fontSize: 66,
            fontWeight: 700,
            fontFamily: "'Impact', sans-serif",
            color: "#E5E5E5",
            marginTop: 8,
          }}
        >
          Easier than finding
          <br />
          airport pickup.
        </div>
      </div>

      <StepCard
        number="1"
        title="Sign up for free"
        desc="No vehicle inspection. No background check."
        delay={30}
        y={420}
        accent="#276EF1"
      />
      <StepCard
        number="2"
        title="Pick products drivers use"
        desc="Dash cams, phone mounts, seat covers, chargers."
        delay={55}
        y={560}
        accent="#06C167"
      />
      <StepCard
        number="3"
        title="Share your link"
        desc="Driver forums, rideshare groups, social media."
        delay={80}
        y={700}
        accent="#276EF1"
      />
      <StepCard
        number="4"
        title="Earn 50% on every sale"
        desc="Eligible products. Real commissions."
        delay={105}
        y={840}
        accent="#276EF1"
      />

      <Wilbert animate="idle" scale={0.8} x={280} y={0} />

      <Sequence from={50}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.2} />
      </Sequence>

      <Subtitle
        text="NO RIDES. NO PASSENGERS. NO RATINGS. JUST SIGN UP."
        startFrame={120}
        fontSize={52}
        color="#276EF1"
      />
    </AbsoluteFill>
  );
};
