import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface ScreenShakeProps {
  startFrame?: number;
  duration?: number;
  intensity?: number;
  children: React.ReactNode;
}

export const ScreenShake: React.FC<ScreenShakeProps> = ({
  startFrame = 0,
  duration = 20,
  intensity = 10,
  children,
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;

  let offsetX = 0;
  let offsetY = 0;

  if (f >= 0 && f < duration) {
    const decay = interpolate(f, [0, duration], [1, 0], {
      extrapolateRight: "clamp",
    });
    offsetX = Math.sin(f * 2.5) * intensity * decay;
    offsetY = Math.cos(f * 3.1) * intensity * decay;
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform: `translate(${offsetX}px, ${offsetY}px)`,
      }}
    >
      {children}
    </div>
  );
};
