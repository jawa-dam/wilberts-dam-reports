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
import { WaterParticles } from "../../components/WaterParticles";
import { FlashTransition } from "../../components/FlashTransition";

const WaterFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const streams = [
    { x: 150, delay: 10, color: "#4ECDC4" },
    { x: 350, delay: 15, color: "#45B7D1" },
    { x: 540, delay: 8, color: "#96E6A1" },
    { x: 730, delay: 15, color: "#45B7D1" },
    { x: 930, delay: 10, color: "#4ECDC4" },
  ];

  return (
    <>
      {streams.map((s, i) => {
        const f = frame - s.delay;
        if (f < 0) return null;
        const height = interpolate(f, [0, 30], [0, 600], {
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: s.x - 20,
              top: 300,
              width: 40,
              height,
              background: `linear-gradient(180deg, ${s.color}, transparent)`,
              borderRadius: 20,
              opacity: 0.5,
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
  const startFrame = 110;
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

  const detailsOpacity = interpolate(f, [25, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  const ctaScale = spring({
    frame: Math.max(0, f - 45),
    fps,
    config: { damping: 12 },
  });

  const ctaPulse = f > 55 ? 1 + Math.sin((f - 55) * 0.08) * 0.03 : 1;

  const starEmojis = ["⭐", "🌟", "✨", "💫"];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `rgba(5, 5, 25, ${bgOpacity * 0.95})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
      }}
    >
      {/* Floating stars */}
      {starEmojis.map((star, i) => {
        const sf = f - 20 - i * 5;
        if (sf < 0) return null;
        const x = 150 + i * 250;
        const y = 200 + Math.sin(sf * 0.08 + i) * 40;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              fontSize: 50,
              opacity: 0.6,
              transform: `rotate(${sf * 2}deg)`,
            }}
          >
            {star}
          </div>
        );
      })}

      {/* Brand */}
      <div
        style={{
          transform: `scale(${titleScale})`,
          textAlign: "center",
          marginBottom: 30,
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 900,
            fontFamily: "'Impact', 'Arial Black', sans-serif",
            background: "linear-gradient(135deg, #4ECDC4, #96E6A1, #FFE66D)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: 6,
            filter: "drop-shadow(0 4px 20px rgba(78,205,196,0.4))",
          }}
        >
          Y'ALL TOO
        </div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: "#AAC8E8",
            fontFamily: "'Helvetica Neue', sans-serif",
            letterSpacing: 10,
            marginTop: 5,
          }}
        >
          AFFILIATE NETWORK
        </div>
      </div>

      {/* Simple explanation */}
      <div
        style={{
          opacity: detailsOpacity,
          textAlign: "center",
          marginBottom: 30,
        }}
      >
        <div
          style={{
            fontSize: 42,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#FFD700",
            textShadow: "0 0 20px rgba(255,215,0,0.4)",
          }}
        >
          SHARE COOL STUFF 📚
        </div>
        <div
          style={{
            fontSize: 42,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#96E6A1",
            textShadow: "0 0 20px rgba(150,230,161,0.4)",
            marginTop: 10,
          }}
        >
          EARN HALF! 💰
        </div>
        <div
          style={{
            fontSize: 26,
            color: "#CCDDEE",
            fontFamily: "'Helvetica Neue', sans-serif",
            fontWeight: 500,
            marginTop: 15,
          }}
        >
          50% commission on eligible sales
        </div>
      </div>

      {/* CTA */}
      <div
        style={{
          transform: `scale(${ctaScale * ctaPulse})`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #4ECDC4, #45B7D1)",
            borderRadius: 24,
            padding: "22px 55px",
            display: "inline-block",
            boxShadow: "0 8px 40px rgba(78,205,196,0.4), inset 0 1px 0 rgba(255,255,255,0.2)",
          }}
        >
          <div
            style={{
              fontSize: 40,
              fontWeight: 900,
              color: "#FFFFFF",
              fontFamily: "'Impact', sans-serif",
              letterSpacing: 3,
            }}
          >
            JOIN FOR FREE! 🎉
          </div>
        </div>
        <div
          style={{
            fontSize: 20,
            color: "#88AACC",
            marginTop: 18,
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
            fontSize: 16,
            color: "#667788",
            fontFamily: "'Helvetica Neue', sans-serif",
            lineHeight: 1.5,
          }}
        >
          Approval required. Eligible products only. Terms apply.
          <br />
          Ask a grown-up before signing up!
        </div>
      </div>
    </div>
  );
};

export const ELI10Scene6: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #0a1628 0%, #0d2a3e 40%, #0a1628 100%)",
        }}
      />

      <WaterFlow />

      <Wilbert animate="celebrate" scale={0.8} y={120} />

      <WaterParticles count={50} startFrame={5} intensity={2} color="#4ECDC4" />

      <FlashTransition startFrame={108} color="#FFFFFF" />

      <Sequence from={5}>
        <Audio src={staticFile("audio/water-splash.mp3")} volume={0.5} />
      </Sequence>

      {frame < 110 && (
        <Subtitle
          text="TELL YOUR FAVORITE GROWN-UP CREATOR! Y'ALL TOO! LET'S GET THIS DAM FLOWING!"
          startFrame={15}
          fontSize={36}
        />
      )}

      <EndCard />
    </AbsoluteFill>
  );
};
