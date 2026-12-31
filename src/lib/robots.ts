/** Reads robots.txt the way search and AI bots do (RFC 9309). Used by the robots.txt tester and the AEO checker. */

export interface Bot {
  name: string;
  owner: string;
  /** answers: finds pages to quote. training: collects text to train models. */
  use: 'answers' | 'training';
  does: string;
  /** Whose rules this bot follows when robots.txt does not name it. */
  fallback?: string;
}

export const BOTS: Bot[] = [
  { name: 'Googlebot', owner: 'Google', use: 'answers', does: 'Google Search and its AI answers' },
  { name: 'Bingbot', owner: 'Microsoft', use: 'answers', does: 'Bing and Copilot' },
  { name: 'OAI-SearchBot', owner: 'OpenAI', use: 'answers', does: 'ChatGPT search' },
  { name: 'Claude-SearchBot', owner: 'Anthropic', use: 'answers', does: 'Claude search' },
  { name: 'PerplexityBot', owner: 'Perplexity', use: 'answers', does: 'Perplexity answers' },
  { name: 'Applebot', owner: 'Apple', use: 'answers', does: 'Siri and Spotlight', fallback: 'Googlebot' },
  { name: 'GPTBot', owner: 'OpenAI', use: 'training', does: 'Training OpenAI models' },
  { name: 'ClaudeBot', owner: 'Anthropic', use: 'training', does: 'Training Claude models' },
  { name: 'Google-Extended', owner: 'Google', use: 'training', does: 'Gemini, not Google Search' },
  { name: 'Applebot-Extended', owner: 'Apple', use: 'training', does: 'Training Apple models' },
  { name: 'meta-externalagent', owner: 'Meta', use: 'training', does: 'Training Meta models' },
  { name: 'CCBot', owner: 'Common Crawl', use: 'training', does: 'A public copy of the web used by many AI makers' },
];

interface Rule { allow: boolean; path: string; line: number; text: string }
interface Group { agents: string[]; rules: Rule[] }

export function parseRobots(text: string): { groups: Group[]; sitemaps: string[]; problems: string[] } {
  const groups: Group[] = [];
  const sitemaps: string[] = [];
  const problems: string[] = [];
  let group: Group | undefined;
  let naming = false;

  text.split(/\r\n|\r|\n/).forEach((raw, i) => {
    const line = i + 1;
    const clean = raw.replace(/^\uFEFF/, '').replace(/#.*$/, '').trim();
    if (!clean) return;
    const colon = clean.indexOf(':');
    if (colon < 1) {
      problems.push(`Line ${line} has no colon, so bots skip it.`);
      return;
    }
    const key = clean.slice(0, colon).trim().toLowerCase();
    const value = clean.slice(colon + 1).trim();

    if (key === 'user-agent') {
      if (!naming || !group) groups.push((group = { agents: [], rules: [] }));
      group.agents.push(value.toLowerCase());
      naming = true;
    } else if (key === 'allow' || key === 'disallow') {
      naming = false;
      if (!group) problems.push(`Line ${line} comes before any User-agent line, so bots skip it.`);
      else if (value) {
        if (!/^[/*]/.test(value)) problems.push(`Line ${line}: the path should start with /.`);
        group.rules.push({ allow: key === 'allow', path: value, line, text: clean });
      }
    } else if (key === 'sitemap') {
      sitemaps.push(value);
      if (!/^https?:\/\//i.test(value)) problems.push(`Line ${line}: a sitemap needs its full link, starting with https://.`);
    } else if (!['crawl-delay', 'host', 'clean-param', 'content-signal'].includes(key)) {
      problems.push(`Line ${line}: "${key}" is not a rule bots know.`);
    }
  });
  return { groups, sitemaps, problems };
}

/** One spelling for a path, so %7E and ~ compare as equal. */
const spell = (path: string) => {
  try { return encodeURI(decodeURI(path)); } catch { return path; }
};

/** Matches a rule with * and $ against a path, without a RegExp so a hostile file cannot make it slow. */
function matches(rule: string, path: string): boolean {
  const anchored = rule.endsWith('$');
  const parts = (anchored ? rule.slice(0, -1) : rule).split('*');
  if (!path.startsWith(parts[0])) return false;
  let at = parts[0].length;
  if (parts.length === 1) return !anchored || at === path.length;
  for (const part of parts.slice(1, -1)) {
    const found = path.indexOf(part, at);
    if (found === -1) return false;
    at = found + part.length;
  }
  const last = parts[parts.length - 1];
  return anchored ? path.length - last.length >= at && path.endsWith(last) : path.indexOf(last, at) !== -1;
}

export interface Verdict { allowed: boolean; reason: string }

/** The longest matching rule wins. When two are equally long, Allow wins. */
export function check(robots: ReturnType<typeof parseRobots>, bot: Pick<Bot, 'name' | 'fallback'>, path: string): Verdict {
  const rulesFor = (agent: string) => {
    const own = robots.groups.filter((g) => g.agents.includes(agent.toLowerCase()));
    return own.length ? own.flatMap((g) => g.rules) : undefined;
  };
  const rules = rulesFor(bot.name) ?? (bot.fallback ? rulesFor(bot.fallback) : undefined) ?? rulesFor('*') ?? [];
  const target = spell(path);
  let best: Rule | undefined;
  for (const rule of rules) {
    if (!matches(spell(rule.path), target)) continue;
    if (!best || rule.path.length > best.path.length || (rule.path.length === best.path.length && rule.allow)) best = rule;
  }
  return best ? { allowed: best.allow, reason: `Line ${best.line}: ${best.text}` } : { allowed: true, reason: 'No rule blocks it' };
}

/** "https://site.com/a?b" or "a?b" to "/a?b". */
export function toPath(input: string): string {
  const value = input.trim();
  try {
    if (/^https?:\/\//i.test(value)) { const u = new URL(value); return u.pathname + u.search; }
  } catch { /* treat it as a path */ }
  return value.startsWith('/') ? value : `/${value}`;
}

export interface RobotsChoices { answers: boolean; training: boolean; folders: string; sitemap: string }

/** Each private folder is one line. A named group ignores the * group, but these are blocked everywhere anyway. */
export function buildRobots({ answers, training, folders, sitemap }: RobotsChoices): string {
  const hidden = folders.split(/\r?\n/).map((f) => f.trim()).filter(Boolean).map((f) => `Disallow: ${f.startsWith('/') || f.startsWith('*') ? f : `/${f}`}`);
  const blocked = (use: Bot['use'], keep: string[] = []) => BOTS.filter((b) => b.use === use && !keep.includes(b.name)).map((b) => `User-agent: ${b.name}`);
  const parts = [['User-agent: *', ...(hidden.length ? hidden : ['Disallow:'])]];
  // Google, Bing and Apple use one bot for normal search too, so they always stay.
  if (!answers) parts.push(['# AI answer bots', ...blocked('answers', ['Googlebot', 'Bingbot', 'Applebot']), 'Disallow: /']);
  if (!training) parts.push(['# AI training bots', ...blocked('training'), 'Disallow: /']);
  if (sitemap.trim()) parts.push([`Sitemap: ${sitemap.trim()}`]);
  return `${parts.map((p) => p.join('\n')).join('\n\n')}\n`;
}
