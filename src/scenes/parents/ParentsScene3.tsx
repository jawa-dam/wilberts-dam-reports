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

const StepBubble: React.FC<{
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

  const slideX = interpolate(f, [0, 18], [500, 0], {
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
        background: "rgba(255,240,230,0.04)",
        borderRadius: 20,
        padding: "16px 20px",
      }}
    >
      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${accent}, ${accent}88)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 28,
          fontWeight: 900,
          fontFamily: "'Georgia', serif",
          color: "#FFF",
          flexShrink: 0,
          boxShadow: `0 4px 15px ${accent}33`,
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
            color: "#FFF0E6",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 20,
            color: "#B8988A",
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

export const ParentsScene3: React.FC = () => {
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
            "linear-gradient(180deg, #1a1210 0%, #221816 50%, #1a1210 100%)",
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
            color: "#B8988A",
            letterSpacing: 5,
          }}
        >
          HOW IT WORKS
        </div>
        <div
          style={{
            fontSize: 46,
            fontWeight: 700,
            fontFamily: "'Georgia', serif",
            color: "#FFF0E6",
            marginTop: 6,
          }}
        >
          Simpler than
          <br />
          a school form.
        </div>
      </div>

      <StepBubble
        number="1"
        title="Sign up for free"
        desc="Takes less time than making a snack."
        delay={30}
        y={410}
        accent="#FF8A65"
      />
      <StepBubble
        number="2"
        title="Pick what you love"
        desc="Books, courses, tools you'd actually use."
        delay={55}
        y={545}
        accent="#FFB74D"
      />
      <StepBubble
        number="3"
        title="Share with your circle"
        desc="Parent groups, social, your own way."
        delay={80}
        y={680}
        accent="#4DB6AC"
      />
      <StepBubble
        number="4"
        title="Earn 50% per sale"
        desc="Real money. Not coupon codes."
        delay={105}
        y={815}
        accent="#FFD700"
      />

      <Wilbert animate="idle" scale={0.5} x={300} y={180} />

      <Sequence from={50}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.15} />
      </Sequence>

      <Subtitle
        text="NO BOSS. NO SCHEDULE. NO COMMUTE. JUST YOUR PHONE AND A FEW MINUTES."
        startFrame={130}
        fontSize={32}
        color="#F0C8A8"
      />
    </AbsoluteFill>
  );
};
