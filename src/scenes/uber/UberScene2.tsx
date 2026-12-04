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

const RideLine: React.FC<{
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
          opacity: 0.5,
        }}
      />
      <div
        style={{
          fontSize: 38,
          fontWeight: 600,
          fontFamily: "'Helvetica Neue', sans-serif",
          color: "#E5E5E5",
          opacity: textOpacity,
          lineHeight: 1.4,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const UberScene2: React.FC = () => {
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
            "linear-gradient(180deg, #000000 0%, #0A0A0A 50%, #000000 100%)",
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
            "radial-gradient(circle, rgba(39,110,241,0.06), transparent 70%)",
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
            fontFamily: "'Helvetica Neue', sans-serif",
            color: "#276EF1",
            letterSpacing: 4,
          }}
        >
          THE RIDE
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            fontFamily: "'Impact', sans-serif",
            color: "#E5E5E5",
            marginTop: 8,
          }}
        >
          The App Keeps
          <br />
          Cutting Rates.
        </div>
      </div>

      <RideLine
        y={500}
        delay={30}
        text={"⛽ Gas, insurance, wear & tear — all yours"}
        color="#276EF1"
      />
      <RideLine
        y={580}
        delay={50}
        text={"📉 Rate cuts every year, surge keeps shrinking"}
        color="#06C167"
      />
      <RideLine
        y={660}
        delay={70}
        text={"🚗 Passengers rate you, app deactivates you"}
        color="#276EF1"
      />
      <RideLine
        y={740}
        delay={90}
        text={"❌ No benefits, no retirement, no guaranteed hours"}
        color="#06C167"
      />

      <Wilbert animate="idle" scale={0.75} x={-300} y={0} />

      <Sequence from={25}>
        <Audio src={staticFile("audio/sad-violin.mp3")} volume={0.3} />
      </Sequence>

      <Subtitle
        text="THE APP TAKES 40%. YOU GET THE MILES. TIME FOR A BETTER DEAL."
        startFrame={110}
        fontSize={52}
        color="#276EF1"
      />
    </AbsoluteFill>
  );
};
