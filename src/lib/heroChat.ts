/**
 * While the hero is on screen, the sample window under it shows the same request as the task box: the visitor's
 * message, then what Lora answers. The real sample chat is underneath and comes back as soon as the page scrolls on or
 * the visitor uses the window. Screen readers get the request from the task box, so this copy is hidden from them.
 */
export interface HeroChat {
  ask(text: string): void;
  answer(text: string): void;
  result(text: string): void;
}

export function heroChat(window: HTMLElement, atHero: () => boolean): HeroChat {
  const chat = window.querySelector<HTMLElement>(".ld-chat")!;
  const layer = document.createElement("div");
  const thread = document.createElement("div");
  layer.className = "ld-hero";
  layer.setAttribute("aria-hidden", "true");
  thread.className = "ld-thread";
  layer.append(chat.querySelector(".ld-head")!.cloneNode(true), thread);

  const follow = () => { layer.hidden = !atHero(); };
  const stop = () => {
    layer.remove();
    removeEventListener("scroll", follow);
    removeEventListener("resize", follow);
    window.removeEventListener("pointerdown", stop);
    window.removeEventListener("focusin", stop);
  };
  follow();
  addEventListener("scroll", follow, { passive: true });
  addEventListener("resize", follow);
  window.addEventListener("pointerdown", stop);
  window.addEventListener("focusin", stop);
  chat.append(layer);

  const bubble = (className: string, ...inside: (string | Node)[]) => {
    const p = document.createElement("p");
    p.className = className;
    p.append(...inside);
    return p;
  };
  const dots = () => bubble("ld-say ld-typing", ...[0, 1, 2].map(() => document.createElement("i")));
  const say = (text: string) => {
    thread.querySelector(".ld-typing")?.remove();
    thread.append(bubble("ld-say", text));
  };

  return {
    ask: (text) => thread.replaceChildren(bubble("ld-you", text), dots()),
    answer: (text) => { say(text); thread.append(dots()); },
    result: say,
  };
}
