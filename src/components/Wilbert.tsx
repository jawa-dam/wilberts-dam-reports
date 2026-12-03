import { Img, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";
import React from "react";

interface WilbertProps {
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  animate?: "idle" | "bounce" | "entrance" | "celebrate" | "slam";
  entranceDelay?: number;
}

export const Wilbert: React.FC<WilbertProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  animate = "idle",
  entranceDelay = 0,
}) => {
  const frame = useCurrentFrame();
  const f = frame - entranceDelay;

  let translateX = x;
  let translateY = y;
  let scaleVal = scale;
  let rotation = 0;
  let opacity = 1;

  if (animate === "idle") {
    translateY = y + Math.sin(frame * 0.08) * 4;
  } else if (animate === "bounce") {
    translateY = y + Math.abs(Math.sin(frame * 0.15)) * -20;
    scaleVal = scale * (1 + Math.sin(frame * 0.3) * 0.03);
  } else if (animate === "entrance") {
    if (f < 0) {
      opacity = 0;
      translateX = x + 1200;
    } else {
      opacity = interpolate(f, [0, 10], [0, 1], {
        extrapolateRight: "clamp",
      });
      translateX =
        x +
        interpolate(f, [0, 20], [1200, 0], {
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.5)),
        });
      translateY = y + Math.sin(Math.max(0, f - 20) * 0.08) * 4;
    }
  } else if (animate === "celebrate") {
    translateY = y + Math.abs(Math.sin(frame * 0.2)) * -30;
    rotation = Math.sin(frame * 0.15) * 5;
  } else if (animate === "slam") {
    if (f < 0) {
      translateY = y - 400;
    } else if (f < 15) {
      translateY =
        y +
        interpolate(f, [0, 15], [-400, 0], {
          easing: Easing.in(Easing.cubic),
        });
    } else {
      translateY = y;
      scaleVal = scale * interpolate(f, [15, 20, 25], [1.1, 0.95, 1], {
        extrapolateRight: "clamp",
      });
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: 0,
        transform: `translateX(-50%) translate(${translateX}px, ${translateY}px) scale(${flip ? -scaleVal : scaleVal}, ${scaleVal}) rotate(${rotation}deg)`,
        opacity,
        transformOrigin: "center bottom",
        filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.5))",
      }}
    >
      <Img
        src={staticFile("characters/wilbert-the-dam-guide.png")}
        style={{
          height: 700 * scale,
          objectFit: "contain",
        }}
      />
    </div>
  );
};
