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

const BrassLine: React.FC<{ y: number; delay: number }> = ({ y, delay }) => {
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
        height: 1,
        background:
          "linear-gradient(90deg, transparent, rgba(184,148,90,0.3), transparent)",
      }}
    />
  );
};

export const VeteransScene6: React.FC = () => {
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
            "linear-gradient(180deg, #0a1628 0%, #0e1e36 40%, #0a1628 100%)",
        }}
      />

      <BrassLine y={175} delay={5} />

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
            fontSize: 22,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#6B7F99",
            letterSpacing: 6,
          }}
        >
          THE
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            fontFamily: "'Georgia', serif",
            background: "linear-gradient(135deg, #B8945A, #D4B06A, #E8D088)",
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
            fontSize: 20,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#8A9BB5",
            letterSpacing: 8,
            marginTop: 4,
          }}
        >
          AFFILIATE NETWORK
        </div>
      </div>

      <BrassLine y={380} delay={25} />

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
            fontSize: 32,
            fontWeight: 300,
            fontFamily: "'Georgia', serif",
            color: "#B8945A",
          }}
        >
          50% COMMISSION
        </div>
        <div
          style={{
            fontSize: 18,
            color: "#6B7F99",
            fontFamily: "'Georgia', serif",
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
            border: "2px solid #B8945A",
            background: `rgba(184,148,90,${ctaGlow * 0.15})`,
            boxShadow: `0 0 ${30 * ctaGlow}px rgba(184,148,90,0.15)`,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              fontFamily: "'Georgia', serif",
              color: "#B8945A",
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
            fontSize: 20,
            fontFamily: "'Georgia', serif",
            color: "#D4B06A",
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
            fontSize: 15,
            color: "#3B4F6B",
            fontFamily: "'Georgia', serif",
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
        text="NEW MISSION STARTS NOW. ENLIST FREE TODAY."
        startFrame={130}
        fontSize={33}
        color="#B8945A"
      />
    </AbsoluteFill>
  );
};
