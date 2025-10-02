import { Upscaler, UpscaleOptions } from './adapter';

function tryRequireSharp(): any | null {
  try { return require('sharp'); } catch { return null; }
}

export class SharpUpscaler implements Upscaler {
  name = 'sharp-resize';
  async upscale(buffer: Buffer, options?: UpscaleOptions): Promise<Buffer> {
    const sharp = tryRequireSharp();
    if (!sharp) return buffer; // noop
    const w = options?.targetWidth || 2048;
    const h = options?.targetHeight || 2048;
    return await sharp(buffer)
      .resize(w, h, { fit: 'cover', position: 'attention', background: { r: 0, g: 0, b: 0 } })
      .png()
      .toBuffer();
  }
}
