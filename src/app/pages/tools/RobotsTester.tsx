import { useMemo, useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';
import { CheckField, Choices, Mark, Output, Problems, TextField, ToolFrame } from '../../components/ToolParts';
import { BOTS, buildRobots, check, parseRobots, toPath, type Bot } from '@/lib/robots';

const SAMPLE = `User-agent: *
Disallow: /cart
Disallow: /account

User-agent: GPTBot
Disallow: /

User-agent: PerplexityBot
Disallow: /

Sitemap: https://yourstore.com/sitemap.xml`;

const GROUPS: [use: Bot['use'], title: string][] = [['answers', 'Search and AI answers'], ['training', 'AI training']];

export default function RobotsTester() {
  const [mode, setMode] = useState<'test' | 'make'>('test');
  const [file, setFile] = useState(SAMPLE);
  const [page, setPage] = useState('https://yourstore.com/products/cold-brew-kit');
  const [make, setMake] = useState({ answers: true, training: true, folders: '/cart\n/account', sitemap: '' });

  const robots = useMemo(() => parseRobots(file), [file]);
  const path = toPath(page);
  const results = BOTS.map((bot) => ({ bot, ...check(robots, bot, path) }));
  const blocked = results.filter((r) => r.bot.use === 'answers' && !r.allowed);

  return (
    <CalculatorLayout slug="robots-txt-tester">
      <div className="mb-5 flex justify-center">
        <Choices label="What do you want to do?" value={mode} onChange={setMode} options={[['test', 'Test a file'], ['make', 'Make a file']]} />
      </div>

      {mode === 'test' ? (
        <ToolFrame result={(
          <>
            <h2 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.03em]" aria-live="polite">
              {blocked.length ? `${blocked.length} answer bot${blocked.length > 1 ? 's' : ''} cannot read this page` : 'All answer bots can read this page'}
            </h2>
            <Problems items={robots.problems.slice(0, 5)} />
            {GROUPS.map(([use, title]) => (
              <section key={use} className="mt-6">
                <h3 className="text-[14px] text-[var(--lx-slate)]">{title}</h3>
                <ul className="mt-2 border-t border-[var(--lx-line)]">
                  {results.filter((r) => r.bot.use === use).map(({ bot, allowed, reason }) => (
                    <li key={bot.name} className="flex items-baseline justify-between gap-4 border-b border-[var(--lx-line)] py-3">
                      <span className="min-w-0 text-[15px] font-medium [overflow-wrap:anywhere]">
                        {bot.name}
                        <span className="mt-0.5 block text-[13.5px] font-normal leading-[1.5] text-[var(--lx-slate)]">{bot.does}</span>
                        {!allowed && <span className="block font-mono text-[13px] font-normal text-[var(--lx-slate)]">{reason}</span>}
                      </span>
                      <Mark tone={allowed ? 'good' : use === 'answers' ? 'warn' : 'plain'}>{allowed ? 'Allowed' : 'Blocked'}</Mark>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        )}>
          <TextField label="Your robots.txt" value={file} onChange={setFile} rows={14} mono hint="Open yoursite.com/robots.txt, copy everything and paste it here. An example is loaded." />
          <TextField label="Website link" type="url" value={page} onChange={setPage} hint="The page you want to test." />
        </ToolFrame>
      ) : (
        <ToolFrame result={(
          <>
            <Output title="Your robots.txt" text={buildRobots(make)} tool="robots-txt-tester" />
            <p className="mt-6 text-[15px] leading-[1.6] text-[var(--lx-slate)]">Save it as robots.txt in the main folder of your site, so it opens at yoursite.com/robots.txt. If you already have a file, compare the two before you replace it.</p>
          </>
        )}>
          <CheckField label="Let AI answers find my site" hint="ChatGPT search, Claude, Perplexity and others. Turning this off can remove you from their answers." checked={make.answers} onChange={(answers) => setMake((m) => ({ ...m, answers }))} />
          <CheckField label="Let AI makers train on my site" hint="Turning this off does not remove you from Google Search." checked={make.training} onChange={(training) => setMake((m) => ({ ...m, training }))} />
          <TextField label="Folders to keep out of search" value={make.folders} onChange={(folders) => setMake((m) => ({ ...m, folders }))} rows={4} mono hint="One on each line. This is a request to bots, not a lock, so never rely on it for private data." />
          <TextField label="Sitemap (optional)" type="url" value={make.sitemap} onChange={(sitemap) => setMake((m) => ({ ...m, sitemap }))} placeholder="https://yoursite.com/sitemap.xml" />
        </ToolFrame>
      )}
    </CalculatorLayout>
  );
}
