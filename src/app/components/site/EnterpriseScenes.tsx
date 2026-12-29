import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { SCENES, type SceneId } from "../../data/enterprise";
import { cn } from "../ui/utils";

import "../../../styles/enterprise-scenes.css";

/**
 * The moving product pictures on /enterprise, drawn in HTML so they follow the light and dark look and
 * load no video. A scene counts up in steps while it is on screen; each part shows from its own step on.
 * Every part keeps its place, so nothing on the page moves. Example data.
 */
function useSteps(last: number, every: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(last);
      return;
    }
    let at = 0;
    let timer = 0;
    const next = () => {
      at = at < last ? at + 1 : 0;
      setStep(at);
      timer = window.setTimeout(next, at === last ? 4500 : at === 0 ? 700 : every);
    };
    const seen = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer);
      if (entry?.isIntersecting) timer = window.setTimeout(next, 250);
    }, { threshold: 0.3 });
    seen.observe(el);
    return () => {
      seen.disconnect();
      window.clearTimeout(timer);
    };
  }, [last, every]);
  return { ref, step };
}

type Show = (from: number) => { "data-k": string; "data-on"?: string };

function Scene({ last, every = 480, className, children }: { last: number; every?: number; className?: string; children: (show: Show, step: number) => ReactNode }) {
  const { ref, step } = useSteps(last, every);
  const show: Show = (from) => ({ "data-k": "", "data-on": step >= from ? "" : undefined });
  return <div ref={ref} className={cn("sc", className)} aria-hidden="true">{children(show, step)}</div>;
}

const Logo = ({ name, size = 18 }: { name: string; size?: number }) => <img src={`/home-2/logos/${name}`} alt="" width={size} height={size} loading="lazy" />;

const Window = ({ title, side, children }: { title: string; side?: string; children: ReactNode }) => (
  <div className="sc-win">
    <div className="sc-bar"><i /><i /><i /><span>{title}</span><small>{side}</small></div>
    {children}
  </div>
);

/** Shows `before` until `on`, then `after`, in the same place. */
const Swap = ({ on, before, after, className }: { on: boolean; before: ReactNode; after: ReactNode; className?: string }) => (
  <span className={cn("sc-swap", className)} data-on={on ? "" : undefined}><span>{before}</span><span>{after}</span></span>
);

const Ok = ({ children }: { children: ReactNode }) => <span className="sc-ok"><Check />{children}</span>;

function Brief() {
  return (
    <Scene last={11}>
      {(show, step) => (
        <Window title="Morning brief" side="Thu 8:00 AM">
          <div className="sc-brief">
            <ul className="sc-list">
              {[
                ["N", "Northtrail", "Revenue up 12%. Two things need you."],
                ["C", "Coldfoot", "One high bid lowered overnight."],
                ["P", "Peak & Pine", "Ad spend is at 99% of the limit."],
                ["A", "All brands", "3 brands, 4 things waiting."],
              ].map(([letter, name, line], i) => (
                <li key={name} {...show(i + 1)} className={cn(i === 0 && "at")}><i>{letter}</i><span><b>{name}</b><small>{line}</small></span></li>
              ))}
            </ul>
            <div className="sc-mail">
              <p className="sc-from" {...show(4)}><img src="/agents/lora.webp" alt="" width={34} height={34} loading="lazy" /><span><b>Lora</b><small>Brief for Northtrail</small></span></p>
              <p className="sc-title" {...show(5)}>Good morning. Here is yesterday.</p>
              <ul className="sc-kpi">
                {[["Revenue", "$9,640", "12%"], ["Return on ads", "3.1x", "0.3"], ["New subscribers", "186", "9%"]].map(([name, value, up], i) => (
                  <li key={name} {...show(6 + i * 0.5)} style={{ transitionDelay: `${i * 90}ms` }}><small>{name}</small><b>{value}</b><em>▲ {up}</em></li>
                ))}
              </ul>
              <p className="sc-cap" {...show(8)}>Needs your OK</p>
              <ul className="sc-asks">
                {["Use the new ad video for winter boots", "Raise the search budget by $200 a day"].map((ask, i) => (
                  <li key={ask} {...show(8 + i)}><span>{ask}</span><Swap on={step >= 10 + i} before={<em className="sc-btn">Approve</em>} after={<Ok>Approved</Ok>} /></li>
                ))}
              </ul>
            </div>
          </div>
        </Window>
      )}
    </Scene>
  );
}

function Ads() {
  const rows: { logo: string; name: string; on: string; from: string; to?: string; done: string; tone?: string }[] = [
    { logo: "meta-ads.svg", name: "Old price carousel", on: "Meta", from: "$120", to: "$0", done: "Paused", tone: "down" },
    { logo: "google-ads.svg", name: "Brand search", on: "Google", from: "$60", to: "$45", done: "Lowered" },
    { logo: "tiktok-ads.svg", name: "Trail stories", on: "TikTok", from: "$50", done: "Kept" },
    { logo: "meta-ads.svg", name: "Winter jacket video", on: "Meta", from: "$80", to: "$120", done: "Needs your OK", tone: "wait" },
  ];
  return (
    <Scene last={8} every={750}>
      {(show, step) => (
        <Window title="Ads" side="Today 6:00 AM">
          <ul className="sc-ads">
            <li><span>Ad</span><span>Budget a day</span><span>Result</span></li>
            {rows.map((r, i) => {
              const checked = step >= i + 2;
              return (
                <li key={r.name} {...show(1)} style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="sc-ad"><i><Logo name={r.logo} size={20} /></i><span><b>{r.name}</b><small>{r.on}</small></span></span>
                  <span className="sc-money" data-cut={checked && r.to ? "" : undefined}><s>{r.from}</s>{r.to && <span data-k="" data-on={checked ? "" : undefined}><ArrowRight /><b data-tone={r.tone}>{r.to}</b></span>}</span>
                  <Swap
                    on={checked}
                    before={<em className="sc-check"><LoaderCircle />Checking</em>}
                    after={r.tone === "wait" ? <Swap on={step >= 8} before={<em data-tone="wait">{r.done}</em>} after={<Ok>Approved</Ok>} /> : <em data-tone={r.tone}>{r.done}</em>}
                  />
                </li>
              );
            })}
          </ul>
          <p className="sc-pill" {...show(6)}>Less waste today<b>$135</b></p>
        </Window>
      )}
    </Scene>
  );
}

const SOURCES = ["google-analytics.svg", "meta-ads.svg", "shopify.svg", "klaviyo.svg", "instagram.svg"];
const MIX: [string, number][] = [["Meta Ads", 45], ["Google Ads", 30], ["TikTok Ads", 15], ["LinkedIn Ads", 10]];

function Plan() {
  return (
    <Scene last={12} every={420} className="sc-plan">
      {(show, step) => (
        <>
          <ul className="sc-sources">
            {SOURCES.map((s, i) => <li key={s}><Logo name={s} size={26} /><i {...show(i + 1)}><Check /></i></li>)}
          </ul>
          <svg viewBox="0 0 60 100" preserveAspectRatio="none">
            {SOURCES.map((s, i) => <path key={s} d={`M0 ${10 + i * 20}C32 ${10 + i * 20} 28 50 60 50`} data-on={step >= i + 1 ? "" : undefined} />)}
          </svg>
          <div className="sc-win">
            <p className="sc-from"><img src="/agents/lora.webp" alt="" width={34} height={34} loading="lazy" /><b>Lora</b><Swap on={step >= 12} before={<em className="sc-check"><LoaderCircle />Reading</em>} after={<Ok>Plan ready</Ok>} /></p>
            <p className="sc-title" {...show(6)}>January to March plan</p>
            <div {...show(7)}>
              <p className="sc-cap">Goal</p>
              <p className="sc-field">$900K revenue, 3.0x return on ads</p>
            </div>
            <div {...show(8)}>
              <p className="sc-cap">Ad budget, $45K a month</p>
              <p className="sc-mix">{MIX.map(([name, share]) => <i key={name} style={{ width: step >= 8 ? `${share}%` : 0 }} />)}</p>
              <ul className="sc-key">{MIX.map(([name, share]) => <li key={name}><i />{name} <b>{share}%</b></li>)}</ul>
            </div>
            <p className="sc-cap" {...show(9)}>First things to do</p>
            <ol className="sc-first">
              {[["Move money to the jacket video", "meta-ads.svg"], ["Fix three pages close to page one", "search-console.svg"], ["Win back people who stopped buying", "klaviyo.svg"]].map(([job, logo], i) => (
                <li key={job} {...show(9 + i)}><i>{i + 1}</i><span>{job}</span><Logo name={logo ?? ""} /></li>
              ))}
            </ol>
          </div>
        </>
      )}
    </Scene>
  );
}

/** Small drawings that stand in for the brand's own pictures. */
const ART: Record<string, ReactNode> = {
  ridge: <><path fill="#cdd6e0" d="M0 0h120v78H0z" /><circle cx="88" cy="22" r="10" fill="#f7f1e6" /><path fill="#9db0c4" d="M0 56l28-26 20 18 24-30 48 44v16H0z" /><path fill="#fff" d="M72 18l11 10-7 2-5-3-6 1z" /><path fill="#5d7189" d="M0 78V64l34-20 26 22 22-14 38 22v4z" /></>,
  boot: <><path fill="#e8dac8" d="M0 0h120v78H0z" /><path fill="#8c5a3b" d="M46 14h22v24c0 5 22 6 24 16l1 6H46z" /><path fill="#3a2a21" d="M44 60h50v6H44z" /><path stroke="#e8dac8" strokeWidth="2" d="M60 24h8M60 31h8M61 38h9" /></>,
  camp: <><path fill="#2c3848" d="M0 0h120v78H0z" /><g fill="#dfe6ee"><circle cx="18" cy="14" r="1.200" /><circle cx="44" cy="22" r="1" /><circle cx="78" cy="10" r="1.200" /><circle cx="102" cy="24" r="1" /></g><path fill="#dba267" d="M60 24l32 38H28z" /><path fill="#4a3021" d="M60 36l11 26H49z" /><path fill="#1f2834" d="M0 62h120v16H0z" /></>,
  pack: <><path fill="#dfd3c8" d="M0 0h120v78H0z" /><path fill="none" stroke="#6f3626" strokeWidth="3" d="M52 18c0-8 16-8 16 0" /><rect x="40" y="16" width="40" height="50" rx="12" fill="#a9553c" /><rect x="46" y="40" width="28" height="18" rx="5" fill="#8a412c" /><path stroke="#f0d9c4" strokeWidth="2" d="M54 45h12" /></>,
  mug: <><path fill="#e6e2da" d="M0 0h120v78H0z" /><path fill="none" stroke="#3d5267" strokeWidth="5" d="M75 38c14-3 14 18 0 16" /><path fill="#3d5267" d="M42 32h34v26a6 6 0 0 1-6 6H48a6 6 0 0 1-6-6z" /><path fill="#fff" d="M41 30h36v4H41z" /><path fill="none" stroke="#b9b2a5" strokeWidth="2" strokeLinecap="round" d="M53 24c-3-4 3-6 0-11M65 24c-3-4 3-6 0-11" /></>,
};

const WEEK: [string, string, string, keyof typeof ART, string, string, string][] = [
  ["Mon", "4", "9:00 AM", "ridge", "instagram.svg", "First snow on the ridge", "tiktok.svg"],
  ["Tue", "5", "6:30 PM", "boot", "tiktok.svg", "How a boot is made, in 40 seconds", "instagram.svg"],
  ["Wed", "6", "8:00 AM", "camp", "linkedin.svg", "Why we repair before we replace", "youtube.svg"],
  ["Thu", "7", "12:00 PM", "pack", "youtube.svg", "Packing light for two nights", "linkedin.svg"],
  ["Fri", "8", "9:00 AM", "mug", "instagram.svg", "Slow mornings at camp", "tiktok.svg"],
];

function Social() {
  return (
    <Scene last={9}>
      {(show, step) => (
        <Window title="Content calendar">
          <div className="sc-week">
            <p className="sc-title">Week of January 4<span {...show(6)}>10 posts, 4 channels</span></p>
            <ul>
              {WEEK.map(([day, date, time, art, logo, words, later], i) => (
                <li key={day}>
                  <p className="sc-day"><b>{day}</b> {date}</p>
                  <div className="sc-post" {...show(i + 1)}>
                    <p><Logo name={logo} size={15} />{time}</p>
                    <svg viewBox="0 0 120 78" preserveAspectRatio="xMidYMid slice">{ART[art]}</svg>
                    <p>{words}</p>
                    {i === 1
                      ? <Swap on={step >= 9} before={<em data-tone="wait">Needs your OK</em>} after={<Ok>Scheduled</Ok>} />
                      : <Swap on={step >= 7} before={<em>Draft</em>} after={<Ok>Scheduled</Ok>} />}
                  </div>
                  <div className="sc-later"><Logo name={later} size={15} /><i /><i /></div>
                </li>
              ))}
            </ul>
          </div>
        </Window>
      )}
    </Scene>
  );
}

function Search() {
  const words = ["0", "0", "640", "1,480"];
  return (
    <Scene last={9} every={620}>
      {(show, step) => (
        <Window title="New page" side="Northtrail">
          <div className="sc-page">
            <p className="sc-title" {...show(1)}>How to choose boots for wide feet</p>
            <div {...show(1)}>
              <p className="sc-cap">What people search</p>
              <div className="sc-pair"><p className="sc-field"><Logo name="google.svg" />winter boots for wide feet</p><p className="sc-field">2,400 a month</p></div>
            </div>
            <div {...show(2)}>
              <p className="sc-cap">Draft</p>
              <div className="sc-field sc-draft">
                <p><span><b>{words[Math.min(step, 3)]}</b> words</span><span {...show(4)}><Ok>Fits your brand rules</Ok></span></p>
                <p><i style={{ width: step >= 3 ? "100%" : step >= 2 ? "43%" : 0 }} /></p>
              </div>
            </div>
            <div {...show(5)}>
              <p className="sc-cap">Short answers for AI apps</p>
              <ul className="sc-chips">{["What is a 2E width?", "Do wide boots run large?", "Can boots be stretched?"].map((q, i) => <li key={q} {...show(5)} style={{ transitionDelay: `${i * 160}ms` }}>{q}</li>)}</ul>
            </div>
            <div {...show(6)}>
              <p className="sc-cap">Publish to</p>
              <div className="sc-pair"><p className="sc-field"><Logo name="wordpress.svg" />WordPress, Guides</p><p className="sc-field"><Swap on={step >= 7} before={<em className="sc-check"><LoaderCircle />Sending</em>} after={<Ok>Live</Ok>} /></p></div>
            </div>
            <ul className="sc-kpi sc-two">
              <li {...show(8)}><small>Search clicks</small><b>▲ 38%</b><svg viewBox="0 0 90 28"><path d="M2 24l14-2 14 1 14-6 14 1 14-8 16-7" pathLength={1} /></svg></li>
              <li {...show(9)}><small>AI apps name you in</small><b>4 of 5</b><em>was 2</em></li>
            </ul>
          </div>
        </Window>
      )}
    </Scene>
  );
}

function Rivals() {
  return (
    <Scene last={7} every={650}>
      {(show, step) => (
        <Window title="Competitor watch" side="This week">
          <ul className="sc-rivals">
            {([
              ["Ridgeline", "New parka, $189", "Today", [3, 4, 4, 6, 8, 13], "14 new ads"],
              ["Fernway", "20% off two pairs", "2 days ago", [6, 5, 6, 7, 6, 9], "6 new ads"],
              ["Oakmoor", "New page on wide boots", "5 days ago", [2, 3, 2, 3, 3, 5], "3 new ads"],
            ] as [string, string, string, number[], string][]).map(([name, news, when, bars, ads], i) => (
              <li key={name} {...show(i + 1)}>
                <i>{name[0]}</i>
                <span><b>{name}</b><small>{when}</small></span>
                <span className="sc-news">{news}</span>
                <span className="sc-bars"><span>{bars.map((h, n) => <i key={n} style={{ height: step >= i + 2 ? h * 2.200 : 2, transitionDelay: `${n * 50}ms` }} />)}</span><small>{ads}</small></span>
              </li>
            ))}
          </ul>
          <div className="sc-idea" {...show(5)}>
            <img src="/agents/lora.webp" alt="" width={34} height={34} loading="lazy" />
            <p><b>Lora’s answer</b>Do not match the 20% offer. Lead with your free repairs.</p>
            <Swap on={step >= 7} before={<em className="sc-check"><LoaderCircle />Writing</em>} after={<Ok>Draft ready</Ok>} />
          </div>
        </Window>
      )}
    </Scene>
  );
}

const PICTURES: Record<SceneId, () => ReactNode> = { brief: Brief, ads: Ads, plan: Plan, social: Social, search: Search, rivals: Rivals };

/** Six cards: a wide one, two side by side, and again. The words are in data/enterprise.ts. */
export function EnterpriseScenes() {
  return (
    <ul className="sc-grid">
      {SCENES.map((s) => {
        const Picture = PICTURES[s.id];
        return (
          <li key={s.id} className={cn("sc-card", (s.id === "brief" || s.id === "social") && "sc-wide")}>
            <div className="sc-text"><h3>{s.title}</h3><p>{s.text}</p></div>
            <Picture />
          </li>
        );
      })}
    </ul>
  );
}
