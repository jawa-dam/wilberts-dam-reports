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
import { Wilbert } from "../components/Wilbert";
import { Subtitle } from "../components/Subtitle";
import { ScreenShake } from "../components/ScreenShake";
import { FlashTransition } from "../components/FlashTransition";

const CourtroomBg: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* Wood panel background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #2a1810 0%, #3a2218 30%, #1a0e08 100%)",
        }}
      />
      {/* Wood grain lines */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: i * 160,
            height: 1,
            background: "rgba(139,90,43,0.15)",
          }}
        />
      ))}
      {/* Judge bench */}
      <div
        style={{
          position: "absolute",
          bottom: 500,
          left: 50,
          right: 50,
          height: 200,
          background:
            "linear-gradient(180deg, #4a2a1a 0%, #3a1a0a 100%)",
          borderRadius: "20px 20px 0 0",
          border: "3px solid #5a3a2a",
          boxShadow: "0 -5px 30px rgba(0,0,0,0.5)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 30,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 60,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#DAA520",
            textShadow: "0 2px 10px rgba(0,0,0,0.8)",
            letterSpacing: 8,
          }}
        >
          ⚖️ DAM COURT ⚖️
        </div>
      </div>
    </div>
  );
};

const Gavel: React.FC = () => {
  const frame = useCurrentFrame();

  const slamFrame = 90;
  const f = frame - slamFrame;

  const rotation =
    f < 0
      ? interpolate(frame, [60, slamFrame], [0, -60], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : f < 8
        ? interpolate(f, [0, 8], [-60, 0], {
            easing: Easing.in(Easing.cubic),
          })
        : f < 15
          ? interpolate(f, [8, 15], [0, -5], {
              easing: Easing.out(Easing.cubic),
            })
          : -5;

  return (
    <div
      style={{
        position: "absolute",
        top: 300,
        right: 150,
        fontSize: 140,
        transformOrigin: "bottom right",
        transform: `rotate(${rotation}deg)`,
        filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.6))",
      }}
    >
      🔨
    </div>
  );
};

const GuiltyStamp: React.FC = () => {
  const frame = useCurrentFrame();
  const f = frame - 100;
  if (f < 0) return null;

  const scale = interpolate(f, [0, 5, 10], [3, 0.9, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const rotation = interpolate(f, [0, 10], [-20, -8], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 650,
        left: "50%",
        transform: `translateX(-50%) scale(${scale}) rotate(${rotation}deg)`,
        fontSize: 72,
        fontWeight: 900,
        fontFamily: "'Impact', sans-serif",
        color: "#FF3333",
        border: "6px solid #FF3333",
        padding: "10px 40px",
        borderRadius: 10,
        textShadow: "0 0 20px rgba(255,0,0,0.5)",
        boxShadow: "0 0 30px rgba(255,0,0,0.3)",
      }}
    >
      CASE CLOSED!
    </div>
  );
};

export const Scene5CreatorRoast: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <CourtroomBg />

      <Gavel />

      <ScreenShake startFrame={95} intensity={20} duration={15}>
        <Wilbert animate="slam" entranceDelay={10} scale={0.75} y={150} />
        <GuiltyStamp />
      </ScreenShake>

      <FlashTransition startFrame={93} color="#FF4444" />

      <Sequence from={90}>
        <Audio src={staticFile("audio/gavel.mp3")} volume={0.7} />
      </Sequence>

      <Subtitle
        text="YOU CAN TALK ABOUT A TOASTER FOR TWENTY MINUTES... BUT CAN'T SHARE A LINK?! CASE CLOSED!"
        startFrame={40}
        fontSize={34}
      />
    </AbsoluteFill>
  );
};
