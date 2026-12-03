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
import { Wilbert } from "../components/Wilbert";
import { Subtitle } from "../components/Subtitle";
import { WaterParticles } from "../components/WaterParticles";
import { ScreenShake } from "../components/ScreenShake";
import { FlashTransition } from "../components/FlashTransition";

const WaterStreams: React.FC = () => {
  const frame = useCurrentFrame();
  const streams = [
    { x: 200, delay: 20, color: "#00BFFF" },
    { x: 400, delay: 25, color: "#00D4FF" },
    { x: 540, delay: 15, color: "#00E5FF" },
    { x: 680, delay: 25, color: "#00D4FF" },
    { x: 880, delay: 20, color: "#00BFFF" },
  ];

  return (
    <>
      {streams.map((s, i) => {
        const f = frame - s.delay;
        if (f < 0) return null;

        const height = interpolate(f, [0, 40], [0, 800], {
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: s.x - 15,
              top: 400,
              width: 30,
              height,
              background: `linear-gradient(180deg, ${s.color}, transparent)`,
              borderRadius: 15,
              opacity: 0.6,
              filter: `blur(${3 + Math.sin(frame * 0.2 + i) * 2}px)`,
            }}
          />
        );
      })}
    </>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = 120;
  const f = frame - startFrame;

  if (f < 0) return null;

  const bgOpacity = interpolate(f, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleScale = spring({
    frame: Math.max(0, f - 10),
    fps,
    config: { damping: 10 },
  });

  const detailsOpacity = interpolate(f, [30, 45], [0, 1], {
    extrapolateRight: "clamp",
  });

  const ctaScale = spring({
    frame: Math.max(0, f - 50),
    fps,
    config: { damping: 12 },
  });

  const ctaPulse = f > 60 ? 1 + Math.sin((f - 60) * 0.08) * 0.03 : 1;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `rgba(5, 5, 20, ${bgOpacity * 0.95})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
      }}
    >
      {/* Brand name */}
      <div
        style={{
          transform: `scale(${titleScale})`,
          textAlign: "center",
          marginBottom: 40,
        }}
      >
        <div
          style={{
            fontSize: 90,
            fontWeight: 900,
            fontFamily: "'Impact', 'Arial Black', sans-serif",
            background: "linear-gradient(135deg, #00D4FF, #00FF88, #FFD700)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: 8,
            filter: "drop-shadow(0 4px 20px rgba(0,212,255,0.4))",
          }}
        >
          Y'ALL TOO
        </div>
        <div
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: "#AAC8E8",
            fontFamily: "'Helvetica Neue', sans-serif",
            letterSpacing: 12,
            marginTop: 5,
          }}
        >
          AFFILIATE NETWORK
        </div>
      </div>

      {/* Commission */}
      <div
        style={{
          opacity: detailsOpacity,
          textAlign: "center",
          marginBottom: 40,
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#FFD700",
            textShadow: "0 0 30px rgba(255,215,0,0.4)",
          }}
        >
          50% COMMISSION
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#CCDDEE",
            fontFamily: "'Helvetica Neue', sans-serif",
            fontWeight: 500,
            marginTop: 8,
          }}
        >
          ON ELIGIBLE SALES
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: detailsOpacity,
          textAlign: "center",
          marginBottom: 50,
        }}
      >
        <div
          style={{
            fontSize: 36,
            color: "#88CCFF",
            fontFamily: "'Helvetica Neue', sans-serif",
            fontWeight: 600,
            fontStyle: "italic",
          }}
        >
          SHARE KNOWLEDGE. EARN ON QUALIFYING SALES.
        </div>
      </div>

      {/* CTA Button */}
      <div
        style={{
          transform: `scale(${ctaScale * ctaPulse})`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #00D4FF, #0088CC)",
            borderRadius: 20,
            padding: "24px 60px",
            display: "inline-block",
            boxShadow: "0 8px 40px rgba(0,180,255,0.4), inset 0 1px 0 rgba(255,255,255,0.2)",
          }}
        >
          <div
            style={{
              fontSize: 42,
              fontWeight: 900,
              color: "#FFFFFF",
              fontFamily: "'Impact', sans-serif",
              letterSpacing: 4,
            }}
          >
            APPLY FOR FREE
          </div>
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#88AACC",
            marginTop: 20,
            fontFamily: "'Helvetica Neue', sans-serif",
          }}
        >
          payhip.com/auth/register/af6affa00027ddd
        </div>
      </div>

      {/* Disclaimer */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 60,
          right: 60,
          textAlign: "center",
          opacity: detailsOpacity * 0.7,
        }}
      >
        <div
          style={{
            fontSize: 18,
            color: "#667788",
            fontFamily: "'Helvetica Neue', sans-serif",
            lineHeight: 1.5,
          }}
        >
          Approval required. Eligible products only. Terms apply.
        </div>
      </div>
    </div>
  );
};

export const Scene6DamFinale: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #0a1628 0%, #0a2a4a 40%, #0a1628 100%)",
        }}
      />

      <WaterStreams />

      <ScreenShake startFrame={15} intensity={8} duration={20}>
        <Wilbert animate="celebrate" scale={0.85} y={100} />
      </ScreenShake>

      <WaterParticles count={60} startFrame={10} intensity={2} color="#00BFFF" />

      <FlashTransition startFrame={115} color="#FFFFFF" />

      <Sequence from={10}>
        <Audio src={staticFile("audio/water-splash.mp3")} volume={0.5} />
      </Sequence>

      {frame < 120 && (
        <Subtitle
          text="CREATORS! STOP POSTING FOR NOTHING. APPLY TO Y'ALL TOO! LET'S GET THIS DAM FLOWING!"
          startFrame={20}
          fontSize={36}
        />
      )}

      <EndCard />
    </AbsoluteFill>
  );
};
