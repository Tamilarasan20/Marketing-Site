import type { SupabaseClient } from '@supabase/supabase-js';

/** Supabase keeps the session in an `sb-…` cookie, and hands it over in the address after a sign-in. */
function mayBeSignedIn(): boolean {
  return /(?:^|; )sb-/.test(document.cookie) || /[#&?](?:access_token|code)=/.test(location.hash + location.search);
}

/** The Supabase client, downloaded only for visitors who may be signed in. Everyone else gets null. */
export async function loadSupabase(): Promise<SupabaseClient | null> {
  return mayBeSignedIn() ? (await import('./supabase')).supabase : null;
}
