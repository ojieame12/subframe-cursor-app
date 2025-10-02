import React from "react";

export type Anchor = "center" | "top-left" | "top-right" | "bottom-left" | "bottom-right";

export interface MotifProps {
  url: string;
  x: number; // 0..1 normalized container width
  y: number; // 0..1 normalized container height
  widthPct: number; // 0..1 of container width
  zIndex?: number;
  anchor?: Anchor;
  className?: string;
}

function anchorTransform(anchor: Anchor): string {
  switch (anchor) {
    case "top-left":
      return "translate(0, 0)";
    case "top-right":
      return "translate(-100%, 0)";
    case "bottom-left":
      return "translate(0, -100%)";
    case "bottom-right":
      return "translate(-100%, -100%)";
    default:
      return "translate(-50%, -50%)";
  }
}

export function MotifOverlay({ url, x, y, widthPct, zIndex = 1, anchor = "center", className }: MotifProps) {
  const left = `${x * 100}%`;
  const top = `${y * 100}%`;
  const width = `${widthPct * 100}%`;
  return (
    <img
      src={url}
      alt=""
      className={`pointer-events-none absolute ${className ?? ""}`}
      style={{ left, top, width, zIndex, transform: anchorTransform(anchor) }}
      loading="lazy"
    />
  );
}

