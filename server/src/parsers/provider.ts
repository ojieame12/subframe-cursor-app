import { ResumeExtract } from "./types";

export interface ResumeParserProvider {
  name: string;
  parse(input: { text?: string; url?: string }): Promise<ResumeExtract>;
}

class FallbackParser implements ResumeParserProvider {
  name = 'fallback-simple';
  async parse(input: { text?: string; url?: string }): Promise<ResumeExtract> {
    // Extremely naive parsing as a placeholder
    const text = input.text || '';
    const exp: ResumeExtract = { experience: [], skills: [], education: [], certifications: [], metrics: {}, challenges: [], excerpts: [] } as any;
    const lines = text.split(/\r?\n/);
    for (const [i,l] of lines.entries()) {
      if (/cto|chief technology officer/i.test(l)) {
        exp.experience.push({ title: 'CTO', company: 'Unknown', bullets: [], startDate: undefined, endDate: 'present' });
        exp.excerpts!.push({ text: l, line: i+1 });
      }
      if (/\b(\d{2,3})\+?\s*engineers/i.test(l)) {
        const m = l.match(/\b(\d{2,3})\+?\s*engineers/i); if (m) (exp.metrics ||= {}).teamSize = parseInt(m[1]);
      }
      if (/(\d{1,3})%\s*(cost|reduction|efficiency)/i.test(l)) {
        const m = l.match(/(\d{1,3})%/); if (m) (exp.metrics ||= {}).costReductionPct = parseInt(m[1]);
      }
    }
    return exp;
  }
}

export async function getResumeParser(): Promise<ResumeParserProvider> {
  if (process.env.LLAMA_CLOUD_API_KEY) {
    try {
      const mod = await import('./llamaparse.js');
      return new mod.LlamaParseProvider();
    } catch {
      // fallthrough to fallback if module missing
    }
  }
  return new FallbackParser();
}
