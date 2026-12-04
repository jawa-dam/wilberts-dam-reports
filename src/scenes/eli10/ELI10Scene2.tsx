import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
  Sequence,
  Audio,
  staticFile,
} from "remotion";
import { Wilbert } from "../../components/Wilbert";
import { Subtitle } from "../../components/Subtitle";

const LemonadeStand: React.FC = () => {
  const frame = useCurrentFrame();
  const appear = interpolate(frame, [5, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 160,
        left: "50%",
        transform: `translateX(-50%) scale(${appear})`,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 150 }}>🍋</div>
      <div
        style={{
          fontSize: 60,
          fontWeight: 900,
          fontFamily: "'Impact', sans-serif",
          color: "#FFE66D",
          textShadow: "0 2px 10px rgba(0,0,0,0.6)",
          marginTop: -10,
        }}
      >
        LEMONADE STAND
      </div>
      <div
        style={{
          fontSize: 44,
          color: "#AAA",
          fontFamily: "'Helvetica Neue', sans-serif",
          marginTop: 5,
        }}
      >
        (but on the internet!)
      </div>
    </div>
  );
};

const FreeSignProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const f = frame - 60;
  if (f < 0) return null;

  const appear = interpolate(f, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(2)),
  });

  const wobble = Math.sin(f * 0.2) * 5;

  return (
    <div
      style={{
        position: "absolute",
        top: 440,
        left: "50%",
        transform: `translateX(-50%) scale(${appear}) rotate(${wobble}deg)`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          background: "#FF4444",
          borderRadius: 20,
          padding: "24px 55px",
          display: "inline-block",
          border: "4px solid #FF6666",
          boxShadow: "0 8px 30px rgba(255,0,0,0.3)",
        }}
      >
        <div
          style={{
            fontSize: 76,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#FFF",
          }}
        >
          FREE! 😱
        </div>
      </div>
      <div
        style={{
          fontSize: 80,
          marginTop: 20,
        }}
      >
        😵
      </div>
      <div
        style={{
          fontSize: 48,
          color: "#FF8888",
          fontWeight: 700,
          fontFamily: "'Helvetica Neue', sans-serif",
          marginTop: 5,
        }}
      >
        {"WAIT... THAT'S NOT RIGHT!"}
      </div>
    </div>
  );
};

const CoinAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const coins = Array.from({ length: 8 }, (_, i) => {
    const f = frame - 40 - i * 5;
    if (f < 0 || f > 50) return null;
    const x = 100 + (i % 4) * 250;
    const y = 300 + Math.floor(i / 4) * 200 - f * 3;
    const opacity = interpolate(f, [0, 5, 40, 50], [0, 1, 1, 0], {
      extrapolateRight: "clamp",
    });
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x,
          top: y,
          fontSize: 60,
          opacity,
          transform: `rotate(${f * 10}deg)`,
        }}
      >
        🪙
      </div>
    );
  });

  return <>{coins}</>;
};

export const ELI10Scene2: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #1a1a3e 0%, #2a1a4e 50%, #0a0a2a 100%)",
        }}
      />

      <LemonadeStand />
      <CoinAnimation />
      <FreeSignProblem />

      <Wilbert animate="idle" scale={0.85} x={280} y={0} />

      <Sequence from={90}>
        <Audio src={staticFile("audio/sad-violin.mp3")} volume={0.35} />
      </Sequence>

      <Subtitle
        text="IMAGINE GIVING AWAY LEMONADE FOR FREE... EVERY SINGLE DAY! THAT'S WHAT SOME CREATORS DO!"
        startFrame={60}
        fontSize={50}
      />
    </AbsoluteFill>
  );
};
