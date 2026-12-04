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

const OrderLine: React.FC<{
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

export const DoordashScene2: React.FC = () => {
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
            "linear-gradient(180deg, #0F0F0F 0%, #1A1210 50%, #0F0F0F 100%)",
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
            "radial-gradient(circle, rgba(255,107,53,0.06), transparent 70%)",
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
            color: "#FF6B35",
            letterSpacing: 4,
          }}
        >
          THE DASH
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
          The Grind
          <br />
          Never Pays.
        </div>
      </div>

      <OrderLine
        y={500}
        delay={30}
        text={"⛽ Gas, insurance, maintenance — all on you"}
        color="#FF6B35"
      />
      <OrderLine
        y={580}
        delay={50}
        text={"📱 Algorithm decides if you eat tonight"}
        color="#FF3B30"
      />
      <OrderLine
        y={660}
        delay={70}
        text={"⏰ Peak pay vanishes the second you log on"}
        color="#FF6B35"
      />
      <OrderLine
        y={740}
        delay={90}
        text={"❌ No benefits, no sick days, no base salary"}
        color="#FF3B30"
      />

      <Wilbert animate="idle" scale={0.75} x={-300} y={0} />

      <Sequence from={25}>
        <Audio src={staticFile("audio/sad-violin.mp3")} volume={0.3} />
      </Sequence>

      <Subtitle
        text="THE APP PROFITS. YOUR CAR DEPRECIATES. TIME FOR A REAL SIDE HUSTLE."
        startFrame={110}
        fontSize={52}
        color="#FF6B35"
      />
    </AbsoluteFill>
  );
};
