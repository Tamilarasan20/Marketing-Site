/**
 * The small demos in "How you work with it" (#ways) and the languages section. Every text comes from the page's HTML,
 * so it is already in the visitor's language. Without this script each demo shows a finished example.
 */

const still = matchMedia("(prefers-reduced-motion:reduce)");

/** Runs `step` again and again while the panel is on screen, until it returns false or the visitor takes over. */
function whileShown(panel: HTMLElement, every: number, step: () => boolean) {
  let timer = 0, seen = false;
  const stop = () => { clearInterval(timer); timer = 0; };
  const go = () => {
    stop();
    if (seen && !still.matches) timer = window.setInterval(() => { if (!document.hidden && !step()) stop(); }, every);
  };
  // A closed panel is hidden, so opening its tab brings it on screen as well.
  new IntersectionObserver(([entry]) => {
    if (entry!.isIntersecting === seen) return;
    seen = entry!.isIntersecting;
    if (seen) go(); else stop();
  }, { threshold: 0.35 }).observe(panel);
  return { go, stop };
}

/** Teammates tick off their steps; the last one is the visitor's. */
function startChecklist(panel: HTMLElement) {
  const list = panel.querySelector<HTMLElement>(".todo")!;
  const steps = [...list.querySelectorAll<HTMLElement>("li")];
  const count = panel.querySelector<HTMLElement>("[data-count]")!;
  const approve = panel.querySelector<HTMLButtonElement>("[data-approve]")!, again = panel.querySelector<HTMLButtonElement>("[data-again]")!;
  const show = (done: number) => {
    steps.forEach((step, i) => { step.dataset.state = i < done ? "done" : i === done ? "now" : "next"; });
    count.textContent = String(done);
    list.style.setProperty("--done", String(done / steps.length));
    approve.disabled = done !== steps.length - 1;
    approve.hidden = done === steps.length;
    again.hidden = done !== steps.length;
  };
  let done = steps.length - 1;
  const run = whileShown(panel, 1100, () => {
    if (done < steps.length - 1) show(++done);
    return done < steps.length - 1;
  });
  approve.addEventListener("click", () => { done = steps.length; show(done); again.focus({ preventScroll: true }); });
  again.addEventListener("click", () => {
    done = still.matches ? steps.length - 1 : 0;
    show(done);
    run.go();
  });
  if (!still.matches) done = 0;
  show(done);
}

/** The AI the team runs on. It changes by itself until the visitor picks one. */
function startAiPicker(panel: HTMLElement) {
  const picks = [...panel.querySelectorAll<HTMLButtonElement>(".ring button")];
  const name = panel.querySelector<HTMLElement>("[data-ai]")!;
  const pick = (at: number) => {
    picks.forEach((one, i) => one.setAttribute("aria-pressed", String(i === at)));
    name.textContent = picks[at]!.getAttribute("aria-label");
  };
  let at = 0;
  const run = whileShown(panel, 1700, () => { at = (at + 1) % picks.length; pick(at); return true; });
  picks.forEach((one, i) => one.addEventListener("click", () => { run.stop(); at = i; pick(i); }));
}

function startApps(panel: HTMLElement) {
  const apps = [...panel.querySelectorAll<HTMLButtonElement>(".apps button")];
  const count = panel.querySelector<HTMLElement>("[data-count]")!;
  apps.forEach((app) => app.addEventListener("click", () => {
    app.setAttribute("aria-pressed", String(app.getAttribute("aria-pressed") !== "true"));
    count.textContent = String(apps.filter((one) => one.getAttribute("aria-pressed") === "true").length);
  }));
}

/** A clock in half-hour steps. The landscape behind it turns to evening with it. */
function startClock(panel: HTMLElement, section: HTMLElement) {
  const dial = panel.querySelector<HTMLInputElement>("input")!;
  const digits = [...panel.querySelectorAll<HTMLElement>(".flip b")], half = panel.querySelector<HTMLElement>(".flip small")!;
  const said = panel.querySelector<HTMLElement>("[data-time]")!;
  const lang = document.documentElement.lang;
  const format = new Intl.DateTimeFormat(lang, { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
  const twelve = lang.startsWith("en");
  const show = () => {
    const minutes = dial.valueAsNumber * 30, hour = Math.floor(minutes / 60);
    const shown = `${String(twelve ? hour % 12 || 12 : hour).padStart(2, "0")}${String(minutes % 60).padStart(2, "0")}`;
    digits.forEach((digit, i) => {
      if (digit.textContent === shown[i]) return;
      digit.textContent = shown[i]!;
      if (!still.matches) digit.animate([{ transform: "rotateX(-80deg)", opacity: 0.3 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
    half.textContent = hour < 12 ? "AM" : "PM";
    half.hidden = !twelve;
    said.textContent = format.format(minutes * 60_000);
    dial.setAttribute("aria-valuetext", said.textContent);
    section.toggleAttribute("data-dark-out", hour < 6 || hour >= 18);
  };
  dial.addEventListener("input", show);
  panel.querySelectorAll<HTMLButtonElement>("[data-step]").forEach((button) => button.addEventListener("click", () => {
    dial.value = String((dial.valueAsNumber + Number(button.dataset.step) + 48) % 48);
    show();
  }));
  const often = [...panel.querySelectorAll<HTMLButtonElement>(".often button")];
  often.forEach((one) => one.addEventListener("click", () => often.forEach((other) => other.setAttribute("aria-pressed", String(other === one)))));
  show();
}

/** A sample call. It moves from voice to video by itself until the visitor picks one. */
function startCall(panel: HTMLElement) {
  const card = panel.querySelector<HTMLElement>(".call")!;
  const lines = [...panel.querySelectorAll<HTMLElement>(".call-talk li")];
  const modes = [...panel.querySelectorAll<HTMLButtonElement>("button[data-mode]")];
  const use = (mode: string) => {
    card.dataset.mode = mode;
    modes.forEach((one) => one.setAttribute("aria-pressed", String(one.dataset.mode === mode)));
  };
  let at = lines.length - 1, picked = false;
  const say = (next: number) => { at = next; lines.forEach((line, i) => line.toggleAttribute("data-on", i === at)); };
  modes.forEach((one) => one.addEventListener("click", () => { picked = true; use(one.dataset.mode!); }));
  if (!still.matches) say(0);
  whileShown(panel, 2100, () => {
    say((at + 1) % lines.length);
    if (at === 0 && !picked) use(card.dataset.mode === "voice" ? "video" : "voice");
    return true;
  });
}

export function startMoments(section: HTMLElement) {
  const [list, ai, apps, clock, call] = [...section.querySelectorAll<HTMLElement>(".moment")];
  startChecklist(list!);
  startAiPicker(ai!);
  startApps(apps!);
  startClock(clock!, section);
  startCall(call!);
}

/** A greeting and a post in each language of the app. */
export function startLanguages(section: HTMLElement) {
  const picks = [...section.querySelectorAll<HTMLButtonElement>("[data-hi]")];
  const hi = section.querySelector<HTMLElement>(".hi")!, post = section.querySelector<HTMLElement>("[data-post]")!;
  const pick = (one: HTMLButtonElement) => {
    picks.forEach((other) => other.setAttribute("aria-pressed", String(other === one)));
    for (const [place, text] of [[hi, one.dataset.hi!], [post, one.dataset.line!]] as const) {
      place.textContent = text;
      place.lang = one.lang;
      if (!still.matches) place.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
  };
  let at = Math.max(0, picks.findIndex((one) => document.documentElement.lang.startsWith(one.lang)));
  pick(picks[at]!);
  const run = whileShown(section, 2200, () => { at = (at + 1) % picks.length; pick(picks[at]!); return true; });
  picks.forEach((one, i) => one.addEventListener("click", () => { run.stop(); at = i; pick(one); }));
}
