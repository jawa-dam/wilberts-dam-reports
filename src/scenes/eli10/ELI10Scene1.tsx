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
import { WaterParticles } from "../../components/WaterParticles";
import { ScreenShake } from "../../components/ScreenShake";
import { FlashTransition } from "../../components/FlashTransition";

const RainbowBurst: React.FC = () => {
  const frame = useCurrentFrame();
  const colors = ["#FF6B6B", "#FFE66D", "#4ECDC4", "#45B7D1", "#96E6A1", "#DDA0DD"];

  return (
    <>
      {colors.map((color, i) => {
        const angle = (i / colors.length) * 360;
        const f = frame - 70;
        if (f < 0) return null;
        const radius = f * 8;
        const x = 540 + Math.cos((angle * Math.PI) / 180) * radius;
        const y = 960 + Math.sin((angle * Math.PI) / 180) * radius;
        const opacity = interpolate(f, [0, 10, 40, 60], [0, 0.8, 0.5, 0], {
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - 30,
              top: y - 30,
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: color,
              opacity,
              boxShadow: `0 0 30px ${color}`,
            }}
          />
        );
      })}
    </>
  );
};

const BouncingEmojis: React.FC = () => {
  const frame = useCurrentFrame();
  const items = ["🎮", "📱", "🎬", "🎨", "🎵"];

  return (
    <>
      {items.map((emoji, i) => {
        const delay = i * 10;
        const f = frame - delay;
        if (f < 0) return null;
        const x = 100 + i * 200;
        const bounce = Math.abs(Math.sin(f * 0.12)) * -80;
        const opacity = interpolate(f, [0, 10], [0, 1], {
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: 500 + bounce,
              fontSize: 80,
              opacity,
              transform: `rotate(${Math.sin(f * 0.1) * 15}deg)`,
            }}
          >
            {emoji}
          </div>
        );
      })}
    </>
  );
};

export const ELI10Scene1: React.FC = () => {
  const frame = useCurrentFrame();

  const titleScale = interpolate(frame, [20, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(2)),
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #1a0533 0%, #0d1b3e 50%, #0a1628 100%)",
        }}
      />

      <BouncingEmojis />
      <RainbowBurst />

      <div
        style={{
          position: "absolute",
          top: 150,
          left: 0,
          right: 0,
          textAlign: "center",
          transform: `scale(${titleScale})`,
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            background: "linear-gradient(135deg, #FF6B6B, #FFE66D, #4ECDC4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: 1.1,
            padding: "0 40px",
            filter: "drop-shadow(0 4px 15px rgba(255,100,100,0.4))",
          }}
        >
          HEY KIDS!
          <br />
          EVER MAKE
          <br />
          COOL STUFF
          <br />
          ONLINE? 🤔
        </div>
      </div>

      <ScreenShake startFrame={70} intensity={12} duration={25}>
        <Sequence from={70}>
          <WaterParticles count={30} intensity={2} color="#4ECDC4" />
        </Sequence>

        <Wilbert animate="entrance" entranceDelay={65} scale={0.85} y={120} />
      </ScreenShake>

      <FlashTransition startFrame={68} color="#4ECDC4" />

      <Sequence from={70}>
        <Audio src={staticFile("audio/water-splash.mp3")} volume={0.5} />
      </Sequence>

      <Subtitle
        text="HEY! YOU KNOW THOSE COOL VIDEOS PEOPLE MAKE ONLINE?"
        startFrame={80}
        fontSize={42}
      />
    </AbsoluteFill>
  );
};
