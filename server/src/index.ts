import 'dotenv/config';
import express from "express";
import cors from "cors";
import { env } from "./env";
import { sites } from "./routes/sites";
import { jobs } from "./routes/jobs";
import { images } from "./routes/images";
import { testimonials } from "./routes/testimonials";
import { webhooks } from "./routes/webhooks";
import { content as contentRoutes } from "./routes/content";
import { requireApiKey } from "./middleware/apiKey";

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/sites", sites);
app.use("/api/jobs", jobs);
app.use("/api/images", images);
app.use("/api/testimonials", testimonials);
app.use("/api/content", requireApiKey, contentRoutes);
app.use("/webhooks", webhooks);

app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(env.API_PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`[api] listening on :${env.API_PORT}`);
});
