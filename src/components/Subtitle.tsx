import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

interface SubtitleProps {
  text: string;
  startFrame?: number;
  color?: string;
  fontSize?: number;
  y?: number;
}

export const Subtitle: React.FC<SubtitleProps> = ({
  text,
  startFrame = 0,
  color = "#FFFFFF",
  fontSize = 48,
  y = 1500,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;

  if (f < 0) return null;

  const scale = spring({ frame: f, fps, config: { damping: 12 } });
  const opacity = interpolate(f, [0, 8], [0, 1], {
    extrapolateRight: "clamp",
  });

  const words = text.split(" ");
  const highlightWords = ["STOP", "CREATOR", "EMERGENCY", "MONEY", "FIFTY", "PERCENT", "50%", "COMMISSION", "DAM", "CASE", "CLOSED", "APPLY", "FREE", "LINK", "AFFILIATE"];

  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity,
        transform: `scale(${scale})`,
        padding: "0 40px",
      }}
    >
      <div
        style={{
          background: "rgba(0, 0, 0, 0.75)",
          borderRadius: 16,
          padding: "16px 32px",
          display: "inline-block",
          maxWidth: 900,
          backdropFilter: "blur(10px)",
          border: "2px solid rgba(255,255,255,0.1)",
        }}
      >
        <span
          style={{
            fontSize,
            fontWeight: 900,
            fontFamily:
              "'Impact', 'Arial Black', 'Helvetica Neue', sans-serif",
            lineHeight: 1.3,
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        >
          {words.map((word, i) => {
            const isHighlight = highlightWords.some(
              (hw) => word.toUpperCase().replace(/[^A-Z0-9%]/g, "") === hw
            );
            return (
              <span
                key={i}
                style={{
                  color: isHighlight ? "#00D4FF" : color,
                  textShadow: isHighlight
                    ? "0 0 20px rgba(0,212,255,0.5)"
                    : "2px 2px 4px rgba(0,0,0,0.8)",
                }}
              >
                {word}
                {i < words.length - 1 ? " " : ""}
              </span>
            );
          })}
        </span>
      </div>
    </div>
  );
};
