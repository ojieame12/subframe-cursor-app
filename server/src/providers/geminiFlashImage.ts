import { ImageProvider } from "./adapter";
import { GenerateVariantsInput, GenerateVariantsResult, Variant } from "../types";
import { env } from "../env";

function buildPrompt(variant: Variant) {
  const common = `Maintain exact likeness. Subject smiling, sharp focus. Pure black background (#000000). Centered, crop-safe with natural headroom.`;
  if (variant === 'heroWide') {
    return `${common} Wide banner composition (2400x720). Business professional.`;
  }
  if (variant === 'heroTall') {
    return `${common} Tall mobile portrait (720x2400). Semi-professional.`;
  }
  return `${common} Wide banner composition (2400x720). Business casual, happy.`;
}

async function fetchAsBase64(urlOrData: string): Promise<{ mimeType: string; data: string }> {
  if (urlOrData.startsWith('data:')) {
    const header = urlOrData.substring(5, urlOrData.indexOf(','));
    const data = urlOrData.substring(urlOrData.indexOf(',') + 1);
    const mimeType = header.split(';')[0];
    return { mimeType, data };
  }
  const res = await fetch(urlOrData);
  if (!res.ok) throw new Error(`Failed to download photo: ${res.status}`);
  const ct = res.headers.get('content-type') || 'image/jpeg';
  const buf = new Uint8Array(await res.arrayBuffer());
  const data = Buffer.from(buf).toString('base64');
  return { mimeType: ct, data };
}

async function callGeminiImage(prompt: string, image: { mimeType: string; data: string }): Promise<{ data?: string; mimeType?: string }> {
  const apiKey = env.GOOGLE_API_KEY;
  const model = env.GEMINI_IMAGE_MODEL;
  if (!apiKey) throw new Error('Missing GOOGLE_API_KEY');

  const body = {
    contents: [
      {
        role: "user",
        parts: [
          { text: prompt },
          { inlineData: { mimeType: image.mimeType, data: image.data } },
        ],
      },
    ],
  } as any;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(`Gemini error ${resp.status}: ${txt}`);
  }
  const json = await resp.json();
  const parts = json?.candidates?.[0]?.content?.parts || [];
  for (const p of parts) {
    if (p?.inlineData?.data) {
      return { data: p.inlineData.data, mimeType: p.inlineData.mimeType || 'image/png' };
    }
    if (p?.inline_data?.data) {
      return { data: p.inline_data.data, mimeType: p.inline_data.mimeType || 'image/png' };
    }
  }
  return {};
}

export class GeminiFlashImageProvider implements ImageProvider {
  name = 'gemini-2.5-flash-image';
  async generateVariants(input: GenerateVariantsInput): Promise<GenerateVariantsResult> {
    const out: Partial<GenerateVariantsResult> = {};
    const base = await fetchAsBase64(input.photo);
    for (const v of input.variants) {
      const prompt = buildPrompt(v);
      const result = await callGeminiImage(prompt, base);
      if (!result.data) {
        (out as any)[v] = `https://picsum.photos/seed/gemini-${encodeURIComponent(v)}-${Date.now()}/1024/1024`;
        continue;
      }
      (out as any)[v] = `data:${result.mimeType || 'image/png'};base64,${result.data}`;
    }
    return out as GenerateVariantsResult;
  }
}
