import { Upscaler, UpscaleOptions } from './adapter';

export class ReplicateUpscaler implements Upscaler {
  name = 'replicate-esrgan';
  async upscale(buffer: Buffer, _options?: UpscaleOptions): Promise<Buffer> {
    const token = process.env.REPLICATE_API_TOKEN;
    const version = process.env.REPLICATE_MODEL_VERSION;
    if (!token || !version) throw new Error('Missing REPLICATE_API_TOKEN or REPLICATE_MODEL_VERSION');
    const b64 = buffer.toString('base64');
    const input = { image: `data:image/png;base64,${b64}` } as any;
    const resp = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ version, input })
    });
    if (!resp.ok) throw new Error(`Replicate start failed: ${resp.status} ${await resp.text()}`);
    const start = await resp.json();
    const url = start.urls.get as string;
    // Poll
    let outUrl: string | undefined;
    for (let i = 0; i < 60; i++) {
      await new Promise(r => setTimeout(r, 1500));
      const st = await fetch(url, { headers: { 'Authorization': `Token ${token}` } });
      const j = await st.json();
      if (j.status === 'succeeded') { outUrl = j.output; break; }
      if (j.status === 'failed' || j.status === 'canceled') throw new Error(`Replicate failed: ${j.status}`);
    }
    if (!outUrl) throw new Error('Replicate timed out');
    const img = await fetch(outUrl);
    if (!img.ok) throw new Error('Failed to download upscaled image');
    const arr = new Uint8Array(await img.arrayBuffer());
    return Buffer.from(arr);
  }
}
