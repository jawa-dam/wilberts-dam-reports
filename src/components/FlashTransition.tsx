import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface FlashTransitionProps {
  startFrame?: number;
  color?: string;
}

export const FlashTransition: React.FC<FlashTransitionProps> = ({
  startFrame = 0,
  color = "#FFFFFF",
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;
  if (f < 0 || f > 15) return null;

  const opacity = interpolate(f, [0, 3, 15], [0, 1, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: color,
        opacity,
        zIndex: 100,
      }}
    />
  );
};
