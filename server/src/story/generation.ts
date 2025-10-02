import { ResumeExtract } from "../parsers/types";

export interface Narrative {
  heading?: string;
  quote?: string;
  paragraphs: string[];
  impact?: string;
}

export function detectArchetype(res: ResumeExtract): 'immigrant_founder' | 'industry_disruptor' | 'technical_innovator' | 'operator' {
  const t = (res.excerpts || []).map(e => e.text.toLowerCase()).join(' ');
  if (/immigrant|cross-?border|remittance/.test(t)) return 'immigrant_founder';
  if (/disrupt|revolution|transform|rebuild/.test(t)) return 'industry_disruptor';
  if (/invent|patent|breakthrough|first\b/.test(t)) return 'technical_innovator';
  return 'operator';
}

export function buildNarrative(res: ResumeExtract, ctx?: { currentRole?: string; industry?: string }): Narrative {
  const role = ctx?.currentRole || res.experience?.[0]?.title || 'Leader';
  const paragraphs: string[] = [];
  const heading = 'It started with a simple question:';
  const quote = `Why does ${ctx?.industry || 'this work'} feel harder than ${'a modern analogy'}?`;
  // Origin story
  const years =  (new Date().getFullYear()) - (res.education?.[0]?.endYear || new Date().getFullYear());
  paragraphs.push(`${years > 0 ? `${years} years ago, ` : ''}I saw a persistent problem that affected people around me. That experience sparked a mission to reimagine how ${ctx?.industry || 'this industry'} should work.`);
  // Achievement story
  const team = res.metrics?.teamSize || 0;
  const cost = res.metrics?.costReductionPct || 0;
  paragraphs.push(`Today, as ${role}, I ${team ? `lead ${team}+ professionals` : 'build and lead teams'} delivering systems at scale${cost ? `, reducing costs by ${cost}%` : ''}.`);
  // Impact
  const impact = `What drives me is the grandmother in Lagos who can now receive remittances instantly, the entrepreneur in São Paulo who can access global markets, and the refugee in Berlin who can establish financial identity. Technology should erase borders, not create them.`;
  return { heading, quote, paragraphs, impact };
}
