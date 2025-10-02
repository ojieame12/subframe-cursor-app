import { ImageProvider } from "./adapter";
import { GenerateVariantsInput, GenerateVariantsResult } from "../types";

export class SdxlInstantIdProvider implements ImageProvider {
  name = 'sdxl_instantid';
  async generateVariants(input: GenerateVariantsInput): Promise<GenerateVariantsResult> {
    // TODO: Implement call to your self-hosted SDXL + InstantID pipeline
    const out: Partial<GenerateVariantsResult> = {};
    for (const v of input.variants) {
      (out as any)[v] = `https://picsum.photos/seed/sdxl-${encodeURIComponent(v)}-${Date.now()}/1024/1024`;
    }
    return out as GenerateVariantsResult;
  }
}
