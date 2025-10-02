import { createClient } from "@supabase/supabase-js";
import { env } from "./env";

export const supabase = env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE
  ? createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE)
  : null;

