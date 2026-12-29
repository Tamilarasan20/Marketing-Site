// The status light in the footer. Asks the app, its API and the MCP server if they work, and answers
// { up: true } or { up: false }. Vercel keeps the answer for a minute, so visitors do not add load.

export const config = { runtime: 'edge' };

type Answer = Record<string, any>;

const CHECKS: { url: string; works: (answer: Answer) => boolean }[] = [
  { url: 'https://app.loraloop.com/api/health', works: (a) => a.ok === true },
  // Its memory limits can fail while everything still works, so only the database and Redis count.
  {
    url: 'https://api.loraloop.com/v1/health/ready',
    works: (a) => {
      const { database, redis } = (a.data ?? a).details;
      return database.status === 'up' && redis.status === 'up';
    },
  },
  { url: 'https://mcp.loraloop.com/health', works: (a) => a.status === 'ok' },
];

async function works({ url, works }: (typeof CHECKS)[number]): Promise<boolean> {
  try {
    const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(5000) });
    return works((await res.json()) as Answer);
  } catch {
    return false;
  }
}

/** Asks a second time before it reports a problem: the API's first answer after a restart is always "Redis is down". */
async function worksOnSecondTry(check: (typeof CHECKS)[number]): Promise<boolean> {
  if (await works(check)) return true;
  await new Promise((done) => setTimeout(done, 1000));
  return works(check);
}

export default async function handler(): Promise<Response> {
  const answers = await Promise.all(CHECKS.map(worksOnSecondTry));
  answers.forEach((ok, i) => { if (!ok) console.warn('status check failed', CHECKS[i]!.url); });
  return new Response(JSON.stringify({ up: answers.every(Boolean) }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=0, s-maxage=60' },
  });
}
