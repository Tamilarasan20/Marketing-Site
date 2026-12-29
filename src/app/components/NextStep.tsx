import { useRef, useState } from "react";
import { Link } from "react-router";
import { offerPricing, setupLine, toolOffer, type TopicOffer } from "../data/offers";
import { SIGNUP_URL } from "./site/ui";

/** Copies `text`. Where the browser blocks copying, `blocked` selects the text so people can copy it themselves. */
function useCopy(text: string, onCopy: () => void, blocked?: () => void) {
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

/** Copies a tool's result. */
export function CopyResult({ text }: { text: string }) {
  const { said, copy } = useCopy(text, () => window.minilytics?.("goal", "tool_copy", { tool: currentTool() }));
  return (
    <button type="button" onClick={copy} className="min-h-10 rounded-lg border border-[#d4d4d4] px-3 text-sm font-medium text-[#111111] transition-colors hover:bg-[#f5f5f5]">
      <span aria-live="polite">{said ?? "Copy to clipboard"}</span>
    </button>
  );
}

/** The tool in the address: /tools/hook-generator gives "hook-generator". */
export const currentTool = () => window.location.pathname.split("/").filter(Boolean).pop() ?? "";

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

/** Under a tool's result. */
export function ToolNextStep({ slug }: { slug: string }) {
  return (
    <div className="mb-12 mt-8">
      <NextStep offer={toolOffer(slug)} place="tool_result" />
    </div>
  );
}
