import { useRef, useState } from "react";
import { Link } from "react-router";
import { finishStep, offerPricing, setupLine, toolOffer, type EarlyStep, type TopicOffer } from "../data/offers";
import { SIGNUP_URL } from "./site/ui";

/** Copies `text`. Where the browser blocks copying, `blocked` selects the text so people can copy it themselves. */
export function useCopy(text: string, onCopy: () => void, blocked?: () => void) {
  const [said, setSaid] = useState<string>();
  const say = (word: string) => {
    setSaid(word);
    window.setTimeout(() => setSaid(undefined), 1800);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      say("Copied");
      onCopy();
    } catch {
      blocked?.();
      say(blocked ? "Select it" : "Not copied");
    }
  };
  return { said, copy };
}

/** One line to copy, with its button. */
export function CopyLine({ text, onCopy }: { text: string; onCopy: () => void }) {
  const line = useRef<HTMLElement>(null);
  const { said, copy } = useCopy(text, onCopy, () => line.current && window.getSelection()?.selectAllChildren(line.current));
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-[#e5e5e5] bg-white py-1.5 pl-3.5 pr-1.5">
      <code ref={line} className="min-w-0 flex-1 font-mono text-[13px] leading-[1.5] text-[#111111] [overflow-wrap:anywhere]">{text}</code>
      <button type="button" onClick={copy} className="min-h-11 min-w-[76px] shrink-0 rounded-lg bg-[var(--solid,#111111)] px-3 text-sm font-medium text-[var(--on-solid,#ffffff)] transition-opacity hover:opacity-85">
        <span aria-live="polite">{said ?? "Copy"}</span>
      </button>
    </div>
  );
}

/** What Loraloop does next with the topic of the page. `text` replaces the offer's own sentence. */
export function NextStep({ offer, place, text }: { offer: TopicOffer; place: string; text?: string }) {
  return (
    <aside aria-label="Next step with Loraloop" className="rounded-2xl border border-[#e5e5e5] bg-[#fafafa] p-5 sm:p-7">
      <p className="font-['Satoshi',sans-serif] text-xl font-bold leading-[1.3] text-[#111111] md:text-2xl">{offer.title}</p>
      <p className="mt-2 max-w-[60ch] font-['General_Sans',sans-serif] text-base font-medium leading-[1.6] text-[#525252]">{text ?? offer.body}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2.5">
        <a href={SIGNUP_URL} data-ml-goal="signup_click" data-ml-goal-location={place} data-ml-goal-topic={offer.topic}
          className="inline-flex h-12 items-center justify-center rounded-full bg-[#111111] px-6 font-['Satoshi',sans-serif] text-[15px] font-bold text-white transition-colors hover:bg-[#333333] max-sm:w-full">
          Start with Loraloop
        </a>
        <Link to={offerPricing(offer)} data-ml-goal="offer_pricing" data-ml-goal-location={place} data-ml-goal-topic={offer.topic}
          className="text-sm leading-[1.5] text-[#525252] underline underline-offset-4">{offer.price}</Link>
      </div>
      {offer.more && (
        <Link to={offer.more.to} data-ml-goal="offer_more" data-ml-goal-location={place} data-ml-goal-topic={offer.topic}
          className="mt-3 inline-block py-1 text-sm text-[#111111] underline underline-offset-4">
          {offer.more.label}
        </Link>
      )}
      <div className="mt-5 border-t border-[#e5e5e5] pt-5">
        <p className="mb-2.5 text-sm leading-[1.5] text-[#525252]">Use Claude or ChatGPT? Paste this line there:</p>
        <CopyLine text={setupLine(offer)} onCopy={() => window.minilytics?.("goal", "offer_copy", { location: place, topic: offer.topic })} />
      </div>
    </aside>
  );
}

const EARLY_BUTTON = "inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-[var(--solid,#111111)] px-5 font-['Satoshi',sans-serif] text-[15px] font-bold text-[var(--on-solid,#ffffff)] transition-opacity hover:opacity-85 max-sm:w-full";

/** The small box near the top of a post, and under a free tool's result. */
export function EarlyNextStep({ step, offer, place = "blog_early" }: { step: EarlyStep; offer: TopicOffer; place?: string }) {
  return (
    <aside aria-label="Try it with Loraloop" className="my-7 flex flex-col gap-4 rounded-2xl border border-[#e5e5e5] p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
      <div className="min-w-0 font-['General_Sans',sans-serif]">
        <p className="font-['Satoshi',sans-serif] text-lg font-bold leading-[1.35] text-[#111111]">{step.title}</p>
        <p className="mt-1 text-[15px] leading-[1.55] text-[#525252]">{step.body}</p>
        {!step.to && (
          <Link to={offerPricing(offer)} data-ml-goal="offer_pricing" data-ml-goal-location={place} data-ml-goal-topic={offer.topic}
            className="mt-1.5 inline-block text-sm leading-[1.5] text-[#525252] underline underline-offset-4">{offer.price}</Link>
        )}
      </div>
      {step.to
        ? <Link to={step.to} data-ml-goal="early_step" data-ml-goal-location={place} data-ml-goal-topic={offer.topic} className={EARLY_BUTTON}>{step.button}</Link>
        : <a href={SIGNUP_URL} data-ml-goal="signup_click" data-ml-goal-location={place} data-ml-goal-topic={offer.topic} className={EARLY_BUTTON}>{step.button}</a>}
    </aside>
  );
}

/** Right under what the tool made or found, for the tools that have a finish step. */
export function ToolFinish({ slug }: { slug: string }) {
  const step = finishStep(slug);
  return step ? <EarlyNextStep step={step} offer={toolOffer(slug)} place="tool_finish" /> : null;
}

/** Further down a tool's page. */
export function ToolNextStep({ slug }: { slug: string }) {
  return (
    <div className="mb-12 mt-8">
      <NextStep offer={toolOffer(slug)} place="tool_result" />
    </div>
  );
}
