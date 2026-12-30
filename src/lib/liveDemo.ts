/**
 * The interactive sample window. Home 2 is plain HTML and /interactive-demo is React, so the window is an HTML
 * string (every chat and answer is in it, so it is translated and readable without scripts) plus one small script.
 */
import { DEMO_CHATS, LIVE_DEMO, type DemoChat } from "../app/data/liveDemo";

const SIGNUP = "https://app.loraloop.com/signup";

const APPS = [
  ["Shopify", "shopify.svg"],
  ["Meta Ads", "meta-ads.svg"],
  ["Google Ads", "google-ads.svg"],
  ["Klaviyo", "klaviyo.svg"],
  ["Instagram", "instagram.svg"],
];

const esc = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const icon = (path: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const CHECK = icon("M5 12.5l4.500 4.500L19 7.500");
const CLOCK = icon("M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0");
const CROSS = icon("M6 6l12 12M18 6L6 18");
const UP = icon("M12 19V5M6 11l6-6 6 6");
const ARROW = icon("M5 12h14M13 6l6 6-6 6");

const face = (c: DemoChat) => `<img src="${c.img}" alt="" width="360" height="360">`;

const tab = (c: DemoChat, i: number) =>
  `<button type="button" role="tab" id="ld-tab-${c.id}" data-chat="${c.id}" aria-controls="ld-chat-${c.id}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}" style="--tone:${c.tone}">` +
  `${face(c)}<span><b>${esc(c.name)}</b><small>${esc(c.role)}</small></span><i class="ld-new" role="img" aria-label="Waiting for you"></i><i class="ld-ok" role="img" aria-label="Approved" hidden>${CHECK}</i></button>`;

const group = (name: string | undefined) =>
  `<div role="presentation" class="ld-group"${name ? "" : " data-lead"}>${name ? `<p role="presentation">${esc(name)}</p>` : ""}${DEMO_CHATS.map((c, i) => (c.group === name ? tab(c, i) : "")).join("")}</div>`;

const chat = (c: DemoChat, i: number) => `<div class="ld-chat" role="tabpanel" id="ld-chat-${c.id}" data-chat="${c.id}" aria-labelledby="ld-tab-${c.id}" style="--tone:${c.tone}"${i ? " hidden" : ""}>
<div class="ld-head">${face(c)}<b>${esc(c.name)}</b><span>${esc(c.role)}</span></div>
<div class="ld-log" tabindex="-1" role="log" aria-label="Sample chat"><div class="ld-thread">
<p class="ld-you">${esc(c.ask)}</p>
<p class="ld-say">${esc(c.answer)}</p>
<div class="ld-card"><b>${esc(c.card.title)}</b><ul>${c.card.rows.map((r) => `<li><span>${esc(r.name)}</span><span>${esc(r.value)}</span></li>`).join("")}</ul></div>
<p class="ld-state" data-when="waiting">${CLOCK}<span>Waiting for your answer</span></p>
<p class="ld-state" data-when="approved" hidden>${CHECK}<span>You approved this</span></p>
<p class="ld-say" data-when="approved" hidden>${esc(c.approved)}</p>
<p class="ld-state" data-when="declined" hidden>${CROSS}<span>You said not yet</span></p>
<p class="ld-say" data-when="declined" hidden>${esc(c.declined)}</p>
<div class="ld-extra" hidden><p class="ld-you"></p><p class="ld-say"><span>${esc(LIVE_DEMO.reply)}</span> <a href="${SIGNUP}" data-ml-goal="signup_click" data-ml-goal-location="live_demo_chat">Get started</a></p></div>
</div></div>
<div class="ld-foot">
<div class="ld-ask" role="group" aria-label="Approval" data-when="waiting"><p><b>${esc(c.approval.title)}</b><small>${esc(c.approval.detail)}</small></p><button type="button" data-answer="declined">${esc(c.approval.no)}</button><button type="button" class="ld-yes" data-answer="approved">${esc(c.approval.yes)}</button></div>
<button type="button" class="ld-next" hidden><span>Open the next chat</span>${ARROW}</button>
<form class="ld-box"><input name="q" placeholder="Send a message" aria-label="Send a message" maxlength="300" autocomplete="off"><button type="submit" aria-label="Send" disabled>${UP}</button></form>
</div>
</div>`;

export function liveDemoHtml(): string {
  const groups = [...new Set(DEMO_CHATS.map((c) => c.group))];
  return `<div class="ld-window">
<div class="ld-bar"><span class="ld-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>Sample store</span><span><b class="ld-count" aria-live="polite">0/${DEMO_CHATS.length}</b> <span>approved</span></span></div>
<div class="ld-side"><div role="tablist" aria-label="Sample chats" class="ld-tabs">${groups.map(group).join("")}</div>
<div class="ld-apps"><span>Connected</span>${APPS.map(([name, logo]) => `<img src="/home-2/logos/${logo}" alt="${name}" title="${name}" width="16" height="16">`).join("")}</div></div>
${DEMO_CHATS.map(chat).join("\n")}
<div class="ld-end" hidden><p><b>That’s your week approved.</b> <span>Now try it with your own store.</span></p><a href="${SIGNUP}" data-ml-goal="signup_click" data-ml-goal-location="live_demo_done">Get started</a></div>
</div>`;
}

type Answer = "approved" | "declined";

/**
 * `progress` ties the window to the page's scroll: 0 opens the first chat, 1 the last one, and null leaves the window
 * alone. It stops as soon as the visitor uses the window.
 */
export function startLiveDemo(root: HTMLElement, progress?: () => number | null): () => void {
  const all = <T extends HTMLElement>(selector: string, from: ParentNode = root) => [...from.querySelectorAll<T>(selector)];
  const tabs = all<HTMLButtonElement>('[role="tab"]');
  const chats = all('[role="tabpanel"]');
  const answers = new Map<string, Answer>();
  const goal = (name: string, id: string) => window.minilytics?.("goal", name, { chat: id });
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const open = (id: string) => {
    tabs.forEach((t) => {
      const on = t.dataset.chat === id;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    chats.forEach((c) => { c.hidden = c.dataset.chat !== id; });
  };

  const nextWaiting = () => tabs.find((t) => !answers.has(t.dataset.chat!));

  const toEnd = (panel: HTMLElement) => {
    const log = panel.querySelector<HTMLElement>(".ld-log")!;
    log.scrollTo({ top: log.scrollHeight, behavior: still ? "auto" : "smooth" });
    return log;
  };

  const decide = (panel: HTMLElement, answer: Answer) => {
    const id = panel.dataset.chat!;
    answers.set(id, answer);
    all("[data-when]", panel).forEach((e) => { e.hidden = e.dataset.when !== answer; });
    const own = tabs.find((t) => t.dataset.chat === id)!;
    own.querySelector<HTMLElement>(".ld-new")!.hidden = true;
    own.querySelector<HTMLElement>(".ld-ok")!.hidden = answer !== "approved";
    const approved = [...answers.values()].filter((a) => a === "approved").length;
    root.querySelector(".ld-count")!.textContent = `${approved}/${tabs.length}`;
    root.querySelector<HTMLElement>(".ld-end")!.hidden = approved < tabs.length;
    all(".ld-next").forEach((b) => { b.hidden = !nextWaiting() || !answers.has(b.closest<HTMLElement>("[data-chat]")!.dataset.chat!); });
    // The clicked button goes away, so keep keyboard focus in the chat.
    toEnd(panel).focus({ preventScroll: true });
    goal(answer === "approved" ? "live_demo_approve" : "live_demo_decline", id);
  };

  const onClick = (e: MouseEvent) => {
    const button = (e.target as Element).closest<HTMLButtonElement>("button");
    if (!button) return;
    const panel = button.closest<HTMLElement>('[role="tabpanel"]');
    if (button.getAttribute("role") === "tab") open(button.dataset.chat!);
    else if (panel && button.dataset.answer) decide(panel, button.dataset.answer as Answer);
    else if (button.classList.contains("ld-next")) {
      const next = nextWaiting();
      if (!next) return;
      open(next.dataset.chat!);
      next.focus({ preventScroll: true });
    }
  };

  const onKey = (e: KeyboardEvent) => {
    const at = tabs.indexOf(e.target as HTMLButtonElement);
    if (at < 0) return;
    const to = { ArrowDown: at + 1, ArrowRight: at + 1, ArrowUp: at - 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = tabs[(to + tabs.length) % tabs.length]!;
    open(next.dataset.chat!);
    next.focus();
  };

  const onInput = (e: Event) => {
    const input = e.target as HTMLInputElement;
    input.form!.querySelector("button")!.disabled = !input.value.trim();
  };

  const onSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const panel = form.closest<HTMLElement>('[role="tabpanel"]')!;
    const input = form.querySelector("input")!;
    const text = input.value.trim();
    if (!text) return;
    const blank = panel.querySelector<HTMLElement>(".ld-extra[hidden]")!;
    const extra = blank.cloneNode(true) as HTMLElement;
    extra.querySelector(".ld-you")!.textContent = text;
    extra.hidden = false;
    blank.before(extra);
    input.value = "";
    form.querySelector("button")!.disabled = true;
    toEnd(panel);
    goal("live_demo_message", panel.dataset.chat!);
  };

  const steer = () => {
    const done = progress!();
    if (done === null) return;
    const id = tabs[Math.floor(Math.min(0.999, done) * tabs.length)]!.dataset.chat!;
    if (chats.find((c) => !c.hidden)!.dataset.chat !== id) open(id);
  };
  const letGo = () => {
    removeEventListener("scroll", steer);
    root.removeEventListener("pointerdown", letGo);
    root.removeEventListener("focusin", letGo);
  };
  if (progress && !still) {
    addEventListener("scroll", steer, { passive: true });
    root.addEventListener("pointerdown", letGo);
    root.addEventListener("focusin", letGo);
  }

  root.addEventListener("click", onClick);
  root.addEventListener("keydown", onKey);
  root.addEventListener("input", onInput);
  root.addEventListener("submit", onSubmit);
  return () => {
    letGo();
    root.removeEventListener("click", onClick);
    root.removeEventListener("keydown", onKey);
    root.removeEventListener("input", onInput);
    root.removeEventListener("submit", onSubmit);
  };
}
