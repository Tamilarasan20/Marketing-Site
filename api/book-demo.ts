// Stores "Book a demo" requests from the pricing page in Supabase (public.demo_requests), and free audit
// requests from /free-meta-ads-audit, which carry the plan AUDIT_PLAN. The New Year list (/new-year) uses NEW_YEAR_PLAN,
// with the visitor's AI after it.
// Needs SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY set in Vercel (the same pair as api/notify.ts).
// Each saved request is also emailed to the team through Resend. That needs RESEND_API_KEY in Vercel;
// without it, or when Resend fails, the request is still saved. No key ever reaches the browser.

import { waitUntil } from '@vercel/functions';

export const config = { runtime: 'edge' };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ALERT_FROM = 'Loraloop website <noreply@loraloop.com>';
const ALERT_TO = ['loraloopai@gmail.com', 'orimoretail@gmail.com'];
// The form is public. If bots flood it, requests are still saved but the emails stop here.
const MAX_ALERTS_AN_HOUR = 20;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

const clip = (v: unknown, max: number) =>
  typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null;

const esc = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The same word as META_AUDIT_PLAN in src/app/data/metaAudit.ts. */
const AUDIT_PLAN = 'free-meta-audit';
/** The same word as NEW_YEAR_PLAN in src/app/data/newYear.ts. */
const NEW_YEAR_PLAN = 'new-year-2027';

type DemoRow = { email: string; plan: string | null; source_page: string | null; language: string | null };

/** The email the team gets. Pressing Reply writes to the visitor. */
export function alertEmail(row: DemoRow, at = new Date()) {
  const time = at.toLocaleString('en-GB', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
  const facts: [string, string][] = [
    ['Email', row.email],
    ['Page', row.source_page ?? 'Not known'],
    ['Language', row.language ?? 'Not known'],
    ['Time', `${time} (India)`],
  ];
  const audit = row.plan === AUDIT_PLAN;
  const newYear = row.plan?.startsWith(NEW_YEAR_PLAN) ?? false;
  if (newYear) facts.splice(1, 0, ['Their AI', row.plan?.slice(NEW_YEAR_PLAN.length + 2) || 'Not given']);
  const asked = newYear ? 'Someone joined the New Year free plan list' : audit ? 'Someone asked for a free Meta ads audit' : 'Someone asked for a demo';
  const next = newYear
    ? 'They are waiting for an email when the free plan opens. Press Reply to write to them now.'
    : audit
    ? 'Press Reply to send them the steps for view-only access to their Meta ad account. The website promised an answer within one working day.'
    : 'Press Reply to write to them. The website promised an answer within one working day.';
  const rows = facts
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#6b6b6b;vertical-align:top">${k}</td>` +
        `<td style="padding:8px 0;color:#111;word-break:break-word">${esc(v)}</td></tr>`,
    )
    .join('');
  return {
    from: ALERT_FROM,
    to: ALERT_TO,
    reply_to: row.email,
    subject: `${newYear ? 'New Year list' : audit ? 'New free audit request' : 'New demo request'}: ${row.email}`,
    text: `${asked}.\n\n${facts.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${next}`,
    html:
      '<div style="background:#f5f5f5;padding:32px 16px;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5">' +
      '<div style="max-width:480px;margin:0 auto;padding:28px;border:1px solid #e5e5e5;border-radius:16px;background:#fff">' +
      `<h1 style="margin:0 0 12px;font-size:21px;line-height:1.3;font-weight:600;color:#111">${asked}</h1>` +
      `<table style="width:100%;border-collapse:collapse;font-size:15px">${rows}</table>` +
      `<p style="margin:16px 0 0;padding-top:16px;border-top:1px solid #e5e5e5;color:#444">${next}</p>` +
      '</div></div>',
  };
}

/** Never throws: the request is already saved. The logs carry no visitor details. */
async function alertTeam(row: DemoRow, table: string, auth: Record<string, string>): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn('demo alert skipped: RESEND_API_KEY is not set');
    return;
  }
  try {
    const since = encodeURIComponent(new Date(Date.now() - 3_600_000).toISOString());
    const recent = await fetch(`${table}?select=id&created_at=gte.${since}&limit=${MAX_ALERTS_AN_HOUR + 1}`, { headers: auth });
    if (recent.ok && ((await recent.json()) as unknown[]).length > MAX_ALERTS_AN_HOUR) {
      console.warn('demo alert skipped: too many requests this hour');
      return;
    }
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(alertEmail(row)),
    });
    if (!res.ok) console.error('demo alert failed', res.status);
  } catch (err) {
    console.error('demo alert error', err instanceof Error ? err.name : 'unknown');
  }
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return json({ error: 'Invalid request' }, 400);
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
  if (typeof body.website === 'string' && body.website.trim()) return json({ ok: true });

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return json({ error: 'Please enter a valid work email.' }, 400);
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return json({ error: 'Demo booking is not configured.' }, 500);

  const row = {
    email,
    plan: clip(body.plan, 40),
    source_page: clip(body.page, 300),
    language: clip(body.lang, 16),
    referrer: clip(req.headers.get('referer'), 500),
    user_agent: clip(req.headers.get('user-agent'), 500),
  };
  const table = `${url.replace(/\/$/, '')}/rest/v1/demo_requests`;
  const auth = { apikey: key, Authorization: `Bearer ${key}` };

  try {
    const res = await fetch(table, {
      method: 'POST',
      headers: { ...auth, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(row),
    });
    if (!res.ok) {
      console.error('demo_requests insert failed', res.status, await res.text());
      return json({ error: 'Something went wrong. Please try again.' }, 502);
    }
    // In the background, so the visitor never waits for the email.
    waitUntil(alertTeam(row, table, auth));
    return json({ ok: true });
  } catch (err) {
    console.error('demo_requests insert error', err);
    return json({ error: 'Something went wrong. Please try again.' }, 502);
  }
}
