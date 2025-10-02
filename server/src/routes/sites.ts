import { Router } from "express";
import { z } from "zod";
import { supabase } from "../supabase";
import { getUserClient } from "../middleware/auth";

export const sites = Router();

const IntakeDataSchema = z.any(); // Align with frontend IntakeData type on server later

sites.post("/create", async (req, res) => {
  try {
    const userClient = getUserClient(req);
    const db = userClient || supabase;
    if (!db) return res.status(500).json({ error: "Supabase not configured" });
    const body = IntakeDataSchema.parse(req.body);
    const content = {
      meta: {
        siteId: "",
        templateId: "default",
        styleId: body.styleId || "elegant",
        accent: body.accent || "#FC3637",
        published: false,
      },
      intake: body,
    };
    const { data, error } = await db
      .from("sites")
      .insert({
        user_id: null, // set via auth middleware later
        subdomain: `site-${Date.now()}`,
        content,
        template_id: "default",
        style_id: body.styleId || "elegant",
        accent_color: body.accent || "#FC3637",
      })
      .select()
      .single();
    if (error) throw error;
    return res.json({ siteId: data.id, subdomain: data.subdomain });
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
});

sites.get("/:id", async (req, res) => {
  try {
    const userClient = getUserClient(req);
    const db = userClient || supabase;
    if (!db) return res.status(500).json({ error: "Supabase not configured" });
    const { data, error } = await db.from("sites").select("*").eq("id", req.params.id).single();
    if (error) throw error;
    return res.json(data?.content || {});
  } catch (err: any) {
    return res.status(404).json({ error: err.message });
  }
});

sites.put("/:id", async (req, res) => {
  try {
    const userClient = getUserClient(req);
    const db = userClient || supabase;
    if (!db) return res.status(500).json({ error: "Supabase not configured" });
    const content = req.body;
    const { error } = await db.from("sites").update({ content }).eq("id", req.params.id);
    if (error) throw error;
    return res.json({ ok: true });
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
});

sites.post("/:id/publish", async (req, res) => {
  try {
    if (!supabase) return res.status(500).json({ error: "Supabase not configured" });
    const { error } = await supabase.from("sites").update({ published: true }).eq("id", req.params.id);
    if (error) throw error;
    // TODO: trigger deploy hook
    return res.json({ url: `https://example.com/${req.params.id}` });
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
});

