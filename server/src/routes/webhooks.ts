import { Router } from "express";

export const webhooks = Router();

webhooks.post("/whatsapp", (req, res) => {
  // TODO: Validate 360dialog signature
  res.json({ ok: true });
});

webhooks.post("/stripe", (req, res) => {
  // TODO: Validate Stripe signature
  res.json({ ok: true });
});

webhooks.post("/github", (req, res) => {
  // TODO: Validate GitHub signature and handle deploy hook
  res.json({ ok: true });
});

