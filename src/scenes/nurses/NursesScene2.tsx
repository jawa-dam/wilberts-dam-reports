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

const PulseLine: React.FC<{
  y: number;
  delay: number;
  text: string;
  color: string;
}> = ({ y, delay, text, color }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;
  if (f < 0) return null;

  const width = interpolate(f, [0, 20], [0, 100], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const textOpacity = interpolate(f, [10, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", top: y, left: 60, right: 60 }}>
      <div
        style={{
          height: 4,
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}, transparent)`,
          borderRadius: 2,
          marginBottom: 12,
          opacity: 0.4,
        }}
      />
      <div
        style={{
          fontSize: 38,
          fontWeight: 600,
          fontFamily: "'Georgia', serif",
          color: "#F0FDFA",
          opacity: textOpacity,
          lineHeight: 1.4,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const NursesScene2: React.FC = () => {
  const frame = useCurrentFrame();

  const headerOpacity = interpolate(frame, [5, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerY = interpolate(frame, [5, 25], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #042F2E 0%, #0D3D3B 50%, #042F2E 100%)",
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
            "radial-gradient(circle, rgba(248,113,113,0.06), transparent 70%)",
          transform: "translateX(-50%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 200,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 56,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#F87171",
            letterSpacing: 4,
          }}
        >
          THE REALITY
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            fontFamily: "'Georgia', serif",
            color: "#F0FDFA",
            marginTop: 8,
          }}
        >
          Heroes Don{"’"}t
          <br />
          Pay Bills.
        </div>
      </div>

      <PulseLine
        y={500}
        delay={30}
        text={"🩺 Double shifts, no overtime pay"}
        color="#F87171"
      />
      <PulseLine
        y={580}
        delay={50}
        text={"💚 Emotionally drained every single day"}
        color="#5EEAD4"
      />
      <PulseLine
        y={660}
        delay={70}
        text={"💸 Student loans from nursing school"}
        color="#F87171"
      />
      <PulseLine
        y={740}
        delay={90}
        text={"❤️ Still showing up because patients need you"}
        color="#5EEAD4"
      />

      <Wilbert animate="idle" scale={0.75} x={-300} y={0} />

      <Sequence from={25}>
        <Audio src={staticFile("audio/sad-violin.mp3")} volume={0.3} />
      </Sequence>

      <Subtitle
        text="YOU CARE FOR EVERYONE ELSE. IT'S TIME SOMEONE CARED ABOUT YOUR INCOME."
        startFrame={110}
        fontSize={52}
        color="#5EEAD4"
      />
    </AbsoluteFill>
  );
};
