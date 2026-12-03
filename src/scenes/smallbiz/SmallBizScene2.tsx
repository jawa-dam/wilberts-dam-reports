import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
  Sequence,
  Audio,
  staticFile,
  spring,
  useVideoConfig,
} from "remotion";
import { Wilbert } from "../../components/Wilbert";
import { Subtitle } from "../../components/Subtitle";

const GrowthChart: React.FC = () => {
  const frame = useCurrentFrame();

  const bars = [
    { h: 120, delay: 30, color: "#1A5276" },
    { h: 180, delay: 40, color: "#1F6F8B" },
    { h: 160, delay: 50, color: "#2196A6" },
    { h: 240, delay: 60, color: "#00C9A7" },
    { h: 300, delay: 70, color: "#00E6B8" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 280,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        alignItems: "flex-end",
        gap: 24,
        height: 320,
      }}
    >
      {bars.map((bar, i) => {
        const f = frame - bar.delay;
        const height = interpolate(f, [0, 20], [0, bar.h], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const opacity = interpolate(f, [0, 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              width: 60,
              height,
              borderRadius: "8px 8px 0 0",
              background: `linear-gradient(180deg, ${bar.color}, ${bar.color}88)`,
              opacity,
              boxShadow: `0 0 20px ${bar.color}33`,
            }}
          />
        );
      })}
    </div>
  );
};

const TrendArrow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - 85),
    fps,
    config: { damping: 8, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 220,
        right: 180,
        fontSize: 70,
        transform: `scale(${scale}) rotate(-30deg)`,
        filter: "drop-shadow(0 0 15px rgba(0,201,167,0.5))",
      }}
    >
      📈
    </div>
  );
};

export const SmallBizScene2: React.FC = () => {
  const frame = useCurrentFrame();

  const headerOpacity = interpolate(frame, [5, 25], [0, 1], {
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
            "linear-gradient(180deg, #0a1628 0%, #0d1a2e 40%, #0a1628 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 130,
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
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#6B8FA8",
            letterSpacing: 4,
          }}
        >
          INTRODUCING
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 700,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#E8F0F8",
            marginTop: 8,
          }}
        >
          A new revenue stream
        </div>
      </div>

      <GrowthChart />
      <TrendArrow />

      <Wilbert animate="entrance" entranceDelay={60} scale={0.65} y={180} />

      <Sequence from={25}>
        <Audio src={staticFile("audio/hydraulic.mp3")} volume={0.25} />
      </Sequence>

      <Subtitle
        text="ADD AFFILIATE INCOME TO YOUR BUSINESS — NO INVENTORY, NO STAFF"
        startFrame={90}
        fontSize={34}
        color="#A0D8C8"
      />
    </AbsoluteFill>
  );
};
