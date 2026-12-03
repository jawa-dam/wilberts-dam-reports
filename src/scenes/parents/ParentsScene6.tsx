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

const WarmParticles: React.FC = () => {
  const frame = useCurrentFrame();
  const particles = Array.from({ length: 18 }, (_, i) => {
    const seed = i * 37 + 11;
    const x = (seed * 97) % 1080;
    const baseY = (seed * 61) % 1920;
    const twinkle = Math.sin(frame * 0.09 + i * 2) * 0.3 + 0.3;
    const colors = ["#FFB74D", "#FF8A65", "#4DB6AC", "#FFD700"];
    const color = colors[i % colors.length];

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x + Math.sin(frame * 0.02 + i) * 10,
          top: baseY,
          width: 4,
          height: 4,
          borderRadius: "50%",
          background: color,
          opacity: twinkle,
          boxShadow: `0 0 6px ${color}`,
        }}
      />
    );
  });
  return <>{particles}</>;
};

export const ParentsScene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const brandScale = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 10, mass: 0.8 },
  });

  const ctaOpacity = interpolate(frame, [55, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaY = interpolate(frame, [55, 75], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const urlOpacity = interpolate(frame, [85, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const disclaimerOpacity = interpolate(frame, [115, 135], [0, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaPulse = 1 + Math.sin(frame * 0.07) * 0.025;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #1a1210 0%, #241a16 40%, #1a1210 100%)",
        }}
      />

      <WarmParticles />

      {/* Brand */}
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
            fontSize: 26,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#A08878",
            letterSpacing: 7,
          }}
        >
          THE
        </div>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            fontFamily: "'Georgia', serif",
            background: "linear-gradient(135deg, #FFB74D, #FF8A65, #FFD700)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: 1.2,
            filter: "drop-shadow(0 0 25px rgba(255,183,77,0.3))",
          }}
        >
          Y'ALL TOO
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', sans-serif",
            color: "#A08878",
            letterSpacing: 5,
            marginTop: 6,
          }}
        >
          AFFILIATE NETWORK
        </div>
      </div>

      {/* Commission */}
      <div
        style={{
          position: "absolute",
          top: 430,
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
            fontSize: 32,
            fontWeight: 600,
            fontFamily: "'Georgia', serif",
            color: "#FFD700",
            textShadow: "0 0 15px rgba(255,215,0,0.2)",
          }}
        >
          50% COMMISSION ON ELIGIBLE SALES
        </div>
      </div>

      <Wilbert animate="celebrate" scale={0.6} y={100} />

      {/* CTA */}
      <div
        style={{
          position: "absolute",
          top: 860,
          left: "50%",
          transform: `translateX(-50%) translateY(${ctaY}px) scale(${ctaPulse})`,
          opacity: ctaOpacity,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #FF8A65, #FFB74D)",
            borderRadius: 50,
            padding: "22px 70px",
            boxShadow:
              "0 8px 35px rgba(255,138,101,0.3), 0 0 50px rgba(255,183,77,0.12)",
          }}
        >
          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: "#1a1210",
              fontFamily: "'Helvetica Neue', sans-serif",
              letterSpacing: 2,
            }}
          >
            APPLY FOR FREE
          </div>
        </div>
      </div>

      {/* URL */}
      <div
        style={{
          position: "absolute",
          top: 968,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: urlOpacity,
        }}
      >
        <div
          style={{
            fontSize: 22,
            color: "#A08878",
            fontFamily: "'Courier New', monospace",
            letterSpacing: 1,
          }}
        >
          payhip.com/auth/register/af6affa00027ddd
        </div>
      </div>

      {/* Disclaimer */}
      <div
        style={{
          position: "absolute",
          top: 1030,
          left: 60,
          right: 60,
          textAlign: "center",
          opacity: disclaimerOpacity,
        }}
      >
        <div
          style={{
            fontSize: 15,
            color: "#6B5B4B",
            fontFamily: "'Helvetica Neue', sans-serif",
            lineHeight: 1.5,
          }}
        >
          Approval required. Eligible products only. Terms apply.
        </div>
      </div>

      <Sequence from={5}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.25} />
      </Sequence>
    </AbsoluteFill>
  );
};
