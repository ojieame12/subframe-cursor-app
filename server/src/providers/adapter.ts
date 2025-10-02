import { Variant, GenerateVariantsInput, GenerateVariantsResult } from "../types";

export interface ImageProvider {
  name: string;
  generateVariants(input: GenerateVariantsInput): Promise<GenerateVariantsResult>;
}

class MockProvider implements ImageProvider {
  name = "mock";
  async generateVariants(input: GenerateVariantsInput): Promise<GenerateVariantsResult> {
    const out: Partial<GenerateVariantsResult> = {};
    for (const v of input.variants) {
      (out as any)[v] = `https://picsum.photos/seed/${encodeURIComponent(v)}-${Date.now()}/1024/1024`;
    }
    return out as GenerateVariantsResult;
  }
}

export async function getImageProvider(): Promise<ImageProvider> {
  const provider = (process.env.IMAGE_PROVIDER || "mock").toLowerCase();
  if (provider === "gemini-2.5-flash-image" || provider === "gemini" || provider === "nano-banana") {
    const mod = await import("./geminiFlashImage.js");
    return new mod.GeminiFlashImageProvider();
  }
  if (provider === "sdxl_instantid" || provider === "sdxl") {
    const mod = await import("./sdxlInstantId.js");
    return new mod.SdxlInstantIdProvider();
  }
  return new MockProvider();
}
