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

const TicketLine: React.FC<{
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

export const RestaurantScene2: React.FC = () => {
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
            "linear-gradient(180deg, #1A1A1A 0%, #292524 50%, #1A1A1A 100%)",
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
            "radial-gradient(circle, rgba(239,68,68,0.06), transparent 70%)",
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
            color: "#EF4444",
            letterSpacing: 4,
          }}
        >
          THE KITCHEN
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
          The Rush
          <br />
          Never Ends.
        </div>
      </div>

      <TicketLine
        y={500}
        delay={30}
        text={"🔥 Burns, cuts, grease — every single shift"}
        color="#EF4444"
      />
      <TicketLine
        y={580}
        delay={50}
        text={"💵 Tips? Depends on someone else's mood"}
        color="#F59E0B"
      />
      <TicketLine
        y={660}
        delay={70}
        text={"📅 Nights, weekends, holidays — always working"}
        color="#EF4444"
      />
      <TicketLine
        y={740}
        delay={90}
        text={"❌ No sick days, no PTO, no safety net"}
        color="#F59E0B"
      />

      <Wilbert animate="idle" scale={0.75} x={-300} y={0} />

      <Sequence from={25}>
        <Audio src={staticFile("audio/sad-violin.mp3")} volume={0.3} />
      </Sequence>

      <Subtitle
        text="YOU SERVE HUNDREDS A WEEK. WHO'S SERVING YOUR FUTURE?"
        startFrame={110}
        fontSize={52}
        color="#EF4444"
      />
    </AbsoluteFill>
  );
};
