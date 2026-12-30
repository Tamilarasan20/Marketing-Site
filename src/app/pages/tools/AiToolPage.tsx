import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { useCopy } from '../../components/NextStep';
import { FaqSection } from '../../components/site/sections';
import { Button, Container, Kicker, SIGNUP_URL } from '../../components/site/ui';
import { aiTools, toolFaq, toolPrompt, TOOL_PRICE, TOOL_STEPS } from '../../data/aiTools';
import { getBlogSummary } from '../../data/blogList';
import { TOOL_EXAMPLES } from '../../data/toolExamples';
import { TOOL_GUIDES } from '../../data/toolGuides';
import { getSimilarTools, type Tool } from '../../data/toolsData';

const H2 = 'text-[20px] font-semibold tracking-[-0.02em]';
const LINK = 'block rounded-[16px] bg-[var(--lx-mist)] p-4 text-[15px] font-medium transition-colors hover:bg-[var(--lx-mist-ink)]';

/** The page of every AI tool: an example, a box for the request, then sign-up. It runs no AI. */
export default function AiToolPage({ tool }: { tool: Tool }) {
  const [details, setDetails] = useState('');
  const used = useRef(false);
  const guide = TOOL_GUIDES[tool.category];
  const posts = guide.posts.flatMap((slug) => getBlogSummary(slug) ?? []);
  const filled = details.trim().length > 0;
  const { said, copy } = useCopy(toolPrompt(tool, details), () => window.minilytics?.('goal', 'tool_copy', { tool: tool.slug }));

  const type = (value: string) => {
    if (!used.current) window.minilytics?.('goal', 'tool_used', { tool: tool.slug });
    used.current = true;
    setDetails(value);
  };

  return (
    <div className="lx lx-green">
      <Container>
        <header className="mx-auto max-w-[760px] pb-10 pt-28 text-center md:pb-14 md:pt-36">
          <Kicker><Link to="/tools">Marketing tools</Link></Kicker>
          <h1 className="lx-h2 mt-4">{tool.name}</h1>
          <p className="lx-lead mx-auto mt-5 max-w-[560px]">{tool.description}</p>
        </header>

        <div className="mx-auto grid max-w-[1000px] rounded-[28px] border border-[var(--lx-line)] bg-[var(--lx-mist)] p-2 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col p-4 sm:p-7">
            <label htmlFor="tool-details" className="text-[15px] font-medium">What do you need?</label>
            <textarea id="tool-details" rows={6} maxLength={4000} value={details} onChange={(e) => type(e.target.value)} aria-describedby="tool-hints"
              placeholder="Your product, who it is for and the tone you like"
              className="mt-2 w-full flex-1 resize-y rounded-[14px] border border-[var(--lx-line)] bg-[var(--lx-ground)] p-3.5 text-[16px] leading-[1.5] !outline-none transition-colors placeholder:text-[var(--lx-mute)] focus:border-[var(--lx-mute)]" />
            <div id="tool-hints" className="mt-4 text-[13.5px] leading-[1.5] text-[var(--lx-slate)]">
              <p>Good to include:</p>
              <ul className="mt-1 list-disc pl-5">{guide.give.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {/* A new tab, so the request stays here in case the copy is lost before the plan is picked. */}
              <Button href={SIGNUP_URL} target="_blank" rel="noopener" onClick={() => { if (filled) void copy(); }}
                data-ml-goal="signup_click" data-ml-goal-location="ai_tool" data-ml-goal-tool={tool.slug}>
                Create it in Loraloop
              </Button>
              <button type="button" disabled={!filled} onClick={copy}
                className="h-11 rounded-full border border-[var(--lx-line)] bg-[var(--lx-ground)] px-5 text-[15px] font-medium transition-colors hover:border-[var(--lx-mute)] disabled:cursor-not-allowed disabled:opacity-50">
                <span aria-live="polite">{said ?? 'Copy prompt'}</span>
              </button>
            </div>
            <p className="mt-3 text-[13.5px] leading-[1.5] text-[var(--lx-slate)]">
              <Link to="/pricing" className="underline underline-offset-4">{TOOL_PRICE}</Link> Or copy the prompt into Claude, ChatGPT or others.
            </p>
          </div>

          <figure className="min-w-0 rounded-[22px] bg-[var(--lx-ground)] p-5 sm:p-7">
            <figcaption className="text-[15px] text-[var(--lx-slate)]">Example for Kettle Lane, a made-up coffee shop</figcaption>
            <p className="mt-4 whitespace-pre-line text-[17px] leading-[1.6] [overflow-wrap:anywhere]">{TOOL_EXAMPLES[tool.slug]}</p>
          </figure>
        </div>

        <div className="mx-auto grid max-w-[1000px] gap-10 pt-20 md:grid-cols-2 md:pt-28">
          <section aria-labelledby="tool-how">
            <h2 id="tool-how" className={H2}>How it works</h2>
            <ol className="mt-4 border-t border-[var(--lx-line)]">
              {TOOL_STEPS.map((step, i) => (
                <li key={step} className="grid grid-cols-[28px_1fr] border-b border-[var(--lx-line)] py-4 text-[15.5px] leading-[1.6]">
                  <span className="text-[var(--lx-mute)]">{i + 1}</span><span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
          <section aria-labelledby="tool-check">
            <h2 id="tool-check" className={H2}>Check before you use the result</h2>
            <ul className="mt-4 border-t border-[var(--lx-line)]">
              {guide.check.map((x) => <li key={x} className="border-b border-[var(--lx-line)] py-4 text-[15.5px] leading-[1.6]">{x}</li>)}
            </ul>
          </section>
        </div>
      </Container>

      <FaqSection items={toolFaq(tool)} id="tool-faq" />

      <Container>
        <div className="mx-auto grid max-w-[1000px] gap-10 pb-28 md:grid-cols-2">
          <section aria-labelledby="tool-others">
            <h2 id="tool-others" className={H2}>More tools like this</h2>
            <ul className="mt-4 grid gap-2">
              {getSimilarTools(tool.slug, aiTools, 6).map((t) => <li key={t.slug}><Link to={`/tools/${t.slug}`} className={LINK}>{t.name}</Link></li>)}
            </ul>
            <Link to="/tools" className="mt-4 inline-block py-2 text-[15px] underline underline-offset-4">See all tools</Link>
          </section>
          <section aria-labelledby="tool-guides">
            <h2 id="tool-guides" className={H2}>Guides</h2>
            <ul className="mt-4 grid gap-2">
              {posts.map((p) => <li key={p.slug}><Link to={`/blog/${p.slug}`} className={LINK}>{p.title}</Link></li>)}
            </ul>
          </section>
        </div>
      </Container>
    </div>
  );
}
