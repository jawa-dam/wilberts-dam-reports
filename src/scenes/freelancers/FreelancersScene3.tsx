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
          width: 68,
          height: 68,
          borderRadius: "50%",
          border: `3px solid ${accent}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 32,
          fontWeight: 700,
          color: accent,
          flexShrink: 0,
        }}
      >
        {number}
      </div>
      <div>
        <div
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: "#EDE8F5",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 26,
            color: "#6E6594",
            marginTop: 3,
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
};

export const FreelancersScene3: React.FC = () => {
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
          top: 160,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: headerOpacity,
        }}
      >
        <div
          style={{
            fontSize: 42,
            fontWeight: 300,
            color: "#6E6594",
            letterSpacing: 5,
          }}
        >
          THE WORKFLOW
        </div>
        <div
          style={{
            fontSize: 54,
            fontWeight: 700,
            color: "#EDE8F5",
            marginTop: 8,
          }}
        >
          Simpler than
          <br />
          onboarding a client.
        </div>
      </div>

      <StepLine
        number="1"
        title="Sign up free"
        desc="No contracts. No retainers. Just go."
        delay={30}
        y={420}
        accent="#8B6EC8"
      />
      <StepLine
        number="2"
        title="Pick products you use"
        desc="Tools, courses, resources you'd recommend anyway."
        delay={55}
        y={555}
        accent="#56C8C8"
      />
      <StepLine
        number="3"
        title="Share your link"
        desc="Blog, newsletter, social, DMs."
        delay={80}
        y={690}
        accent="#6EC88B"
      />
      <StepLine
        number="4"
        title="Earn 50% per sale"
        desc="Passive income. No scope creep."
        delay={105}
        y={825}
        accent="#C8B06E"
      />

      <Wilbert animate="idle" scale={0.48} x={310} y={180} />

      <Sequence from={50}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.15} />
      </Sequence>

      <Subtitle
        text="SHARE WHAT YOU USE. GET PAID WHEN OTHERS BUY."
        startFrame={132}
        fontSize={44}
        color="#56C8C8"
      />
    </AbsoluteFill>
  );
};
