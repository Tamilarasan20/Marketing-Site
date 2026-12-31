import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router";
import { ArrowRight, Check, Copy as CopyIcon } from "lucide-react";
import { FaqSection, ReadNext, TableSection } from "../components/site/sections";
import { Mascot, SIGNUP_URL, type MascotName } from "../components/site/ui";
import { CLAIM_STEPS, DATES, NEW_YEAR, NEW_YEAR_FAQ, NEW_YEAR_LINKS, OFFER, PLAN_TABLE, TEAM_WORK } from "../data/newYear";
import { AI_ACCOUNTS, OWN_AI_SAFETY } from "../data/ownAi";
import { pageTitle } from "../data/pageTitle";
import { cn } from "../components/ui/utils";
import "../../styles/new-year.css";

/** Lora, Sophie, Buzz, Sam, Remy, Elliot, Nora. */
const COLOURS = ["#7fe08f", "#a98bff", "#ffd95a", "#5cb4ff", "#ffa25c", "#ff93bd", "#ffffff"];

type Spark = { x: number; y: number; vx: number; vy: number; age: number; life: number; colour: string };

/** Fireworks in the colours of the teammates. They stop off screen. With reduced motion one still picture is drawn. */
function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const pen = canvas?.getContext("2d");
    if (!canvas || !pen) return;
    const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let sparks: Spark[] = [];
    let frame = 0, last = 0, wait = 0, count = 0;
    let width = 0, height = 0;

    const burst = (x: number, y: number) => {
      const colour = COLOURS[count++ % COLOURS.length]!;
      const reach = Math.min(width, 1100) * (0.11 + Math.random() * 0.06);
      for (let i = 0; i < 110; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = reach * (i % 3 ? 0.82 + Math.random() * 0.2 : 0.2 + Math.random() * 0.6);
        sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, life: 1.4 + Math.random() * 1.1, colour: i % 5 ? colour : "#fff6d8" });
      }
    };
    const draw = () => {
      pen.clearRect(0, 0, width, height);
      pen.globalCompositeOperation = "lighter";
      pen.lineCap = "round";
      pen.lineWidth = 2.4;
      for (const s of sparks) {
        const at = (t: number) => {
          const go = 1 - Math.exp(-3 * Math.max(0, t));
          return [s.x + s.vx * go, s.y + s.vy * go + 20 * t * t] as const;
        };
        const [x, y] = at(s.age), [fromX, fromY] = at(s.age - 0.22);
        pen.globalAlpha = Math.max(0, 1 - s.age / s.life);
        pen.strokeStyle = s.colour;
        pen.beginPath();
        pen.moveTo(fromX, fromY);
        pen.lineTo(x, y);
        pen.stroke();
      }
    };
    const still = () => {
      sparks = [];
      count = 0;
      for (const [x, y] of [[0.14, 0.3], [0.34, 0.16], [0.68, 0.18], [0.87, 0.32]] as const) burst(width * x, height * y);
      for (const s of sparks) s.age = 0.45;
      draw();
    };
    const size = () => {
      const ratio = Math.min(2, devicePixelRatio);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      still();
    };
    const tick = (now: number) => {
      const step = Math.min(0.05, (now - last) / 1000);
      last = now;
      wait -= step;
      if (wait <= 0) {
        const left = count % 2 === 0;
        burst(width * (left ? 0.06 + Math.random() * 0.36 : 0.58 + Math.random() * 0.36), height * (0.07 + Math.random() * 0.17));
        wait = 0.55 + Math.random() * 0.6;
      }
      for (const s of sparks) s.age += step;
      sparks = sparks.filter((s) => s.age < s.life);
      draw();
      frame = requestAnimationFrame(tick);
    };
    const sizes = new ResizeObserver(size);
    sizes.observe(canvas);
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry?.isIntersecting || calm) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    watcher.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      watcher.disconnect();
    };
  }, []);
  return <canvas ref={ref} className="ny-sky" aria-hidden="true" />;
}

function CopyButton({ text, label, className }: { text: string; label: string; className?: string }) {
  const [said, setSaid] = useState(label);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const say = (words: string) => {
    setSaid(words);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSaid(label), 1800);
  };
  const copy = () => {
    if (!navigator.clipboard) return say("Select and copy it");
    navigator.clipboard.writeText(text).then(() => say("Copied"), () => say("Select and copy it"));
  };
  return (
    <button type="button" className={cn("ny-copy", className)} onClick={copy} data-ml-goal="new_year_copy">
      {said === "Copied" ? <Check aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
      <span aria-live="polite">{said}</span>
    </button>
  );
}

function ClaimButton({ location, className }: { location: string; className?: string }) {
  return OFFER.open ? (
    <a href={SIGNUP_URL} className={cn("ny-btn", className)} data-ml-goal="signup_click" data-ml-goal-location={location}>Claim my free plan<ArrowRight aria-hidden="true" /></a>
  ) : (
    <Link to="/pricing" className={cn("ny-btn", className)} data-ml-goal="pricing_click" data-ml-goal-location={location}>See all plans<ArrowRight aria-hidden="true" /></Link>
  );
}

function Ticket() {
  return (
    <div className="ny-ticket">
      <Mascot name="lora" />
      <div className="ny-ticket-main">
        <small>Loraloop, New Year 2027</small>
        <b>{OFFER.open ? "One free plan" : "All places are taken"}</b>
        <span>{OFFER.open ? "For the first 100 people. Bring your own AI." : "Paid plans start at $39 a month."}</span>
      </div>
      {OFFER.open && (
        <div className="ny-ticket-code">
          <small>Your code</small>
          <code>{OFFER.code}</code>
          <CopyButton text={OFFER.code} label="Copy code" />
        </div>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="ny-hero" aria-labelledby="ny-title">
      <div className="ny-pitch">
        <p className="ny-kicker">{NEW_YEAR.kicker}</p>
        <h1 id="ny-title">{NEW_YEAR.h1Lead} <span>{NEW_YEAR.h1Rest}</span></h1>
        <p className="ny-lead">{NEW_YEAR.lead}</p>
        <div className="ny-cta">
          <ClaimButton location="new_year_hero" className="mint" />
          <a href="#ny-plan" className="ny-btn">See what is free</a>
        </div>
        <p className="ny-terms">{OFFER.open ? NEW_YEAR.terms : NEW_YEAR.closed}</p>
      </div>
      <div className="ny-night">
        <img className="ny-land" src="/home-2/town-dusk.webp" alt="" width={1920} height={1280} />
        <Fireworks />
        <Ticket />
        <ol className="ny-steps">{CLAIM_STEPS.map((step, i) => <li key={step}><i>{i + 1}</i>{step}</li>)}</ol>
      </div>
    </section>
  );
}

const CROWD: MascotName[] = ["lora", "buzz", "elliot", "sophie", "sam", "remy", "mia", "leo", "nora", "lora"];

function Places() {
  return (
    <section className="ny-plain" aria-labelledby="ny-places">
      <h2 id="ny-places">100 places. <em>That is all of them.</em></h2>
      <p className="ny-sub">When they are taken, the offer closes. Every place comes with the full free month.</p>
      <div className="ny-crowd" aria-hidden="true">{CROWD.map((who, i) => <span key={i} style={{ backgroundImage: `url(/mascots/${who}.webp)` }} />)}</div>
    </section>
  );
}

function YourAi() {
  const [ai, setAi] = useState(AI_ACCOUNTS[0]!);
  return (
    <section className="ny-plain ny-two bd-dots" aria-labelledby="ny-ai">
      <div>
        <h2 id="ny-ai">Your AI thinks. <em>The team does the marketing.</em></h2>
        <p className="ny-sub">Pick the AI you have. The work is the same, and chat uses 0 Loraloop credits.</p>
        <div className="ny-ais" role="group" aria-label="Choose your AI">
          {AI_ACCOUNTS.map((a) => (
            <button key={a.name} type="button" aria-pressed={a === ai} onClick={() => setAi(a)}>
              <img src={`/home-2/logos/${a.logo}`} alt="" width={22} height={22} />{a.name}
            </button>
          ))}
        </div>
        <ul className="ny-safe">{OWN_AI_SAFETY.slice(0, 2).map((x) => <li key={x.title}><b>{x.title}</b> {x.text}</li>)}</ul>
        <Link to="/bring-your-own-ai" className="ny-more">How using your own AI works<ArrowRight aria-hidden="true" /></Link>
      </div>
      <div className="ny-card">
        <p className="ny-msg">Plan my first week of January</p>
        <div className="ny-card-top"><h3>First week of January</h3><span className="ny-mono">Example data</span></div>
        <ul>
          {TEAM_WORK.map((row) => (
            <li key={row.who} className="ny-row">
              <img src={`/mascots/${row.who}.webp`} alt="" width={360} height={360} loading="lazy" />
              <span><small>{row.name}</small><b>{row.job}</b><small>{row.note}</small></span>
              <span className={cn("ny-tag", row.tag !== "Done" && "wait")}>{row.tag}</span>
            </li>
          ))}
        </ul>
        <p className="ny-bill" aria-live="polite">
          <span><img src={`/home-2/logos/${ai.logo}`} alt="" width={22} height={22} />Runs on your {ai.name} {ai.plan ? "plan" : "key"}</span>
          <b>0 Loraloop credits</b>
        </p>
      </div>
    </section>
  );
}

function Dates() {
  const [open, setOpen] = useState(0);
  const bar = useRef<HTMLDivElement>(null);
  const choose = (at: number) => {
    setOpen(at);
    const tabs = bar.current, tab = tabs?.children[at] as HTMLElement | undefined;
    if (tabs && tab) tabs.scrollTo({ left: tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  };
  const onKey = (event: KeyboardEvent) => {
    const to = { ArrowRight: open + 1, ArrowLeft: open - 1, Home: 0, End: DATES.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const at = (to + DATES.length) % DATES.length;
    choose(at);
    (bar.current?.children[at] as HTMLElement).focus({ preventScroll: true });
  };
  return (
    <section className="ny-day" id="dates" aria-labelledby="ny-dates">
      <img className="ny-land" src="/home-2/town-day.webp" alt="" width={1920} height={1280} loading="lazy" />
      <h2 id="ny-dates">What to market in January and February.</h2>
      <p className="ny-day-sub">Five dates worth planning for. Copy a prompt and use it today, in any AI.</p>
      <div ref={bar} className="ny-tabs" role="tablist" aria-label="Choose a date" onKeyDown={onKey}>
        {DATES.map((d, i) => (
          <button key={d.id} type="button" role="tab" id={`tab-${d.id}`} aria-controls={`panel-${d.id}`} aria-selected={i === open} tabIndex={i === open ? 0 : -1} onClick={() => choose(i)}>{d.tab}</button>
        ))}
      </div>
      {DATES.map((d, i) => (
        <div key={d.id} className="ny-date" id={`panel-${d.id}`} role="tabpanel" aria-labelledby={`tab-${d.id}`} hidden={i !== open}>
          <Mascot name={d.who} />
          <div className="ny-date-say">
            <small>{d.day}</small>
            <h3>{d.title}</h3>
            <p>{d.body}</p>
            <blockquote>{d.ask}</blockquote>
            <CopyButton text={d.ask} label="Copy this prompt" />
          </div>
          <div className="ny-date-plan">
            <div className="ny-card-top"><b>What comes back</b><span className="ny-mono">Example data</span></div>
            <ul>{d.plan.map((p) => <li key={p.when}><small>{p.when}</small><b>{p.what}</b><span className="ny-tag plain">{p.kind}</span></li>)}</ul>
          </div>
        </div>
      ))}
    </section>
  );
}

const CREW: MascotName[] = ["buzz", "sophie", "elliot", "sam", "remy", "nora"];

function Morning() {
  return (
    <section className="ny-morning" aria-labelledby="ny-start">
      <img className="ny-land" src="/home-2/town-dawn.webp" alt="" width={1920} height={1280} loading="lazy" />
      <h2 id="ny-start">Good morning, <span>2027.</span></h2>
      <p>{OFFER.open ? "Your team is ready. Take one of the 100 places." : NEW_YEAR.closed}</p>
      <ClaimButton location="new_year_closing" className="white" />
      {OFFER.open && <small>Code {OFFER.code}. Free for 1 month.</small>}
      <div className="ny-crew" aria-hidden="true">{CREW.map((who) => <Mascot key={who} name={who} />)}</div>
    </section>
  );
}

/** /new-year. All words and the offer's code are in data/newYear.ts. */
export default function NewYear() {
  useEffect(() => {
    document.title = pageTitle(NEW_YEAR.title);
  }, []);
  return (
    <div className="lx lx-green ny">
      <Hero />
      <Places />
      <YourAi />
      <Dates />
      <TableSection id="ny-plan" {...PLAN_TABLE} />
      <FaqSection items={NEW_YEAR_FAQ} />
      <nav aria-label="Read next" className="ny-next"><ReadNext links={NEW_YEAR_LINKS} /></nav>
      <Morning />
    </div>
  );
}
