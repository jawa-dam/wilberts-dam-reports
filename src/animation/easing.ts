import { interpolate, Easing } from "remotion";

export const bounceIn = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bounce,
  });

export const slideIn = (
  frame: number,
  start: number,
  duration: number,
  from: number
) =>
  interpolate(frame, [start, start + duration], [from, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

export const fadeIn = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

export const scaleUp = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.7)),
  });

export const shake = (frame: number, intensity: number = 5) =>
  Math.sin(frame * 1.5) * intensity * Math.max(0, 1 - frame / 30);

export const pulse = (frame: number, speed: number = 0.1) =>
  1 + Math.sin(frame * speed) * 0.05;
