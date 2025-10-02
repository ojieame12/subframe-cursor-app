import { Queue, Worker, QueueEvents, JobsOptions } from "bullmq";
import IORedis from "ioredis";
import { env } from "./env";

export const connection = env.REDIS_URL ? new IORedis(env.REDIS_URL) : null;

export const jobsQueue = connection ? new Queue("jobs", { connection }) : null;
export const jobsEvents = connection ? new QueueEvents("jobs", { connection }) : null;

export async function enqueueJob(name: string, data: Record<string, unknown>, opts?: JobsOptions) {
  if (!jobsQueue) throw new Error("Redis/Queue not configured");
  const job = await jobsQueue.add(name, data, opts);
  return job.id as string;
}

// Example worker stub (disabled by default). Enable in a worker process.
export function createJobsWorker() {
  if (!connection) throw new Error("Redis not configured");
  const worker = new Worker(
    "jobs",
    async (job) => {
      // TODO: Dispatch to handlers based on job.name
      return { ok: true, job: job.name };
    },
    { connection }
  );
  return worker;
}

