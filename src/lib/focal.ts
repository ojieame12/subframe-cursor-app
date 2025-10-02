// Utilities to compute and normalize focal points for object-position mapping.

export interface Box {
  x: number; // px
  y: number; // px
  width: number; // px
  height: number; // px
}

export interface Size {
  width: number; // px
  height: number; // px
}

// Returns a normalized focal point within the image (0..1), biased so that
// the eyes/top of the head land near 40% height of the crop when used with object-position.
export function focalFromFaceBox(box: Box, image: Size, eyeBias = 0.4): { x: number; y: number } {
  const cx = box.x + box.width / 2;
  const cyTop = box.y; // approximate top of head
  const imgW = Math.max(1, image.width);
  const imgH = Math.max(1, image.height);
  const x = clamp(cx / imgW, 0, 1);
  // Bias upward a bit from the center of the face box so eyes align near 40%
  const yRaw = (cyTop + box.height * eyeBias) / imgH;
  const y = clamp(yRaw, 0, 1);
  return { x, y };
}

export function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

// If multiple faces are detected, choose the largest by area (likely the subject)
export function largestBox(boxes: Box[]): Box | null {
  if (!boxes || boxes.length === 0) return null;
  return boxes.reduce((a, b) => (area(b) > area(a) ? b : a));
}

function area(b: Box): number {
  return Math.max(0, b.width) * Math.max(0, b.height);
}

