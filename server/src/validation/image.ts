// Image validation helpers. These use optional dependencies if available (e.g., sharp)
// and fall back gracefully when not installed.

import { Box, Size, focalFromFaceBox, largestBox } from "./focal";

export interface ValidationMetrics {
  backgroundBlackPct?: number; // 0..1 fraction of near-black pixels on border
  sharpness?: number; // variance of Laplacian (arbitrary units)
  faceBox?: Box;
  imageSize?: Size;
}

export interface ValidationResult extends ValidationMetrics {
  ok: boolean;
  reason?: string;
}

export interface Thresholds {
  minBlackPct?: number; // default 0.98
  minSharpness?: number; // default 30
}

function tryRequireSharp(): any | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    return require('sharp');
  } catch {
    return null;
  }
}

export function decodeDataUri(dataUri: string): { mimeType: string; buffer: Buffer } {
  const idx = dataUri.indexOf(',');
  const header = dataUri.substring(5, idx);
  const mimeType = header.split(';')[0] || 'image/png';
  const b64 = dataUri.substring(idx + 1);
  const buffer = Buffer.from(b64, 'base64');
  return { mimeType, buffer };
}

// Compute fraction of border pixels that are near black
export async function measureBackgroundBlackPct(buffer: Buffer): Promise<number | undefined> {
  const sharp = tryRequireSharp();
  if (!sharp) return undefined;
  const img = sharp(buffer).removeAlpha().greyscale();
  const { width, height } = await img.metadata();
  if (!width || !height) return undefined;
  const border = 4; // px
  const raw = await img.raw().toBuffer({ resolveWithObject: true }) as any;
  const data: Buffer = raw.data;
  const w = width, h = height;
  let black = 0, total = 0;
  const thr = 16; // near black threshold 0..255
  function sample(x: number, y: number) {
    const idx = y * w + x;
    const v = data[idx];
    if (v <= thr) black++;
    total++;
  }
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < border; y++) sample(x, y);
    for (let y = h - border; y < h; y++) sample(x, y);
  }
  for (let y = border; y < h - border; y++) {
    for (let x = 0; x < border; x++) sample(x, y);
    for (let x = w - border; x < w; x++) sample(x, y);
  }
  return total ? black / total : undefined;
}

// Approximate sharpness via Laplacian variance
export async function measureSharpness(buffer: Buffer): Promise<number | undefined> {
  const sharp = tryRequireSharp();
  if (!sharp) return undefined;
  // Convolve with Laplacian kernel and compute variance
  const kernel = {
    width: 3,
    height: 3,
    kernel: [0, 1, 0, 1, -4, 1, 0, 1, 0],
  };
  const img = tryRequireSharp()(buffer).greyscale();
  const { data, info } = await img.convolve(kernel).raw().toBuffer({ resolveWithObject: true });
  const arr = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  let sum = 0;
  for (let i = 0; i < arr.length; i++) sum += arr[i];
  const mean = sum / arr.length;
  let v = 0;
  for (let i = 0; i < arr.length; i++) {
    const d = arr[i] - mean;
    v += d * d;
  }
  return v / Math.max(1, arr.length);
}

export function validateMetrics(m: ValidationMetrics, t: Thresholds = {}): ValidationResult {
  const minBlack = t.minBlackPct ?? 0.98;
  const minSharp = t.minSharpness ?? 30;
  if (m.backgroundBlackPct !== undefined && m.backgroundBlackPct < minBlack) {
    return { ok: false, reason: `background black ${m.backgroundBlackPct.toFixed(3)} < ${minBlack}`, ...m };
  }
  if (m.sharpness !== undefined && m.sharpness < minSharp) {
    return { ok: false, reason: `sharpness ${m.sharpness.toFixed(2)} < ${minSharp}`, ...m };
  }
  return { ok: true, ...m };
}

export function computeFocalFromFaces(faces: Box[] | undefined, image: Size | undefined) {
  if (!faces || !image) return undefined;
  const best = largestBox(faces);
  if (!best) return undefined;
  return focalFromFaceBox(best, image);
}

