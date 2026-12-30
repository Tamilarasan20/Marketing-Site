/**
 * The first scenes of the home page play on one screen that stays put while the page scrolls: the hero, a bright page
 * with the request, the sample window, the same window as a laptop that closes, the night, and the finished work at sunrise.
 * Reduced motion, short windows and phones on their side get the same scenes one under another (styles/home-film.css).
 */

/** The same condition decides the class in the <head> of home-2/index.html, before the first paint. */
const FILM = "(min-width:1021px) and (min-height:680px) and (prefers-reduced-motion:no-preference),(max-width:1020px) and (orientation:portrait) and (min-height:500px) and (prefers-reduced-motion:no-preference)";

/** Times are in screens scrolled. The .story height in home-film.css is END plus one screen. */
const END = 8.1;
const DEMO = { from: 2.3, to: 4.6 };
/** The window is a tall phone screen below this width, so a small laptop closes in its place. */
const PHONE = "(max-width:767px)";

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => x * x * (3 - 2 * x);
const mix = (a: number, b: number, x: number) => a + (b - a) * x;

interface Point { x: number; y: number }

export interface HomeFilm {
  /** How far the visitor is through the sample window's scene, 0 to 1; null outside it. */
  demoProgress(): number | null;
}

export function startHomeFilm(story: HTMLElement): HomeFilm {
  const find = <T extends HTMLElement>(selector: string) => story.querySelector<T>(selector)!;
  const all = (selector: string) => [...story.querySelectorAll<HTMLElement>(selector)];
  const media = matchMedia(FILM), narrow = matchMedia(PHONE);
  const root = document.documentElement;

  const stage = find(".story-stage");
  const hero = find(".hero"), say = find(".say"), words = find(".say p"), tour = find(".tour"), night = find(".night"), morning = find(".fs-morning");
  const task = find(".task"), stats = find(".stats"), glow = find(".fs-glow"), mini = find(".fs-mini"), miniLid = find(".fs-mini>div");
  const lap = find(".fs-lap"), lid = find("#live-demo"), base = find(".fs-base");
  const demoWords = all(".tour .ld-stage>:is(h2,p)");
  const shut = find(".fs-shut"), nightWords = all(".night h2>span:not(.fs-shut),.night p,.night .btn"), phone = find(".phone"), clock = find(".phone>b"), notes = all(".phone li"), dawn = find(".fs-dawn");
  const flyer = find(".fs-flyer");
  const jobs = all(".fs-morning li");
  const lines = all(".say span");
  const demoMark = find("#demo");
  const demoLink = document.querySelector<HTMLElement>('#links a[href="#demo"]');
  const restingClock = clock.textContent;

  /** The characters of the bright page fly over every scene, so copies of them live on the stage. */
  const flyers = lines.map((line) => {
    const copy = line.querySelector("img")!.cloneNode() as HTMLImageElement;
    copy.className = "fs-fly";
    copy.loading = "eager";
    stage.append(copy);
    return copy;
  });
  /** Where each one lands: the teammate who does that job. */
  const seats = ["lora", "sam", "elliot"].map((id) => find(`[data-chat="${id}"][role="tab"] img`));
  /** Every teammate's place stays empty until they arrive; the two nobody asked for follow the others in. */
  const LANDS: Record<string, number> = { lora: 2.23, sam: 2.26, elliot: 2.29, sophie: 2.28, remy: 2.3 };
  const places = Object.entries(LANDS).map(([id, lands]) => ({
    lands,
    flown: ["lora", "sam", "elliot"].includes(id),
    faces: all(`[data-chat="${id}"][role="tab"]>:is(img,.ld-new,.ld-ok),[data-chat="${id}"] .ld-head img`),
  }));

  const painted = new Map<HTMLElement, Set<string>>();
  const set = (e: HTMLElement, name: string, value: string) => {
    if (!painted.has(e)) painted.set(e, new Set());
    painted.get(e)!.add(name);
    e.style.setProperty(name, value);
  };
  const show = (e: HTMLElement, alpha: number) => {
    set(e, "opacity", alpha.toFixed(3));
    set(e, "pointer-events", alpha > 0.6 ? "auto" : "none");
  };

  /** room is the part of the stage a phone browser's address bar never covers. */
  let height = innerHeight, room = innerHeight, width = innerWidth, top = 0, bottom = 0, peek = 0;
  let card = { left: 0, top: 0, right: 0, bottom: 0 }, mid: Point = { x: 0, y: 0 }, tiny = 0.3;
  let from: Point[] = [], to: Point[] = [], home: (Point & { scale: number })[] = [];

  const measure = () => {
    height = stage.offsetHeight;
    width = stage.offsetWidth;
    room = height - (parseFloat(getComputedStyle(stage).paddingBottom) || 0);
    [lap, lid, hero, words].forEach((e) => { e.style.transform = "none"; });
    const at = stage.getBoundingClientRect();
    const box = (e: Element) => {
      const r = e.getBoundingClientRect();
      return { left: r.left - at.left, right: r.right - at.left, top: r.top - at.top, bottom: r.bottom - at.top, x: (r.left + r.right) / 2 - at.left, y: (r.top + r.bottom) / 2 - at.top };
    };
    const window = box(lap);
    top = window.top;
    bottom = window.bottom;
    peek = Math.max(room * 0.7, box(stats).bottom + 26);
    const from0 = box(task), said = box(words);
    card = { left: from0.left, top: from0.top, right: width - from0.right, bottom: height - from0.bottom };
    mid = { x: said.x, y: said.y };
    tiny = Math.min((from0.right - from0.left) * 0.82 / (said.right - said.left), (from0.bottom - from0.top) * 0.8 / (said.bottom - said.top));
    const rows = lines.map(box);
    const half = flyers[0]!.offsetWidth / 2;
    from = rows.map((r) => ({ x: r.left - half * 0.7, y: r.y }));
    to = rows.map((r) => ({ x: r.right + half * 0.9, y: r.y }));
    home = seats.map((seat) => ({ ...box(seat), scale: seat.offsetWidth / flyers[0]!.offsetWidth }));
  };

  const time = () => clamp(-story.getBoundingClientRect().top / (height * END)) * END;

  const draw = () => {
    const t = time();
    const at = (a: number, b: number) => clamp((t - a) / (b - a));

    // The task box opens into the bright page, and the request grows with it.
    const lift = -60 * smooth(at(0.05, 0.5));
    const grow = smooth(at(0.04, 0.55));
    const left = 1 - grow;
    show(hero, 1 - at(0.14, 0.46));
    set(hero, "transform", `translateY(${lift.toFixed(1)}px)`);
    const edge = { top: (card.top + lift) * left, right: card.right * left, bottom: (card.bottom - lift) * left, left: card.left * left };
    const round = grow < 1 ? 26 + 60 * Math.sin(Math.PI * grow) : 0;
    show(say, at(0.02, 0.09) * (1 - at(1.85, 2.15)));
    set(say, "clip-path", grow < 1 ? `inset(${edge.top.toFixed(1)}px ${edge.right.toFixed(1)}px ${edge.bottom.toFixed(1)}px ${edge.left.toFixed(1)}px round ${round.toFixed(1)}px)` : "none");
    set(glow, "inset", `${edge.top.toFixed(1)}px ${edge.right.toFixed(1)}px ${edge.bottom.toFixed(1)}px ${edge.left.toFixed(1)}px`);
    set(glow, "border-radius", `${round.toFixed(1)}px`);
    set(glow, "opacity", (at(0.02, 0.12) * (1 - at(0.5, 0.56))).toFixed(3));
    const size = mix(tiny, 1, grow);
    const shift = { x: ((card.left + width - card.right) / 2 - mid.x) * left, y: ((card.top + height - card.bottom) / 2 + lift - mid.y) * left };
    show(words, at(0.05, 0.14) * (1 - at(1.72, 1.92)));
    set(words, "transform", `translate(${shift.x.toFixed(1)}px,${shift.y.toFixed(1)}px) scale(${size.toFixed(4)})`);
    flyers.forEach((flyer, i) => {
      const pull = smooth(at(0.7 + 0.24 * i, 1 + 0.24 * i));
      set(lines[i]!, "--d", pull.toFixed(4));
      const lands = places[i]!.lands;
      const fly = smooth(at(1.74 + 0.05 * i, lands));
      const x = mix(mid.x + shift.x + (mix(from[i]!.x, to[i]!.x, pull) - mid.x) * size, home[i]!.x, fly);
      const y = mix(mid.y + shift.y + (from[i]!.y - mid.y) * size, home[i]!.y, fly) - Math.sin(Math.PI * fly) * height * 0.12;
      set(flyer, "transform", `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) rotate(${(Math.sin(Math.PI * fly) * 24).toFixed(1)}deg) scale(${(size * mix(1, home[i]!.scale, fly)).toFixed(3)})`);
      set(flyer, "opacity", (at(0.06, 0.16) * (1 - at(lands + 0.02, lands + 0.05))).toFixed(3));
    });
    places.forEach(({ lands, flown, faces }) => {
      const here = t < 1.2 ? 1 : at(lands, lands + 0.02);
      const grown = t < 1.2 || flown ? 1 : mix(0.5, 1, smooth(at(lands, lands + 0.05)));
      faces.forEach((face) => { set(face, "opacity", here.toFixed(3)); set(face, "transform", `scale(${grown.toFixed(3)})`); });
    });

    // The window waits under the hero until the bright page covers it, comes back from close by, then becomes a laptop.
    const early = t < 1.2, phoneSize = narrow.matches;
    const laptop = smooth(at(DEMO.to, 5.05));
    const closing = at(5.35, 5.72) ** 1.6;
    const gone = at(5.7, 5.88);
    const back = smooth(at(1.85, 2.22));
    const y = early ? peek - top + lift * 0.5 : (1 - back) * room * 0.2;
    const shrink = phoneSize ? { y: laptop * room * 0.08, scale: mix(1, 0.86, laptop) } : { y: laptop * (room * 0.86 - bottom), scale: mix(1, 0.72, laptop) };
    set(tour, "z-index", early ? "1" : "4");
    set(lap, "transform", `translateY(${(y + shrink.y + gone * 50).toFixed(1)}px) scale(${(shrink.scale * (early ? 1 : mix(1.14, 1, back))).toFixed(4)})`);
    set(lap, "opacity", (early ? 1 - at(0.3, 0.6) : at(1.85, 2.1) * (phoneSize ? 1 - at(DEMO.to, 4.86) : 1 - gone)).toFixed(3));
    set(lap, "pointer-events", t < 0.2 || (t > 2 && t < (phoneSize ? 4.7 : 5)) ? "auto" : "none");
    set(lap, "--lap", laptop.toFixed(3));
    const shut3d = closing ? `perspective(2600px) rotateX(${(-90 * closing).toFixed(2)}deg)` : "none";
    set(lid, "transform", phoneSize ? "none" : shut3d);
    set(base, "opacity", phoneSize ? "0" : laptop.toFixed(3));
    set(mini, "opacity", (at(4.75, 5) * (1 - gone)).toFixed(3));
    set(mini, "transform", `translateY(${(40 * (1 - smooth(at(4.75, 5.1))) + gone * 40).toFixed(1)}px)`);
    set(miniLid, "transform", shut3d.replace("2600px", "900px"));
    demoWords.forEach((e) => set(e, "opacity", (at(2.05, 2.3) * (1 - at(DEMO.to - 0.05, DEMO.to + 0.15))).toFixed(3)));

    show(night, at(DEMO.to, 5));
    set(dawn, "opacity", smooth(at(6.6, 7.4)).toFixed(3));
    set(shut, "opacity", (at(4.75, 5) * (1 - at(5.62, 5.8))).toFixed(3));
    const flight = smooth(at(5.66, 6.3));
    set(flyer, "transform", `translate(${mix(50, 69, flight).toFixed(2)}vw,${((0.78 - Math.sin(Math.PI * 0.62 * flight) * 0.58) * room).toFixed(1)}px) translate(-50%,-50%) rotate(${mix(-16, 12, flight).toFixed(1)}deg)`);
    set(flyer, "opacity", (at(5.66, 5.8) * (1 - at(6.2, 6.36))).toFixed(3));
    const awake = at(6.12, 6.4) * (1 - at(7.02, 7.22));
    nightWords.forEach((e) => show(e, awake));
    set(phone, "opacity", awake.toFixed(3));
    set(phone, "transform", `translateY(${(90 * (1 - smooth(at(6.1, 6.45))) - 60 * smooth(at(7.02, 7.3))).toFixed(1)}px)`);
    notes.forEach((note, i) => {
      const arrived = smooth(at(6.44 + 0.17 * i, 6.56 + 0.17 * i));
      set(note, "opacity", arrived.toFixed(3));
      set(note, "transform", `translateY(${(-18 * (1 - arrived)).toFixed(1)}px) scale(${mix(0.94, 1, arrived).toFixed(3)})`);
    });
    const minutes = Math.round(mix(22 * 60 + 10, 30 * 60 + 30, at(6.3, 7))) % 1440;
    clock.textContent = `${Math.floor(minutes / 60) % 12 || 12}:${String(minutes % 60).padStart(2, "0")}`;

    show(morning, at(7.2, 7.42));
    jobs.forEach((one, i) => {
      const hop = at(7.28 + 0.07 * i, 7.5 + 0.07 * i);
      set(one, "opacity", clamp(hop * 2).toFixed(3));
      set(one, "transform", `translateY(${(54 * (1 - smooth(hop)) - Math.sin(Math.PI * hop) * 16).toFixed(1)}px)`);
    });

    demoLink?.toggleAttribute("data-here", t > 2 && t < DEMO.to);
  };

  let waiting = false;
  const onScroll = () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => { waiting = false; if (media.matches) draw(); });
  };
  const layOut = () => {
    root.classList.toggle("pinned", media.matches);
    if (media.matches) {
      demoMark.style.top = "";
      measure();
      draw();
      return;
    }
    painted.forEach((names, e) => names.forEach((name) => e.style.removeProperty(name)));
    painted.clear();
    lap.style.transform = "";
    lid.style.transform = "";
    clock.textContent = restingClock;
    demoLink?.removeAttribute("data-here");
    demoMark.style.top = `${tour.offsetTop}px`;
  };

  // Every scene stays in the page for keyboards and screen readers: focus inside one scrolls to it.
  const scenes: [HTMLElement, number, number][] = [[hero, 0, 0.28], [lap, 2.2, DEMO.to], [night, 6.4, 7], [morning, 7.72, END]];
  stage.addEventListener("focusin", (e) => {
    if (!media.matches) return;
    const scene = scenes.find(([one]) => one.contains(e.target as Node));
    const t = time();
    if (scene && (t < scene[1] || t > scene[2])) scrollTo({ top: story.offsetTop + (scene[1] + 0.05) * height, behavior: "instant" });
  });

  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", layOut);
  addEventListener("load", layOut);
  void document.fonts?.ready.then(layOut);
  layOut();

  return {
    demoProgress: () => {
      const t = time();
      return media.matches && t >= DEMO.from - 0.3 && t <= DEMO.to + 0.2 ? clamp((t - DEMO.from) / (DEMO.to - DEMO.from)) : null;
    },
  };
}

/** The bright scene further down: scrolling opens one job after another, and a tab scrolls to its job. */
export function startWorkday(section: HTMLElement): void {
  const media = matchMedia(FILM);
  const tabs = [...section.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")!)!);
  const stage = section.querySelector<HTMLElement>(".work-stage")!, bar = tabs[0]!.parentElement!;
  const room = () => section.offsetHeight - stage.offsetHeight;
  /** On a phone the open job is drawn as large as the screen allows. */
  const fit = (panel: HTMLElement) => {
    const card = panel.querySelector<HTMLElement>(".moment-card")!;
    card.style.zoom = "";
    if (!media.matches) return;
    const over = stage.scrollHeight - stage.clientHeight;
    if (over > 0) card.style.zoom = Math.max(0.7, 1 - over / card.offsetHeight).toFixed(3);
  };
  const center = (tab: HTMLElement) => bar.scrollTo({ left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  const open = (at: number) => {
    if (tabs[at]!.getAttribute("aria-selected") === "true") return;
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === at));
      tab.tabIndex = i === at ? 0 : -1;
      panels[i]!.hidden = i !== at;
    });
    fit(panels[at]!);
    center(tabs[at]!);
  };
  addEventListener("scroll", () => {
    if (!media.matches) return;
    const done = -section.getBoundingClientRect().top / room();
    if (done > -0.1 && done < 1.1) open(Math.floor(Math.min(0.999, clamp(done)) * tabs.length));
  }, { passive: true });
  const refit = () => fit(panels.find((panel) => !panel.hidden)!);
  addEventListener("resize", refit);
  void document.fonts?.ready.then(refit);
  refit();
  tabs.forEach((tab, i) => tab.addEventListener("click", () => {
    if (media.matches) scrollTo({ top: section.offsetTop + (room() * (i + 0.5)) / tabs.length, behavior: "instant" });
    fit(panels[i]!);
    center(tab);
  }));
}
