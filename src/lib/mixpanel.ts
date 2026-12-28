import type { Dict, Mixpanel } from 'mixpanel-browser';
import { loadSupabase } from './session';

const TOKEN =
  import.meta.env.VITE_MIXPANEL_TOKEN || 'ceda257f9d088c023f451b4ab0612e7f';

const IS_PROD = import.meta.env.PROD;
const ENABLED = Boolean(TOKEN) && typeof window !== 'undefined';

let initialized = false;
let lastTrackedPath: string | null = null;

// The library is large, so it is downloaded once the browser is idle. Calls made before that wait here.
let mixpanel: Mixpanel | null = null;
let waiting: ((mp: Mixpanel) => void)[] = [];

function send(job: (mp: Mixpanel) => void): void {
  if (!mixpanel) {
    waiting.push(job);
    return;
  }
  try {
    job(mixpanel);
  } catch (err) {
    if (!IS_PROD) console.warn('[mixpanel] call failed', err);
  }
}

async function load(): Promise<void> {
  // This build downloads the session recorder only for the visits it records.
  const { default: mp } = await import('mixpanel-browser/dist/mixpanel-with-async-modules.cjs.js');
  mp.init(TOKEN, {
    debug: !IS_PROD,
    persistence: 'localStorage',
    ignore_dnt: false,
    // SPA: we'll manually fire pageviews on route change to avoid duplicates.
    track_pageview: false,
    autocapture: true,
    record_sessions_percent: IS_PROD ? 10 : 100,
    record_mask_text_selector: '[data-private], input[type="password"]',
  });
  mixpanel = mp;
  waiting.forEach(send);
  waiting = [];
}

export function initAnalytics(): void {
  if (!ENABLED || initialized) return;
  initialized = true;

  // A blocked or failed download only means this visit is not counted.
  const start = () => void load().catch(() => { waiting = []; });
  if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 3000 });
  else setTimeout(start, 1500);

  // Track the initial pageview once.
  trackPageview();

  // Hook Supabase auth so identify/reset happen automatically.
  void wireSupabaseAuth().catch(() => { /* anon user, ignore */ });
}

async function wireSupabaseAuth(): Promise<void> {
  const supabase = await loadSupabase();
  if (!supabase) return;

  supabase.auth.getUser().then(({ data }) => {
    if (!data.user) return;
    identifyMinilytics(data.user);
    identifyUser(data.user.id, {
      email: data.user.email,
      name: data.user.user_metadata?.full_name,
    });
  }).catch(() => { /* anon user, ignore */ });

  supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_IN' && session?.user) {
      identifyMinilytics(session.user);
      identifyUser(session.user.id, {
        email: session.user.email,
        name: session.user.user_metadata?.full_name,
      });
    } else if (event === 'SIGNED_OUT') {
      resetUser();
    }
  });
}

// Link the Minilytics visitor to the person. No user_id on purpose: visitors the
// app identified earlier carry its database id, and the Supabase id known here
// would overwrite it.
let minilyticsEmail: string | null = null;
function identifyMinilytics(user: { email?: string; user_metadata?: { full_name?: string } }): void {
  if (!user.email || user.email === minilyticsEmail || !window.minilytics) return;
  minilyticsEmail = user.email;
  window.minilytics?.('identify', { email: user.email, name: user.user_metadata?.full_name });
}

export function trackEvent(name: string, props?: Dict): void {
  if (!ENABLED || !initialized) return;
  send((mp) => mp.track(name, props));
}

export function identifyUser(
  userId: string,
  traits?: { email?: string | null; name?: string | null } & Dict,
): void {
  if (!ENABLED || !initialized || !userId) return;
  const { email, name, ...rest } = traits ?? {};
  send((mp) => {
    mp.identify(userId);
    mp.people.set({
      ...(email ? { $email: email } : {}),
      ...(name ? { $name: name } : {}),
      ...rest,
    });
  });
}

export function resetUser(): void {
  if (!ENABLED || !initialized) return;
  lastTrackedPath = null;
  send((mp) => mp.reset());
}

export function trackPageview(path?: string): void {
  if (!ENABLED || !initialized) return;
  const p = path ?? window.location.pathname + window.location.search;
  if (p === lastTrackedPath) return;
  lastTrackedPath = p;
  send((mp) => mp.track_pageview({ page: p }));
}

// Canonical event names. Always go through these to avoid typos.
export const EVENTS = {
  SIGNUP_STARTED: 'signup_started',
  SIGNUP_COMPLETED: 'signup_completed',
  WORKSPACE_CREATED: 'workspace_created',
  AI_GENERATION_STARTED: 'ai_generation_started',
  AI_GENERATION_COMPLETED: 'ai_generation_completed',
  CREDITS_CONSUMED: 'credits_consumed',
  SUBSCRIPTION_STARTED: 'subscription_started',
  ASK_AI_CLICKED: 'ask_ai_clicked',
} as const;

export type AnalyticsEvent = (typeof EVENTS)[keyof typeof EVENTS];
