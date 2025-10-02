import { Upscaler, UpscaleOptions } from './adapter';

export class SelfHostedUpscaler implements Upscaler {
  name = 'self-esrgan';
  async upscale(buffer: Buffer, _options?: UpscaleOptions): Promise<Buffer> {
    const url = process.env.ESRGAN_URL;
    if (!url) throw new Error('Missing ESRGAN_URL');
    const b64 = buffer.toString('base64');
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: `data:image/png;base64,${b64}` })
    });
    if (!resp.ok) throw new Error(`ESRGAN error ${resp.status}`);
    const j = await resp.json();
    const dataUri = j.image || j.result || j.output;
    if (!dataUri || !dataUri.startsWith('data:')) throw new Error('Invalid ESRGAN response');
    const comma = dataUri.indexOf(',');
    const base64 = dataUri.substring(comma+1);
    return Buffer.from(base64, 'base64');
  }
}
