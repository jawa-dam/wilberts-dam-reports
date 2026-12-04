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
import { ScreenShake } from "../../components/ScreenShake";

const PizzaAnalogy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pizzaScale = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 10 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 120,
        left: "50%",
        transform: `translateX(-50%) scale(${pizzaScale})`,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 160 }}>🍕</div>
      <div
        style={{
          fontSize: 52,
          fontWeight: 800,
          color: "#FFE66D",
          fontFamily: "'Helvetica Neue', sans-serif",
          textShadow: "0 2px 10px rgba(0,0,0,0.6)",
          marginTop: 5,
        }}
      >
        IMAGINE A PIZZA...
      </div>
    </div>
  );
};

const HalfAndHalf: React.FC = () => {
  const frame = useCurrentFrame();
  const f = frame - 50;
  if (f < 0) return null;

  const splitApart = interpolate(f, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const glow = 0.6 + Math.sin(f * 0.12) * 0.4;

  return (
    <div
      style={{
        position: "absolute",
        top: 400,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: 20 + splitApart * 60,
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: 100,
            transform: `rotate(${-splitApart * 10}deg)`,
          }}
        >
          🍕
        </div>
        <div
          style={{
            fontSize: 46,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#96E6A1",
            textShadow: "0 0 15px rgba(150,230,161,0.5)",
            marginTop: 5,
          }}
        >
          YOUR HALF
        </div>
      </div>
      <div
        style={{
          fontSize: 84,
          fontWeight: 900,
          fontFamily: "'Impact', sans-serif",
          color: "#FFD700",
          filter: `drop-shadow(0 0 ${15 * glow}px rgba(255,215,0,0.5))`,
        }}
      >
        50/50
      </div>
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: 100,
            transform: `rotate(${splitApart * 10}deg)`,
          }}
        >
          🍕
        </div>
        <div
          style={{
            fontSize: 46,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#45B7D1",
            textShadow: "0 0 15px rgba(69,183,209,0.5)",
            marginTop: 5,
          }}
        >
          THEIR HALF
        </div>
      </div>
    </div>
  );
};

const BigFiftyPercent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - 90;
  if (f < 0) return null;

  const scale = spring({
    frame: f,
    fps,
    config: { damping: 8, mass: 0.6 },
  });

  const glow = 0.6 + Math.sin(f * 0.1) * 0.4;

  return (
    <div
      style={{
        position: "absolute",
        top: 680,
        left: "50%",
        transform: `translateX(-50%) scale(${scale})`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 180,
          fontWeight: 900,
          fontFamily: "'Impact', sans-serif",
          background: "linear-gradient(135deg, #FFD700, #FFA500, #FF6B00)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: `drop-shadow(0 0 ${30 * glow}px rgba(255,165,0,0.5))`,
          lineHeight: 1,
        }}
      >
        HALF!
      </div>
      <div
        style={{
          fontSize: 52,
          color: "#FFE66D",
          fontWeight: 700,
          fontFamily: "'Helvetica Neue', sans-serif",
          marginTop: 5,
        }}
      >
        {"THAT'S 50% OF EVERY SALE! 🤯"}
      </div>
    </div>
  );
};

export const ELI10Scene4: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #1a0a2e 0%, #0a1628 50%, #0a0a1a 100%)",
        }}
      />

      <ScreenShake startFrame={90} intensity={10} duration={20}>
        <PizzaAnalogy />
        <HalfAndHalf />
        <BigFiftyPercent />
        <Wilbert animate="celebrate" scale={0.9} y={0} />
      </ScreenShake>

      <Sequence from={85}>
        <WaterParticles count={30} intensity={2} color="#FFD700" />
      </Sequence>

      <Sequence from={85}>
        <Audio src={staticFile("audio/impact.mp3")} volume={0.5} />
      </Sequence>

      <Subtitle
        text="IT'S LIKE SPLITTING A PIZZA 50/50! YOU GET HALF OF EVERY SALE!"
        startFrame={55}
        fontSize={54}
      />
    </AbsoluteFill>
  );
};
