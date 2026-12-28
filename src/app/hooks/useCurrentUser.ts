import { useState, useEffect } from 'react';
import { loadSupabase } from '../../lib/session';

export type CurrentUser = {
  name: string;
  avatarUrl?: string;
};

function extractUser(session: { user: { user_metadata?: Record<string, string>; email?: string } } | null): CurrentUser | null {
  if (!session?.user) return null;
  const meta = session.user.user_metadata as Record<string, string> | undefined;
  const name = meta?.full_name ?? meta?.name ?? session.user.email?.split('@')[0] ?? 'User';
  const avatarUrl = meta?.avatar_url ?? meta?.picture ?? undefined;
  return { name, avatarUrl };
}

export function useCurrentUser(): { user: CurrentUser | null; loading: boolean } {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let gone = false;
    let stop: (() => void) | undefined;

    loadSupabase().then((supabase) => {
      if (gone) return;
      if (!supabase) {
        setLoading(false);
        return;
      }
      // Reports the current session right away, then every change.
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(extractUser(session));
        setLoading(false);
      });
      stop = () => subscription.unsubscribe();
    }).catch(() => setLoading(false));

    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  return { user, loading };
}
