import { createClient, SupabaseClient } from "@supabase/supabase-js";

export function getUserClient(req: any): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;
  const token = (req.headers?.authorization || '').replace(/^Bearer\s+/i, '');
  if (!url || !anon || !token) return null;
  const client = createClient(url, anon, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
  return client;
}
