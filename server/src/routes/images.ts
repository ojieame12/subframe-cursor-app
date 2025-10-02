import { Router } from "express";
import { Variant } from "../types";
import { generateAndValidateAndPersist } from "../workers/imageGeneration";
import { supabase } from "../supabase";
import { env } from "../env";
import { z } from "zod";

export const images = Router();

const GenSchema = z.object({
  siteId: z.string().optional(),
  photo: z.string(), // URL or base64
  variants: z.array(z.enum(["heroWide", "heroTall", "casualWide"]))
});

images.post("/generate", async (req, res) => {
  try {
    const { siteId, photo, variants } = GenSchema.parse(req.body);
    const provider = await getImageProvider();
    const result = await provider.generateVariants({ photo, variants: variants as Variant[] });

    // Upload and update content if we have a siteId and supabase is configured
    if (siteId && supabase) {
      const uploaded: Record<string, string> = {};
      for (const v of variants) {
        const dataUri = (result as any)[v] as string;
        if (!dataUri || !dataUri.startsWith('data:')) continue;
        const idx = dataUri.indexOf(',');
        const header = dataUri.substring(5, idx);
        const mimeType = header.split(';')[0] || "image/png";
        const b64 = dataUri.substring(idx + 1);
        const buf = Buffer.from(b64, "base64");
        const filename = `sites/${siteId}/${v}.png`;
        const { error: upErr } = await supabase.storage.from(env.SUPABASE_BUCKET_ASSETS).upload(filename, buf, {
          upsert: true,
          contentType: mimeType,
        });
        if (!upErr) {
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

    res.json({ provider: provider.name, result });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});
