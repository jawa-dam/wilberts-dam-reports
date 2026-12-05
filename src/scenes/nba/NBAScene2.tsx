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

const PainLine: React.FC<{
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

export const NBAScene2: React.FC = () => {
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
            "linear-gradient(180deg, #0A0A0A 0%, #1A0A00 50%, #0A0A0A 100%)",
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
            "radial-gradient(circle, rgba(255,107,0,0.06), transparent 70%)",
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
            color: "#FDB927",
            letterSpacing: 4,
          }}
        >
          TECHNICAL FOUL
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
          Your wallet
          <br />
          is getting benched.
        </div>
      </div>

      <PainLine
        y={500}
        delay={30}
        text={"🏀 League Pass $200/yr — and they still black out your team"}
        color="#FF6B00"
      />
      <PainLine
        y={580}
        delay={50}
        text={"👟 $300+ sneakers that sell out in seconds"}
        color="#FDB927"
      />
      <PainLine
        y={660}
        delay={70}
        text={"🎽 $150 jerseys that change every season"}
        color="#FF6B00"
      />
      <PainLine
        y={740}
        delay={90}
        text={"🎟️ $100+ nosebleed seats just to watch your team lose"}
        color="#FDB927"
      />

      <Wilbert animate="idle" scale={0.75} x={-300} y={0} />

      <Sequence from={25}>
        <Audio src={staticFile("audio/sad-violin.mp3")} volume={0.3} />
      </Sequence>

      <Subtitle
        text="LEAGUE PASS. KICKS. JERSEYS. TICKETS. ZERO REAL RETURN."
        startFrame={110}
        fontSize={52}
        color="#FF6B00"
      />
    </AbsoluteFill>
  );
};
