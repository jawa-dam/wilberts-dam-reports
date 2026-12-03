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
          fontSize: 36,
          opacity: checkOpacity,
          color: "#6EC88B",
          flexShrink: 0,
          marginTop: 2,
        }}
      >
        {"✓"}
      </div>
      <div>
        <div
          style={{
            fontSize: 30,
            fontWeight: 300,
            color: "#6E6594",
            textDecoration: "line-through",
            opacity: 0.7,
          }}
        >
          {concern}
        </div>
        <div
          style={{
            fontSize: 34,
            fontWeight: 600,
            color: "#EDE8F5",
            marginTop: 6,
          }}
        >
          {answer}
        </div>
      </div>
    </div>
  );
};

export const FreelancersScene5: React.FC = () => {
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
            "linear-gradient(180deg, #12111e 0%, #181726 50%, #12111e 100%)",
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
            fontSize: 48,
            fontWeight: 300,
            color: "#6E6594",
            letterSpacing: 3,
          }}
        >
          YEAH, BUT...
        </div>
      </div>

      <ConcernCard
        concern={'"I barely have time for my own clients"'}
        answer="Share once, earn forever. No deliverables."
        delay={25}
        y={340}
      />
      <ConcernCard
        concern={'"Affiliate marketing sounds spammy"'}
        answer={"You’re recommending tools you actually use."}
        delay={55}
        y={490}
      />
      <ConcernCard
        concern={'"What if I only have a small audience?"'}
        answer="Quality beats quantity. One sale = 50%."
        delay={85}
        y={640}
      />
      <ConcernCard
        concern={'"I don\'t want another platform to manage"'}
        answer="Grab your link. Share it. Done."
        delay={115}
        y={790}
      />

      <Wilbert animate="idle" scale={0.42} x={340} y={235} />

      <Sequence from={40}>
        <Audio src={staticFile("audio/hydraulic.mp3")} volume={0.12} />
      </Sequence>

      <Subtitle
        text="YOU ALREADY RECOMMEND STUFF. NOW GET PAID FOR IT."
        startFrame={148}
        fontSize={44}
        color="#56C8C8"
      />
    </AbsoluteFill>
  );
};
