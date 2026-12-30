import type { HeroChat } from "./heroChat";

/**
 * The task box in the home page's hero. Each <li> is one task: the request is typed, the characters work on it in two
 * rounds, then the result shows. The sample window under it plays the same task. The page's HTML has every text, so they are in its language.
 */
const TYPE_MS = 34;
const HOLD = { read: 700, work: 2100, done: 3400 };

export function startHeroTasks(box: HTMLElement, openChat: () => HeroChat): void {
  const tasks = [...box.querySelectorAll<HTMLElement>("li")];
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  if (calm.matches) return;
  const chat = openChat();

  const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
  let seen = true;
  let wake: (() => void) | undefined;
  new IntersectionObserver(([entry]) => {
    seen = entry!.isIntersecting;
    if (seen) wake?.();
  }).observe(box);
  const onScreen = () => (seen ? Promise.resolve() : new Promise<void>((done) => { wake = done; }));

  const play = async (task: HTMLElement) => {
    const request = task.querySelector<HTMLElement>(".q")!;
    const text = request.textContent!;
    tasks.forEach((one) => one.classList.toggle("on", one === task));
    task.dataset.step = "type";
    box.dataset.busy = "";
    // The whole request keeps its place from the start, so lines never jump while it is typed.
    const typed = document.createElement("span");
    const rest = document.createElement("span");
    rest.className = "rest";
    request.replaceChildren(typed, rest);
    for (let i = 0; i <= text.length; i++) {
      typed.textContent = text.slice(0, i);
      rest.textContent = text.slice(i);
      await wait(TYPE_MS);
    }
    request.textContent = text;
    chat.ask(text);
    await wait(HOLD.read);
    for (const step of ["one", "two"]) {
      task.dataset.step = step;
      await wait(HOLD.work);
      if (step === "one") chat.answer(task.querySelector(".s")!.textContent!);
    }
    task.dataset.step = "done";
    chat.result(task.querySelector(".d")!.textContent!);
    delete box.dataset.busy;
    await wait(HOLD.done);
  };

  void (async () => {
    for (let i = 0; !calm.matches; i = (i + 1) % tasks.length) {
      await onScreen();
      await play(tasks[i]!);
    }
  })();
}
