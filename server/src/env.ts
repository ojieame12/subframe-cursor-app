import { z } from "zod";

const Schema = z.object({
  API_PORT: z.coerce.number().default(8787),

  // Supabase
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_ANON_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE: z.string().optional(),
  SUPABASE_BUCKET_ASSETS: z.string().default('site-assets'),

  // Queue
  REDIS_URL: z.string().optional(),

  // AI providers
  OPENAI_API_KEY: z.string().optional(),
  ANTHROPIC_API_KEY: z.string().optional(),
  REPLICATE_API_TOKEN: z.string().optional(),
  REPLICATE_MODEL_VERSION: z.string().optional(),
  GOOGLE_API_KEY: z.string().optional(),
  GEMINI_IMAGE_MODEL: z.string().default('gemini-2.5-flash-image'),
  IMAGE_PROVIDER: z.string().default('gemini-2.5-flash-image'),
  // Upscaler layer
  UPSCALER_PROVIDER: z.enum(["replicate", "self", "sharp"]).default("replicate"),
  UPSCALE_ALWAYS: z.coerce.boolean().default(true),
  ESRGAN_URL: z.string().optional(),

  // Image providers
  IDENTITY_GEN_ENDPOINT: z.string().url().optional(),
  IDENTITY_GEN_AUTH: z.string().optional(),

  // Logos
  BRANDFETCH_API_KEY: z.string().optional(),
  LOGO_PROVIDER: z.enum(["clearbit", "brandfetch", "none"]).default("clearbit"),
});

export const env = Schema.parse(process.env);
