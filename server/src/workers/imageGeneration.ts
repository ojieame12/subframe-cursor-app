import { Variant, GenerateVariantsResult } from "../types";
import { getImageProvider } from "../providers/adapter";
import { supabase } from "../supabase";
import { env } from "../env";
import { decodeDataUri, measureBackgroundBlackPct, measureSharpness, validateMetrics } from "../validation/image";
import { getUpscaler } from "../upscalers/adapter";

export interface GenerateOptions {
  fallbackProvider?: 'sdxl_instantid' | 'mock';
  thresholds?: { minBlackPct?: number; minSharpness?: number };
}

const TARGETS: Record<Variant, { w: number; h: number }> = {
  heroWide: { w: 2400, h: 720 },
  heroTall: { w: 720, h: 2400 },
  casualWide: { w: 2400, h: 720 },
};

export async function generateAndValidateAndPersist(siteId: string | undefined, photo: string, variants: Variant[], opts: GenerateOptions = {}) {
  const primary = await getImageProvider();
  let result: GenerateVariantsResult = await primary.generateVariants({ photo, variants });

  const images: Record<string, string> = {};
  for (const v of variants) {
    const dataUri = (result as any)[v] as string;
    let ok = false;
    let bestUri = dataUri;
    if (dataUri?.startsWith('data:')) {
      const { buffer } = decodeDataUri(dataUri);
      const [bg, sharp] = await Promise.all([
        measureBackgroundBlackPct(buffer),
        measureSharpness(buffer),
      ]);
      const val = validateMetrics({ backgroundBlackPct: bg, sharpness: sharp }, opts.thresholds);
      ok = val.ok;
    }
    if (!ok && opts.fallbackProvider) {
      const fb = await (async () => {
        const mod = await import("../providers/sdxlInstantId");
        return new mod.SdxlInstantIdProvider();
      })();
      const fbRes = await fb.generateVariants({ photo, variants: [v] });
      bestUri = (fbRes as any)[v] as string;
    }
    try {
      const { buffer } = decodeDataUri(bestUri);
      const upscaler = await getUpscaler();
      const upscaled = await upscaler.upscale(buffer, { targetWidth: TARGETS[v].w, targetHeight: TARGETS[v].h });
      let finalBuf = upscaled;
      try {
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const sharp = require('sharp');
        finalBuf = await sharp(upscaled)
          .resize(TARGETS[v].w, TARGETS[v].h, { fit: 'cover', position: 'attention', background: { r: 0, g: 0, b: 0 } })
          .png()
          .toBuffer();
      } catch {}
      images[v] = `data:image/png;base64,${finalBuf.toString('base64')}`;
    } catch {
      images[v] = bestUri;
    }
  }

  if (siteId && supabase) {
    const uploaded: Record<string, string> = {};
    for (const v of variants) {
      const uri = images[v];
      if (!uri || !uri.startsWith('data:')) continue;
      const { mimeType, buffer } = decodeDataUri(uri);
      const filename = `sites/${siteId}/${v}.png`;
      const { error } = await supabase.storage.from(env.SUPABASE_BUCKET_ASSETS).upload(filename, buffer, {
        upsert: true,
        contentType: mimeType,
      });
      if (!error) {
        const { data } = supabase.storage.from(env.SUPABASE_BUCKET_ASSETS).getPublicUrl(filename);
        if (data?.publicUrl) uploaded[v] = data.publicUrl;
      }
    }
    if (Object.keys(uploaded).length > 0) {
      const { data: site, error } = await supabase.from('sites').select('content').eq('id', siteId).single();
      if (!error) {
        const content = site?.content || {};
        const current = content.identityPhotos || {};
        content.identityPhotos = {
          ...current,
          heroWide: uploaded['heroWide'] || current.heroWide,
          heroTall: uploaded['heroTall'] || current.heroTall,
          casualWide: uploaded['casualWide'] || current.casualWide,
        };
        await supabase.from('sites').update({ content }).eq('id', siteId);
      }
    }
  }

  return { provider: primary.name, result: images };
}
