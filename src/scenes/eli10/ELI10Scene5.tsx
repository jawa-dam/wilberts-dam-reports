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
import { ScreenShake } from "../../components/ScreenShake";
import { FlashTransition } from "../../components/FlashTransition";

const BookReviewScene: React.FC = () => {
  const frame = useCurrentFrame();

  const bookAppear = interpolate(frame, [5, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(2)),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 140,
        left: "50%",
        transform: `translateX(-50%) scale(${bookAppear})`,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 140 }}>📖</div>
      <div
        style={{
          fontSize: 52,
          fontWeight: 800,
          color: "#DDA0DD",
          fontFamily: "'Helvetica Neue', sans-serif",
          textShadow: "0 2px 10px rgba(0,0,0,0.6)",
          marginTop: 10,
        }}
      >
        {"\"THIS BOOK IS SO COOL!\""}
      </div>
    </div>
  );
};

const ForgotTheLink: React.FC = () => {
  const frame = useCurrentFrame();
  const f = frame - 60;
  if (f < 0) return null;

  const appear = interpolate(f, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(2)),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 400,
        left: "50%",
        transform: `translateX(-50%) scale(${appear})`,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 110, marginBottom: 10 }}>🤦</div>
      <div
        style={{
          background: "rgba(255,100,100,0.2)",
          border: "3px solid #FF6B6B",
          borderRadius: 20,
          padding: "24px 44px",
          display: "inline-block",
        }}
      >
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#FF6B6B",
          }}
        >
          BUT FORGOT
          <br />
          THE LINK! 🔗❌
        </div>
      </div>
    </div>
  );
};

const FunnyReaction: React.FC = () => {
  const frame = useCurrentFrame();
  const f = frame - 100;
  if (f < 0) return null;

  const scale = interpolate(f, [0, 5, 10], [3, 0.9, 1], {
    extrapolateRight: "clamp",
  });

  const wobble = Math.sin(f * 0.3) * 5;

  return (
    <div
      style={{
        position: "absolute",
        top: 650,
        left: "50%",
        transform: `translateX(-50%) scale(${scale}) rotate(${wobble}deg)`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg, #FF6B6B, #FF4444)",
          borderRadius: 24,
          padding: "20px 50px",
          display: "inline-block",
          boxShadow: "0 8px 30px rgba(255,0,0,0.3)",
        }}
      >
        <div
          style={{
            fontSize: 62,
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            color: "#FFF",
            letterSpacing: 3,
          }}
        >
          BIG OOPS! 😅
        </div>
      </div>
    </div>
  );
};

export const ELI10Scene5: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #2a1830 0%, #1a1040 50%, #0a0a2a 100%)",
        }}
      />

      <BookReviewScene />
      <ForgotTheLink />

      <ScreenShake startFrame={98} intensity={15} duration={15}>
        <FunnyReaction />
        <Wilbert animate="slam" entranceDelay={15} scale={0.9} y={0} />
      </ScreenShake>

      <FlashTransition startFrame={96} color="#FF6B6B" />

      <Sequence from={95}>
        <Audio src={staticFile("audio/gavel.mp3")} volume={0.5} />
      </Sequence>

      <Subtitle
        text="YOU TOLD EVERYONE ABOUT THE COOLEST BOOK EVER... BUT FORGOT YOUR LINK?! BIG OOPS!"
        startFrame={60}
        fontSize={50}
      />
    </AbsoluteFill>
  );
};
