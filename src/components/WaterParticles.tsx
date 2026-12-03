import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface WaterParticlesProps {
  count?: number;
  startFrame?: number;
  color?: string;
  intensity?: number;
}

const seededRandom = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
};

export const WaterParticles: React.FC<WaterParticlesProps> = ({
  count = 30,
  startFrame = 0,
  color = "#00BFFF",
  intensity = 1,
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;
  if (f < 0) return null;

  const particles = Array.from({ length: count }, (_, i) => {
    const seed = i * 7 + 13;
    const startX = seededRandom(seed) * 1080;
    const startY = seededRandom(seed + 1) * 1920;
    const speedX = (seededRandom(seed + 2) - 0.5) * 15 * intensity;
    const speedY = (seededRandom(seed + 3) - 0.5) * 15 * intensity;
    const size = seededRandom(seed + 4) * 12 + 4;
    const delay = seededRandom(seed + 5) * 20;
    const localF = f - delay;
    if (localF < 0) return null;

    const x = startX + speedX * localF;
    const y = startY + speedY * localF + localF * localF * 0.3;
    const opacity = interpolate(localF, [0, 5, 40, 60], [0, 0.8, 0.6, 0], {
      extrapolateRight: "clamp",
    });

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: size,
          height: size,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}, transparent)`,
          opacity,
          boxShadow: `0 0 ${size}px ${color}`,
        }}
      />
    );
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {particles}
    </div>
  );
};
