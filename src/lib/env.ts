// Vite-only: Access public environment variables safely.
// Note: Only keys prefixed with VITE_ are exposed to the browser.

type Optional<T> = T | undefined | null;

function read(key: string): Optional<string> {
  // import.meta.env is available in Vite; keys are typed as any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const v = (import.meta as any).env?.[key];
  return typeof v === "string" ? v : undefined;
}

function req(key: string): string {
  const v = read(key);
  if (!v) {
    // For development ergonomics, don't throw hard, but console.warn
    // Consumers can decide whether to enforce.
    // eslint-disable-next-line no-console
    console.warn(`[env] Missing required public env: ${key}`);
    return "";
  }
  return v;
}

export const env = {
  // Supabase (client)
  supabaseUrl: read("VITE_SUPABASE_URL"),
  supabaseAnonKey: read("VITE_SUPABASE_ANON_KEY"),
  supabaseBucket: read("VITE_SUPABASE_BUCKET") || "site-assets",

  // Public base URL (for links constructed on client)
  publicBaseUrl: read("VITE_PUBLIC_BASE_URL"),

  // Scheduling embeds
  calendarProvider: (read("VITE_CAL_PROVIDER") as "calcom" | "calendly" | undefined) || undefined,
  calendarEmbedUrl: read("VITE_CAL_EMBED_URL"),

  // Mailchimp audience id (public identifier for subscription forms)
  mailchimpAudienceId: read("VITE_MAILCHIMP_AUDIENCE_ID"),

  // Domain allowlist for previews
  publishDomains: (read("VITE_PUBLISH_DOMAINS") || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
};

export function assertPublicEnv() {
  // Soft validation for commonly required keys during dev
  req("VITE_SUPABASE_URL");
  req("VITE_SUPABASE_ANON_KEY");
}

