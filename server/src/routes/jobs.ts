import { Router } from "express";
import { z } from "zod";
import { enqueueJob } from "../queue";

export const jobs = Router();

const ProcessSchema = z.object({ siteId: z.string(), jobType: z.string() });
const BatchSchema = z.object({ siteId: z.string(), jobTypes: z.array(z.string()) });

jobs.post("/process", async (req, res) => {
  try {
    const { siteId, jobType } = ProcessSchema.parse(req.body);
    const jobId = await enqueueJob(jobType, { siteId });
    res.json({ jobId });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

jobs.get("/:id/status", async (req, res) => {
  // In a real worker, look up job status via Queue/DB; stub ok
  res.json({ id: req.params.id, status: "queued" });
});

jobs.post("/batch", async (req, res) => {
  try {
    const { siteId, jobTypes } = BatchSchema.parse(req.body);
    const ids: string[] = [];
    for (const jt of jobTypes) ids.push(await enqueueJob(jt, { siteId }));
    res.json({ jobIds: ids });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

