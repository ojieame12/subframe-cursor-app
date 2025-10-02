export interface UpscaleOptions {
  targetWidth?: number;
  targetHeight?: number;
}

export interface Upscaler {
  name: string;
  upscale(buffer: Buffer, options?: UpscaleOptions): Promise<Buffer>;
}

export async function getUpscaler(): Promise<Upscaler> {
  const provider = (process.env.UPSCALER_PROVIDER || 'replicate').toLowerCase();
  if (provider === 'replicate') {
    const mod = await import('./replicate.js');
    return new mod.ReplicateUpscaler();
  }
  if (provider === 'self') {
    const mod = await import('./selfHosted.js');
    return new mod.SelfHostedUpscaler();
  }
  const mod = await import('./sharp.js');
  return new mod.SharpUpscaler();
}
