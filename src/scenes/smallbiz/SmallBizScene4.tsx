import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
  spring,
  useVideoConfig,
  Sequence,
  Audio,
  staticFile,
} from "remotion";
import { Wilbert } from "../../components/Wilbert";
import { Subtitle } from "../../components/Subtitle";
import { ScreenShake } from "../../components/ScreenShake";

const BigNumber: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 8, mass: 0.7 },
  });

  const glow = 0.4 + Math.sin(frame * 0.06) * 0.2;

  return (
    <div
      style={{
        position: "absolute",
        top: 200,
        left: "50%",
        transform: `translateX(-50%) scale(${scale})`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 180,
          fontWeight: 900,
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          background: "linear-gradient(135deg, #FFD700, #FFC107, #00C9A7)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: `drop-shadow(0 0 ${40 * glow}px rgba(0,201,167,0.4))`,
          lineHeight: 1,
        }}
      >
        50%
      </div>
      <div
        style={{
          fontSize: 38,
          fontWeight: 300,
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          color: "#A0D8C8",
          letterSpacing: 6,
          marginTop: 8,
        }}
      >
        COMMISSION
      </div>
    </div>
  );
};

const MarginComparison: React.FC<{
  label: string;
  pct: number;
  color: string;
  delay: number;
  y: number;
}> = ({ label, pct, color, delay, y }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;
  if (f < 0) return null;

  const width = interpolate(f, [0, 25], [0, pct], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const opacity = interpolate(f, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", top: y, left: 60, right: 60, opacity }}>
      <div
        style={{
          fontSize: 20,
          color: "#7B9BB8",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          height: 32,
          background: "rgba(255,255,255,0.04)",
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}, ${color}BB)`,
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingRight: 12,
          }}
        >
          <span
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: "#FFF",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
            }}
          >
            {Math.round(width)}%
          </span>
        </div>
      </div>
    </div>
  );
};

export const SmallBizScene4: React.FC = () => {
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

      <ScreenShake startFrame={20} intensity={6} duration={15}>
        <BigNumber />
      </ScreenShake>

      <MarginComparison
        label="Typical retail margin"
        pct={8}
        color="#4A5568"
        delay={65}
        y={530}
      />
      <MarginComparison
        label="Average affiliate program"
        pct={12}
        color="#4A90D9"
        delay={80}
        y={620}
      />
      <MarginComparison
        label="Y'ALL TOO on eligible products"
        pct={50}
        color="#00C9A7"
        delay={95}
        y={710}
      />

      <Wilbert animate="celebrate" scale={0.55} y={200} />

      <Sequence from={15}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.4} />
      </Sequence>

      <Subtitle
        text="THAT'S NOT A SIDE HUSTLE. THAT'S A REAL REVENUE STREAM."
        startFrame={120}
        fontSize={34}
        color="#A0D8C8"
      />
    </AbsoluteFill>
  );
};
