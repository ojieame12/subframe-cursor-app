import { ResumeParserProvider } from "./provider";
import { ResumeExtract } from "./types";

async function fetchTextFromUrl(url: string): Promise<string> {
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`Failed to fetch resume from URL: ${resp.status}`);
  return await resp.text();
}

function basicExtract(text: string): ResumeExtract {
  // Reuse naive extraction similar to fallback
  const exp: ResumeExtract = { experience: [], skills: [], education: [], certifications: [], metrics: {}, challenges: [], excerpts: [] } as any;
  const lines = text.split(/\r?\n/);
  for (const [i,l] of lines.entries()) {
    const line = l.trim();
    if (!line) continue;
    if (/\b(CTO|Chief Technology Officer|VP Engineering|Head of|Lead)\b/i.test(line)) {
      exp.experience.push({ title: line, company: 'Unknown', bullets: [] });
      exp.excerpts!.push({ text: line, line: i+1 });
    }
    const mTeam = line.match(/(\d{2,3})\+?\s*(engineers|people|staff)/i);
    if (mTeam) { (exp.metrics ||= {}).teamSize = parseInt(mTeam[1]); }
    const mCost = line.match(/(\d{1,3})%\s*(cost|reduction|efficiency|savings)/i);
    if (mCost) { (exp.metrics ||= {}).costReductionPct = parseInt(mCost[1]); }
  }
  return exp;
}

export class LlamaParseProvider implements ResumeParserProvider {
  name = 'llamaparse';
  async parse(input: { text?: string; url?: string }): Promise<ResumeExtract> {
    const key = process.env.LLAMA_CLOUD_API_KEY;
    if (!key) throw new Error('LLAMA_CLOUD_API_KEY not set');
    // If only text is provided, use basic extractor; otherwise attempt LlamaParse
    if (input.text && !input.url) {
      return basicExtract(input.text);
    }

    // Try calling Llama Cloud parsing API. If it fails, fallback to basic extract from fetched text.
    try {
      const endpoint = process.env.LLAMA_PARSE_ENDPOINT || 'https://api.llamaindex.ai/api/parsing';
      const body: any = {};
      if (input.url) body.url = input.url;
      if (input.text) body.text = input.text;
      body.options = { include_markdown: true };
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body)
      });
      if (!resp.ok) throw new Error(`LlamaParse error ${resp.status}: ${await resp.text()}`);
      const json: any = await resp.json();
      const text = json?.markdown || json?.text || json?.content || '';
      if (!text) throw new Error('No text returned from LlamaParse');
      return basicExtract(text as string);
    } catch (e) {
      // Fallback
      const text = input.text || (input.url ? await fetchTextFromUrl(input.url) : '');
      return basicExtract(text);
    }
  }
}
