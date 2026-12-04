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
import { FlashTransition } from "../../components/FlashTransition";

const ShelfParticles: React.FC = () => {
  const frame = useCurrentFrame();
  const particles = Array.from({ length: 30 }, (_, i) => {
    const seed = i * 41 + 19;
    const x = (seed * 89) % 1080;
    const baseY = 1920 - ((seed * 71) % 1600);
    const y = baseY - frame * 0.4;
    const size = 2 + (seed % 4);
    const twinkle = Math.sin(frame * 0.12 + i * 2.5) * 0.5 + 0.5;
    const colors = ["#EA580C", "#FBBF24", "#F97316", "#FCD34D"];
    const color = colors[i % colors.length];

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x + Math.sin(frame * 0.025 + i) * 15,
          top: ((y % 2200) + 2200) % 2200 - 200,
          width: size,
          height: size,
          borderRadius: "50%",
          background: color,
          opacity: twinkle * 0.4,
          boxShadow: `0 0 ${size * 2}px ${color}`,
        }}
      />
    );
  });
  return <>{particles}</>;
};

export const WarehouseScene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const brandScale = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 10, mass: 0.8 },
  });

  const ctaOpacity = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaY = interpolate(frame, [60, 80], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const urlOpacity = interpolate(frame, [90, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const disclaimerOpacity = interpolate(frame, [120, 140], [0, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaPulse = 1 + Math.sin(frame * 0.08) * 0.03;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #18181B 0%, #27272A 40%, #18181B 100%)",
        }}
      />

      <ShelfParticles />

      <div
        style={{
          position: "absolute",
          top: 200,
          left: 0,
          right: 0,
          textAlign: "center",
          transform: `scale(${brandScale})`,
        }}
      >
        <div
          style={{
            fontSize: 38,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', sans-serif",
            color: "#A1A1AA",
            letterSpacing: 8,
          }}
        >
          THE
        </div>
        <div
          style={{
            fontSize: 82,
            fontWeight: 800,
            fontFamily: "'Impact', sans-serif",
            background:
              "linear-gradient(135deg, #EA580C, #FBBF24, #EA580C)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: 1.2,
            filter: "drop-shadow(0 0 30px rgba(234,88,12,0.3))",
          }}
        >
          {"Y’ALL TOO"}
        </div>
        <div
          style={{
            fontSize: 34,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', sans-serif",
            color: "#A1A1AA",
            letterSpacing: 6,
            marginTop: 8,
          }}
        >
          AFFILIATE NETWORK
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 440,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: interpolate(frame, [30, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            fontSize: 50,
            fontWeight: 600,
            fontFamily: "'Helvetica Neue', sans-serif",
            color: "#FBBF24",
            textShadow: "0 0 20px rgba(251,191,36,0.3)",
          }}
        >
          50% COMMISSION ON ELIGIBLE SALES
        </div>
      </div>

      <Wilbert animate="celebrate" scale={0.85} y={0} />

      <div
        style={{
          position: "absolute",
          top: 870,
          left: "50%",
          transform: `translateX(-50%) translateY(${ctaY}px) scale(${ctaPulse})`,
          opacity: ctaOpacity,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #EA580C, #C2410C)",
            borderRadius: 50,
            padding: "24px 80px",
            boxShadow:
              "0 8px 40px rgba(234,88,12,0.3), 0 0 60px rgba(234,88,12,0.15)",
          }}
        >
          <div
            style={{
              fontSize: 50,
              fontWeight: 800,
              color: "#FFF",
              fontFamily: "'Helvetica Neue', sans-serif",
              letterSpacing: 2,
            }}
          >
            APPLY FOR FREE
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 980,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: urlOpacity,
        }}
      >
        <div
          style={{
            fontSize: 32,
            color: "#A1A1AA",
            fontFamily: "'Courier New', monospace",
            letterSpacing: 1,
          }}
        >
          payhip.com/auth/register/af6affa00027ddd
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1050,
          left: 60,
          right: 60,
          textAlign: "center",
          opacity: disclaimerOpacity,
        }}
      >
        <div
          style={{
            fontSize: 24,
            color: "#52525B",
            fontFamily: "'Helvetica Neue', sans-serif",
            lineHeight: 1.5,
          }}
        >
          Approval required. Eligible products only. Terms apply.
        </div>
      </div>

      <FlashTransition startFrame={5} color="#EA580C" />

      <Sequence from={5}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.3} />
      </Sequence>
    </AbsoluteFill>
  );
};
