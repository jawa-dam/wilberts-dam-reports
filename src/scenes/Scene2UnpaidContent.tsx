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

const FlyingNotification: React.FC<{
  emoji: string;
  delay: number;
  startX: number;
  startY: number;
}> = ({ emoji, delay, startX, startY }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;
  if (f < 0) return null;

  const y = startY - f * 4;
  const x = startX + Math.sin(f * 0.2) * 30;
  const opacity = interpolate(f, [0, 5, 30, 40], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });
  const scale = interpolate(f, [0, 10], [0.3, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(2)),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        fontSize: 50,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {emoji}
    </div>
  );
};

const EmptyWallet: React.FC = () => {
  const frame = useCurrentFrame();
  const appear = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(2)),
  });

  const walletOpen = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 350,
        left: "50%",
        transform: `translateX(-50%) scale(${appear})`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 160,
          transform: `rotateX(${walletOpen * 20}deg)`,
        }}
      >
        👛
      </div>
      {walletOpen > 0.5 && (
        <div
          style={{
            fontSize: 48,
            color: "#FF6B6B",
            fontWeight: 900,
            fontFamily: "'Impact', sans-serif",
            textShadow: "0 2px 10px rgba(0,0,0,0.8)",
            opacity: interpolate(frame, [90, 100], [0, 1], {
              extrapolateRight: "clamp",
            }),
            marginTop: -20,
          }}
        >
          EMPTY! 💸
        </div>
      )}
    </div>
  );
};

export const Scene2UnpaidContent: React.FC = () => {
  const frame = useCurrentFrame();

  const notifications = [
    { emoji: "❤️", delay: 5, startX: 100, startY: 800 },
    { emoji: "👍", delay: 10, startX: 800, startY: 900 },
    { emoji: "🔔", delay: 15, startX: 300, startY: 700 },
    { emoji: "👀", delay: 20, startX: 700, startY: 850 },
    { emoji: "💬", delay: 25, startX: 500, startY: 750 },
    { emoji: "🔥", delay: 30, startX: 200, startY: 950 },
    { emoji: "⭐", delay: 35, startX: 900, startY: 700 },
    { emoji: "❤️", delay: 40, startX: 600, startY: 800 },
    { emoji: "🎉", delay: 45, startX: 400, startY: 900 },
    { emoji: "👏", delay: 50, startX: 150, startY: 750 },
  ];

  const viewCount = Math.floor(
    interpolate(frame, [0, 60], [0, 999999], {
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #1a0a2e 0%, #16213e 50%, #0a0a2a 100%)",
        }}
      />

      {frame < 70 && (
        <div
          style={{
            position: "absolute",
            top: 180,
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 36,
              color: "#888",
              fontFamily: "'Helvetica Neue', sans-serif",
              fontWeight: 600,
            }}
          >
            VIEWS
          </div>
          <div
            style={{
              fontSize: 90,
              color: "#00FF88",
              fontWeight: 900,
              fontFamily: "'Impact', sans-serif",
              textShadow: "0 0 30px rgba(0,255,136,0.4)",
            }}
          >
            {viewCount.toLocaleString()}
          </div>
        </div>
      )}

      {notifications.map((n, i) => (
        <FlyingNotification key={i} {...n} />
      ))}

      <EmptyWallet />

      <Wilbert
        animate="idle"
        scale={0.7}
        x={250}
        y={150}
      />

      {frame >= 80 && (
        <div
          style={{
            position: "absolute",
            top: 580,
            left: 650,
            fontSize: 120,
            opacity: interpolate(frame, [80, 90], [0, 1], {
              extrapolateRight: "clamp",
            }),
            transform: `scale(${interpolate(frame, [80, 95], [0.5, 1], {
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.back(2)),
            })}) rotate(-10deg)`,
          }}
        >
          🔍
        </div>
      )}

      <Sequence from={100}>
        <Audio src={staticFile("audio/sad-violin.mp3")} volume={0.4} />
      </Sequence>

      <Subtitle
        text="YOU'RE MAKING VIDEOS ALL DAY... BUT WHERE'S THAT MONEY FLOWING?!"
        startFrame={70}
        fontSize={38}
      />
    </AbsoluteFill>
  );
};
