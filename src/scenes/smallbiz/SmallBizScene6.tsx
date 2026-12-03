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

const GridDots: React.FC = () => {
  const frame = useCurrentFrame();
  const dots = Array.from({ length: 20 }, (_, i) => {
    const seed = i * 43 + 17;
    const x = (seed * 91) % 1080;
    const baseY = (seed * 67) % 1920;
    const twinkle = Math.sin(frame * 0.08 + i * 1.8) * 0.3 + 0.3;

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x,
          top: baseY,
          width: 4,
          height: 4,
          borderRadius: "50%",
          background: "#00C9A7",
          opacity: twinkle,
          boxShadow: "0 0 8px rgba(0,201,167,0.3)",
        }}
      />
    );
  });
  return <>{dots}</>;
};

export const SmallBizScene6: React.FC = () => {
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
            "linear-gradient(180deg, #0a1628 0%, #0f1d30 40%, #0a1628 100%)",
        }}
      />

      <GridDots />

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
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#6B8FA8",
            letterSpacing: 8,
          }}
        >
          THE
        </div>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            background: "linear-gradient(135deg, #00C9A7, #4A90D9, #00C9A7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: 1.2,
            filter: "drop-shadow(0 0 25px rgba(0,201,167,0.3))",
          }}
        >
          Y'ALL TOO
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#7B9BB8",
            letterSpacing: 6,
            marginTop: 6,
          }}
        >
          AFFILIATE NETWORK
        </div>
      </div>

      {/* Commission line */}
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
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#FFD700",
            textShadow: "0 0 15px rgba(255,215,0,0.25)",
          }}
        >
          50% COMMISSION ON ELIGIBLE SALES
        </div>
      </div>

      <Wilbert animate="celebrate" scale={0.6} y={100} />

      {/* CTA button */}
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
            background: "linear-gradient(135deg, #00C9A7, #00B89C)",
            borderRadius: 50,
            padding: "22px 70px",
            boxShadow:
              "0 8px 35px rgba(0,201,167,0.3), 0 0 50px rgba(0,201,167,0.12)",
          }}
        >
          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: "#0a1628",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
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
            color: "#7B9BB8",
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
            color: "#4A6378",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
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
