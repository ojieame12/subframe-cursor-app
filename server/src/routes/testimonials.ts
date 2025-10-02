import { Router } from "express";
import { z } from "zod";

export const testimonials = Router();

const RequestSchema = z.object({
  siteId: z.string(),
  contacts: z.array(
    z.object({ name: z.string(), email: z.string().email().optional(), phone: z.string().optional() })
  ),
});

testimonials.post("/request", async (req, res) => {
  try {
    const { siteId, contacts } = RequestSchema.parse(req.body);
    // TODO: Persist requests, send WhatsApp/email, schedule follow-ups
    res.json({ ok: true, requested: contacts.length, siteId });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

testimonials.get("/:token", async (req, res) => {
  // TODO: Lookup token and return testimonial form schema
  res.json({ token: req.params.token, form: { fields: ["text", "authorTitle", "authorCompany"] } });
});

testimonials.post("/:token/submit", async (req, res) => {
  // TODO: Validate and store testimonial submission
  res.json({ ok: true, token: req.params.token });
});

