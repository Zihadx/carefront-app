/**
 * Whether real Supabase credentials are present. This demo ships with
 * `.env.example` only (brief §05: never commit real secrets), so in a
 * freshly-cloned checkout these are unset. Every auth entry point checks
 * this first and fails to a calm, honest message — "not connected in this
 * environment yet" — rather than throwing a raw client error or, worse,
 * letting `proxy.ts` 500 the entire site because it couldn't reach
 * Supabase. Wiring a real project is a one-time `.env.local` edit; nothing
 * else in this file needs to change.
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
