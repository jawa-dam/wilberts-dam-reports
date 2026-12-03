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

const ConcernCard: React.FC<{
  concern: string;
  answer: string;
  delay: number;
  y: number;
}> = ({ concern, answer, delay, y }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;
  if (f < 0) return null;

  const opacity = interpolate(f, [0, 14], [0, 1], {
    extrapolateRight: "clamp",
  });

  const slideX = interpolate(f, [0, 18], [-400, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const checkOpacity = interpolate(f, [18, 28], [0, 1], {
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
        alignItems: "flex-start",
        gap: 16,
      }}
    >
      <div
        style={{
          fontSize: 28,
          opacity: checkOpacity,
          color: "#6B8B5A",
          flexShrink: 0,
          marginTop: 2,
        }}
      >
        ✓
      </div>
      <div>
        <div
          style={{
            fontSize: 23,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#8B7B6B",
            textDecoration: "line-through",
            opacity: 0.7,
          }}
        >
          {concern}
        </div>
        <div
          style={{
            fontSize: 26,
            fontWeight: 600,
            fontFamily: "'Georgia', serif",
            color: "#F5EDE0",
            marginTop: 6,
          }}
        >
          {answer}
        </div>
      </div>
    </div>
  );
};

export const RetireesScene5: React.FC = () => {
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
          top: 170,
          left: 0,
          right: 0,
          textAlign: "center",
          padding: "0 50px",
          opacity: headerOpacity,
        }}
      >
        <div
          style={{
            fontSize: 38,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#8B7B6B",
            letterSpacing: 3,
          }}
        >
          YOU MIGHT THINK...
        </div>
      </div>

      <ConcernCard
        concern={'"I\'m not tech-savvy enough"'}
        answer="If you can send an email, you can do this."
        delay={25}
        y={340}
      />
      <ConcernCard
        concern={'"Isn\'t this one of those schemes?"'}
        answer="No inventory. No recruiting. Just sharing."
        delay={55}
        y={490}
      />
      <ConcernCard
        concern={'"I don\'t want a second job"'}
        answer={"It’s not a job. Share when you feel like it."}
        delay={85}
        y={640}
      />
      <ConcernCard
        concern={'"What if nobody buys?"'}
        answer={"Zero risk. You only earn — never owe."}
        delay={115}
        y={790}
      />

      <Wilbert animate="idle" scale={0.42} x={340} y={235} />

      <Sequence from={40}>
        <Audio src={staticFile("audio/hydraulic.mp3")} volume={0.12} />
      </Sequence>

      <Subtitle
        text="NO TECH DEGREE NEEDED. JUST YOUR GOOD JUDGMENT."
        startFrame={148}
        fontSize={33}
        color="#D4B896"
      />
    </AbsoluteFill>
  );
};
