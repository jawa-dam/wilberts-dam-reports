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

const GradientLine: React.FC<{ y: number; delay: number }> = ({ y, delay }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;
  if (f < 0) return null;

  const width = interpolate(f, [0, 25], [0, 100], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: "50%",
        transform: "translateX(-50%)",
        width: `${width}%`,
        maxWidth: 400,
        height: 2,
        background:
          "linear-gradient(90deg, transparent, rgba(86,200,200,0.3), rgba(139,110,200,0.3), transparent)",
      }}
    />
  );
};

export const FreelancersScene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const brandOpacity = interpolate(frame, [8, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const brandY = interpolate(frame, [8, 28], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const ctaScale = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: { damping: 10, mass: 0.8 },
  });

  const urlOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const disclaimerOpacity = interpolate(frame, [115, 135], [0, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaGlow = 0.3 + Math.sin(frame * 0.06) * 0.15;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #12111e 0%, #181726 40%, #12111e 100%)",
        }}
      />

      <GradientLine y={175} delay={5} />

      <div
        style={{
          position: "absolute",
          top: 200,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: brandOpacity,
          transform: `translateY(${brandY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 300,
            color: "#6E6594",
            letterSpacing: 6,
          }}
        >
          THE
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: 700,
            background: "linear-gradient(135deg, #8B6EC8, #56C8C8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: 3,
            marginTop: 4,
          }}
        >
          {"Y'ALL TOO"}
        </div>
        <div
          style={{
            fontSize: 26,
            fontWeight: 300,
            color: "#9B8EC4",
            letterSpacing: 8,
            marginTop: 4,
          }}
        >
          AFFILIATE NETWORK
        </div>
      </div>

      <GradientLine y={380} delay={25} />

      <div
        style={{
          position: "absolute",
          top: 410,
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 42,
            fontWeight: 300,
            color: "#56C8C8",
          }}
        >
          50% COMMISSION
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#6E6594",
            marginTop: 6,
          }}
        >
          ON ELIGIBLE SALES
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 560,
          left: "50%",
          transform: `translateX(-50%) scale(${ctaScale})`,
        }}
      >
        <div
          style={{
            padding: "20px 65px",
            borderRadius: 50,
            border: "2px solid #56C8C8",
            background: `rgba(86,200,200,${ctaGlow * 0.12})`,
            boxShadow: `0 0 ${30 * ctaGlow}px rgba(86,200,200,0.15)`,
          }}
        >
          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: "#56C8C8",
              letterSpacing: 3,
            }}
          >
            APPLY FOR FREE
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 660,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: urlOpacity,
        }}
      >
        <div
          style={{
            fontSize: 26,
            color: "#8B6EC8",
            letterSpacing: 1,
          }}
        >
          payhip.com/auth/register/af6affa00027ddd
        </div>
      </div>

      <Wilbert animate="celebrate" scale={0.5} y={175} />

      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: disclaimerOpacity,
          padding: "0 60px",
        }}
      >
        <div
          style={{
            fontSize: 20,
            color: "#3B3560",
            lineHeight: 1.5,
          }}
        >
          Approval required. Eligible products only. Terms apply.
        </div>
      </div>

      <Sequence from={10}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.25} />
      </Sequence>

      <Subtitle
        text="DIVERSIFY YOUR INCOME. SIGN UP FREE TODAY."
        startFrame={130}
        fontSize={44}
        color="#56C8C8"
      />
    </AbsoluteFill>
  );
};
