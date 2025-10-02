import { Router } from "express";
import { z } from "zod";
import { getUserClient } from "../middleware/auth";
import { getResumeParser } from "../parsers/provider";
import { buildNarrative, detectArchetype } from "../story/generation";
import { z } from "zod";
import { generateClaudeJSON } from "../providers/anthropic";

export const content = Router();

const ParseSchema = z.object({ siteId: z.string(), resumeText: z.string().optional(), resumeUrl: z.string().url().optional() });
const StorySchema = z.object({ siteId: z.string(), currentRole: z.string().optional(), industry: z.string().optional() });

const StoryOutSchema = z.object({
  heading: z.string().optional(),
  quote: z.string().optional(),
  paragraphs: z.array(z.string()).min(1),
  achievements: z.array(z.object({
    title: z.string(),
    metricValue: z.number().optional(),
    metricSuffix: z.string().optional(),
    ai_suggested: z.boolean().optional(),
  })).optional(),
});

content.post('/parse-resume', async (req, res) => {
  try {
    const { siteId, resumeText, resumeUrl } = ParseSchema.parse(req.body);
    const userClient = getUserClient(req);
    if (!userClient) return res.status(401).json({ error: 'Unauthorized' });
    const parser = await getResumeParser();
    const extracted = await parser.parse({ text: resumeText, url: resumeUrl });
    // store into sites.content (partial)
    const { data: site, error } = await userClient.from('sites').select('content').eq('id', siteId).single();
    if (error) throw error;
    const contentObj = site?.content || {};
    contentObj.extracted = extracted;
    const { error: upErr } = await userClient.from('sites').update({ content: contentObj }).eq('id', siteId);
    if (upErr) throw upErr;
    res.json({ ok: true, extracted });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

content.post('/generate-story', async (req, res) => {
  try {
    const { siteId, currentRole, industry } = StorySchema.parse(req.body);
    const userClient = getUserClient(req);
    if (!userClient) return res.status(401).json({ error: 'Unauthorized' });
    const { data: site, error } = await userClient.from('sites').select('content').eq('id', siteId).single();
    if (error) throw error;
    const extracted = site?.content?.extracted;
    if (!extracted) return res.status(400).json({ error: 'No extracted resume data found; run parse-resume first' });
    
    let storyData;
    try {
      const model = process.env.STORY_MODEL || 'claude-sonnet-4-20250514';
      const prompt = `You are crafting a professional narrative (3-act arc) from resume data.

Resume Extract (JSON):
${JSON.stringify(extracted)}

Write a concise story:
- heading (like: It started with a simple question:)
- optional quote (philosophical opening question)
- 2-3 paragraphs (origin, achievements, impact)
- achievements: list with action verb + metric + context. Prefer provided metrics; set ai_suggested=true if inferred.`;
      storyData = await generateClaudeJSON({ model, input: prompt, schema: StoryOutSchema });
    } catch (e) {
      const narrative = buildNarrative(extracted, { currentRole, industry });
      storyData = { heading: narrative.heading, quote: narrative.quote, paragraphs: narrative.paragraphs, achievements: [] };
    }
    const archetype = detectArchetype(extracted);
    const contentObj = site.content || {};
    contentObj.story = { heading: storyData.heading, paragraphs: storyData.paragraphs };
    if (storyData.achievements?.length) {
      contentObj.achievements = storyData.achievements.map(a => ({ title: a.title, metricValue: a.metricValue, metricSuffix: a.metricSuffix }));
    }
    const { error: upErr } = await userClient.from('sites').update({ content: contentObj }).eq('id', siteId);
    if (upErr) throw upErr;
    res.json({ ok: true, story: storyData, archetype });

  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});
