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

const SteelBeam: React.FC<{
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
          height: 6,
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}, ${color}44)`,
          borderRadius: 3,
          marginBottom: 12,
        }}
      />
      <div
        style={{
          fontSize: 38,
          fontWeight: 600,
          fontFamily: "'Helvetica Neue', sans-serif",
          color: "#E7E5E4",
          opacity: textOpacity,
          lineHeight: 1.4,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const ConstructionScene2: React.FC = () => {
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
            "linear-gradient(180deg, #1C1917 0%, #292524 50%, #1C1917 100%)",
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
            "radial-gradient(circle, rgba(249,115,22,0.06), transparent 70%)",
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
            color: "#F97316",
            letterSpacing: 4,
          }}
        >
          THE GRIND
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            fontFamily: "'Impact', sans-serif",
            color: "#E7E5E4",
            marginTop: 8,
          }}
        >
          Your Body Pays
          <br />
          the Price.
        </div>
      </div>

      <SteelBeam
        y={500}
        delay={30}
        text={"🚧 5 AM starts, 12-hour days"}
        color="#F97316"
      />
      <SteelBeam
        y={580}
        delay={50}
        text={"☔ Rain, heat, cold — you work through it"}
        color="#6B7280"
      />
      <SteelBeam
        y={660}
        delay={70}
        text={"🩼 Joints ache by 40, laid off by 50"}
        color="#F97316"
      />
      <SteelBeam
        y={740}
        delay={90}
        text={"💰 Seasonal layoffs drain savings"}
        color="#6B7280"
      />

      <Wilbert animate="idle" scale={0.75} x={-300} y={0} />

      <Sequence from={25}>
        <Audio src={staticFile("audio/sad-violin.mp3")} volume={0.3} />
      </Sequence>

      <Subtitle
        text="YOU BUILD AMERICA. WHO'S BUILDING YOUR FINANCIAL SAFETY NET?"
        startFrame={110}
        fontSize={52}
        color="#F97316"
      />
    </AbsoluteFill>
  );
};
