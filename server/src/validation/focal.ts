export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Size {
  width: number;
  height: number;
}

export function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

// Compute a normalized focal point from a face box so object-position can place eyes near ~40% from top
export function focalFromFaceBox(box: Box, image: Size, eyeBias = 0.4): { x: number; y: number } {
  const cx = box.x + box.width / 2;
  const cyTop = box.y; // approximate top of head
  const x = clamp(cx / Math.max(1, image.width), 0, 1);
  const y = clamp((cyTop + box.height * eyeBias) / Math.max(1, image.height), 0, 1);
  return { x, y };
}

export function largestBox(boxes: Box[]): Box | null {
  if (!boxes || boxes.length === 0) return null;
  return boxes.reduce((a, b) => (b.width * b.height > a.width * a.height ? b : a));
}

