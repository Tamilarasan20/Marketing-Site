import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, random, spring, staticFile } from "remotion";
import { clamp, FPS, mono, prog, sans, useT } from "./kit";
import { G, Logo, Spinner, Tick, typed } from "./lora-kit";
import music from "./home-music.m4a";

/*
 * The product demo on the home page and /demo: an owner hands over a to-do list, says yes six times,
 * and the path between the six teammates turns out to be a loop.
 * Everything is timed in beats of the music. All data is an example for a sample coffee brand.
 * Chapter times are repeated in src/app/data/homeVideo.ts, which search engines read: change both together.
 */
const B = 0.5208;
const FIRST = 10, JOB = 16, REVEAL = FIRST + 6 * JOB, ASK = REVEAL + 10, END = ASK + 10, TOTAL = END + 10;
/** Beats inside a job: the yes is pressed, the colour opens, the colour closes. */
const YES = 9.6, OPEN = 11.1, CLOSE = 14.2;
export const HOME_DEMO_SECONDS = Math.round(TOTAL * B * FPS) / FPS;

type Mate = "lora" | "sophie" | "buzz" | "sam" | "remy" | "elliot";
const TONE: Record<Mate, { glow: string; soft: string; me: string; deep: string; name: string }> = {
  lora: { glow: "#b4ebc3", soft: "#dff0e3", me: "#d0f2da", deep: "#0d8138", name: "Lora" },
  sophie: { glow: "#c9b0ff", soft: "#e8ddfb", me: "#e2d4ff", deep: "#7040d8", name: "Sophie" },
  buzz: { glow: "#ffdf6b", soft: "#fbefbf", me: "#ffeb9c", deep: "#8a6800", name: "Buzz" },
  sam: { glow: "#98cbff", soft: "#d5e8fb", me: "#c8e3ff", deep: "#1f6fc4", name: "Sam" },
  remy: { glow: "#ffc07c", soft: "#fde4c8", me: "#ffdcb4", deep: "#b4600f", name: "Remy" },
  elliot: { glow: "#ffaad6", soft: "#fbdcec", me: "#ffd3e9", deep: "#c23d8a", name: "Elliot" },
};

/** `b` is the time in beats, counted from the start of the scene. */
type Beat = { b: number };
const inOut = (b: number, from: number, to: number) => interpolate(b, [from, to], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const hop = (b: number, at: number, damping = 11, stiffness = 170) => spring({ frame: Math.round((b - at) * B * FPS), fps: FPS, config: { damping, stiffness } });
const mix = (p: number, a: number, z: number) => a + (z - a) * p;
const write = (b: number, at: number, text: string, cps: number) => typed(b * B, at * B, text, cps);
const rise = (b: number, at: number, dist = 40): React.CSSProperties => ({ opacity: prog(b, at, 0.5), transform: `translateY(${(1 - prog(b, at, 0.85)) * dist}px)` });

const Mascot: React.FC<{ who: Mate; size: number; b: number; phase?: number }> = ({ who, size, b, phase = 0 }) => (
  <Img src={staticFile(`mascots/${who}.webp`)} style={{ display: "block", width: size, height: size, objectFit: "contain", filter: `drop-shadow(0 ${size * 0.06}px ${size * 0.06}px rgba(40,30,70,.2))`, rotate: `${Math.sin(b * 1.35 + phase) * 4}deg`, translate: `0 ${Math.sin(b * 1.67 + phase) * size * 0.03}px` }} />
);

let pen: CanvasRenderingContext2D | null = null;
const widthOf = (text: string, size: number, tracking: number) => {
  pen ??= document.createElement("canvas").getContext("2d")!;
  pen.font = `600 ${size}px ${sans}`;
  return pen.measureText(text).width + text.length * size * tracking;
};

type Token = string | { at: number; width: number; node: React.ReactNode };
/** Words arrive one by one and the line re-centres; pictures push their way in. */
const Words: React.FC<Beat & { at: number; out?: number; lines: Token[][]; size?: number; left?: boolean }> = ({ b, at, out = 1e3, lines, size = 116, left }) => {
  let n = 0;
  const gone = prog(b, out, 0.5);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: left ? "flex-start" : "center", fontSize: size, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.055em", opacity: 1 - gone, transform: `scale(${1 - gone * 0.12})` }}>
      {lines.map((line, l) => (
        <div key={l} style={{ display: "flex", alignItems: "center", height: size * 1.12, whiteSpace: "nowrap" }}>
          {line.map((token, i) => {
            if (typeof token !== "string") {
              const p = hop(b, token.at);
              return <span key={i} style={{ display: "grid", placeItems: "center", width: Math.min(1, p) * token.width, transform: `scale(${p})`, letterSpacing: 0 }}>{token.node}</span>;
            }
            const p = prog(b, at + n++ * 0.24, 0.6), full = widthOf(token, size, -0.055) + size * (i < line.length - 1 ? 0.24 : 0);
            return <span key={i} style={{ width: full * p, opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>{token}</span>;
          })}
        </div>
      ))}
    </div>
  );
};

const Example: React.FC<{ style?: React.CSSProperties }> = ({ style }) => <span style={{ fontFamily: mono, fontSize: 22, letterSpacing: 0, fontWeight: 400, color: G.ink3, ...style }}>Example</span>;
const Tile: React.FC<{ logo: string; ext?: string; size: number }> = ({ logo, ext, size }) => (
  <span style={{ display: "grid", placeItems: "center", width: size, height: size, borderRadius: size * 0.27, background: "#fff", boxShadow: "0 12px 26px -12px rgba(30,25,60,.4)" }}><Logo name={logo} ext={ext} size={size * 0.62} /></span>
);
const Tag: React.FC<{ good?: boolean; b: number; at: number; children: string; size?: number }> = ({ good, b, at, children, size = 27 }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: `${size * 0.3}px ${size * 0.7}px`, borderRadius: 99, fontSize: size, lineHeight: 1.15, fontWeight: 600, whiteSpace: "nowrap", background: good ? G.ok : "#fdeae6", color: good ? G.acc : G.red, transform: `scale(${hop(b, at)})` }}>{good && <Tick size={size * 0.85} />}{children}</span>
);
const card: React.CSSProperties = { boxSizing: "border-box", borderRadius: 34, background: "#fff", boxShadow: "0 0 0 1.5px rgba(30,25,60,.05), 0 44px 76px -40px rgba(40,30,90,.45)" };
const three: React.CSSProperties = { position: "absolute", left: 150, top: 178, width: 980, display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 22 };

const PAPER = ["#2f7cf6", "#ff4d8d", "#ffc433", "#16a34a", "#8b5cf6", "#ff7a45", "#22d3ee", "#e11d48"];
const Confetti: React.FC<Beat & { seed: string }> = ({ b, seed }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    {Array.from({ length: 200 }, (_, i) => {
      const r = (k: string) => random(`${seed}${k}${i}`), near = r("n") > 0.88 ? 2.2 : 1, w = (11 + r("w") * 15) * near, round = r("h") > 0.75, t = b * B;
      const y = -60 - r("y") * 800 + t * (430 + r("v") * 300) * (near > 1 ? 1.25 : 1);
      return <i key={i} style={{ position: "absolute", left: r("x") * 1320 - 20 + Math.sin(t * 2 + i) * 26, top: y, width: w, height: round ? w : w * 0.55, borderRadius: round ? 99 : 3, background: PAPER[i % PAPER.length], filter: near > 1 ? "blur(1.6px)" : undefined, transform: `rotate(${r("a") * 360 + t * 200 * (r("d") - 0.5)}deg) scaleX(${Math.cos(t * 5 + i)})` }} />;
    })}
  </AbsoluteFill>
);

/* The work of each teammate. */

const ANSWERS: [string, string, string, number][] = [["claude", "svg", "Claude", 4], ["chatgpt", "webp", "ChatGPT", 0], ["gemini", "svg", "Gemini", 2], ["grok", "svg", "Grok", 1]];
const Answers: React.FC<Beat> = ({ b }) => {
  const page = 6.3, back = prog(b, page, 0.8);
  return (
    <>
      <div style={{ position: "absolute", left: 150, top: 184, width: 980, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, opacity: 1 - back * 0.55, transform: `scale(${1 - back * 0.08})`, filter: back ? `blur(${back * 3}px)` : undefined }}>
        {ANSWERS.map(([logo, ext, name, n], i) => (
          <div key={name} style={{ ...card, height: 370, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 36, ...rise(b, 2.7 + 0.2 * i, 140) }}>
            <Logo name={logo} ext={ext} size={84} />
            <b style={{ margin: "18px 0 22px", fontSize: 36, fontWeight: 600 }}>{name}</b>
            <span style={{ display: "flex", gap: 9, height: 28 }}>{[0, 1, 2, 3, 4].map((k) => <i key={k} style={{ width: 28, height: 28, borderRadius: 99, background: k < n ? "#8b5cf6" : "#e9e4f3", transform: `scale(${k < n ? hop(b, 3.9 + 0.2 * i + 0.14 * k) : 1})` }} />)}</span>
            <span style={{ marginTop: 26, height: 60 }}>{b < 4.6 + 0.2 * i ? <Spinner t={b * B} size={36} /> : <Tag b={b} at={4.6 + 0.2 * i} good={n > 2} size={26}>{n ? `${n} of 5` : "Never"}</Tag>}</span>
          </div>
        ))}
      </div>
      <div style={{ ...card, position: "absolute", left: 270, top: 206, width: 740, height: 326, padding: "36px 44px", ...rise(b, page, 260) }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 50, fontSize: 30, color: G.ink2 }}><span>The page AI is missing</span>{b > YES + 0.15 ? <Tag good b={b} at={YES + 0.15} size={30}>Published</Tag> : <Example />}</div>
        <b style={{ display: "block", margin: "20px 0 14px", fontSize: 44, lineHeight: 1.1, fontWeight: 600, letterSpacing: "-0.045em" }}>How do I clean a cold brew kit?</b>
        <p style={{ margin: 0, fontSize: 33, lineHeight: 1.36, color: G.ink2 }}>{write(b, page + 0.5, "Rinse the filter, soak it in warm water for ten minutes, then let it air dry.", 62)}</p>
      </div>
    </>
  );
};

const Google: React.FC<Beat> = ({ b }) => {
  const fall = inOut(b, 3.7, 5), at = mix(fall, 4, 9), step = 98;
  return (
    <>
      <div style={{ position: "absolute", left: 150, top: 184, width: 980, height: 128, ...rise(b, 2.7, 60) }}>
        {Array.from({ length: 10 }, (_, i) => <span key={i} style={{ position: "absolute", left: i * step, top: 0, width: 88, height: 116, display: "grid", placeItems: "center", borderRadius: 26, background: "#fff", fontSize: 40, fontWeight: 500, color: G.ink3 }}>{i + 1}</span>)}
        <span style={{ position: "absolute", left: (at - 1) * step - 5, top: -6 - Math.sin(fall * Math.PI) * 34, width: 98, height: 128, display: "grid", placeItems: "center", borderRadius: 30, background: fall > 0.6 ? G.red : TONE.sophie.deep, color: "#fff", fontSize: 50, fontWeight: 600, boxShadow: "0 24px 36px -18px rgba(60,20,140,.6)", transform: `rotate(${Math.sin(fall * Math.PI) * 14}deg)` }}>{Math.round(at)}</span>
      </div>
      <div style={{ ...card, position: "absolute", left: 150, top: 334, width: 980, height: 226, padding: "26px 40px", ...rise(b, 5.2, 160) }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 44, fontSize: 28, color: G.ink2 }}><span>First line of your page</span>{b > YES + 0.15 ? <Tag good b={b} at={YES + 0.15} size={28}>Published</Tag> : <Example />}</div>
        <p style={{ position: "relative", display: "inline-block", margin: "12px 0 10px", fontSize: 34, color: G.ink3 }}>Welcome to our story, brewing since 2014.<i style={{ position: "absolute", left: 0, top: "54%", height: 4, width: `${prog(b, 6.1, 0.6) * 100}%`, background: G.red }} /></p>
        <p style={{ margin: 0, fontSize: 38, fontWeight: 600, letterSpacing: "-0.035em" }}>{write(b, 6.6, "A cold brew kit makes smooth coffee in 12 hours.", 48)}</p>
      </div>
    </>
  );
};

const POSTS: [string, string, string, string, string][] = [["instagram", "Instagram", "Cold brew in 60 seconds", "Tue 9:00 am", "#ff9a2b"], ["tiktok", "TikTok", "Pour it like a barista", "Wed 5:30 pm", "#ff6f61"], ["linkedin", "LinkedIn", "Why we waited a year", "Fri 8:00 am", "#4b9bff"]];
const Social: React.FC<Beat> = ({ b }) => (
  <div style={three}>
    {POSTS.map(([logo, name, text, when, tone], i) => {
      const deal = hop(b, 2.7 + 0.35 * i, 13, 120), done = b > YES + 0.15 + 0.3 * i;
      return (
        <div key={name} style={{ ...card, overflow: "hidden", opacity: Math.min(1, deal * 3), transform: `translate(${(1 - deal) * (1 - i) * 320}px, ${(1 - deal) * 420}px) rotate(${mix(deal, 24 * (i - 1) + 10, 0)}deg)` }}>
          <div style={{ height: 226, padding: "0 28px", display: "flex", alignItems: "center", background: tone, color: "#fff", fontSize: 50, lineHeight: 1.06, fontWeight: 600, letterSpacing: "-0.045em" }}>{write(b, 3.9 + 0.5 * i, text, 26)}</div>
          <div style={{ padding: "20px 26px 24px" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14, fontSize: 32, fontWeight: 600 }}><Logo name={logo} size={38} />{name}</span>
            {done ? <Tag good b={b} at={YES + 0.15 + 0.3 * i} size={28}>{when}</Tag> : <span style={{ display: "inline-block", padding: "8px 20px", borderRadius: 99, fontSize: 28, lineHeight: 1.15, fontWeight: 600, background: G.warnBg, color: G.warn }}>Draft</span>}
          </div>
        </div>
      );
    })}
  </div>
);

const ADS: [string, string, number, number][] = [["Discount banner", "Few clicks", 40, 15], ["Taste test video", "Sells best", 25, 50]];
const Ads: React.FC<Beat> = ({ b }) => (
  <>
    <div style={{ ...three, gridTemplateColumns: "1fr 1fr", gap: 110 }}>
      {ADS.map(([name, tag, from, to], i) => {
        const now = interpolate(b, [YES + 0.5, YES + 1.4], [from, to], clamp), shake = i === 0 && b > 4 && b < YES ? Math.sin(b * 22) * 2.2 : 0;
        return (
          <div key={name} style={{ ...card, height: 382, padding: "32px 34px", boxShadow: `${card.boxShadow}, inset 0 0 0 ${4 * prog(b, 4.2, 0.4)}px ${i ? G.brand : "#e8745a"}`, ...rise(b, 2.7 + 0.35 * i, 200), rotate: `${shake * 0.3}deg` }}>
            <span style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 36, fontWeight: 600, letterSpacing: "-0.04em" }}><Logo name="meta-ads" size={46} />{name}</span>
            <span style={{ display: "block", height: 56, marginTop: 20 }}><Tag b={b} at={4.2} good={i === 1} size={30}>{tag}</Tag></span>
            <p style={{ margin: "12px 0 14px", fontSize: 108, lineHeight: 1, fontWeight: 600, letterSpacing: "-0.06em" }}>${Math.round(now)}<span style={{ marginLeft: 12, fontSize: 32, fontWeight: 400, letterSpacing: "-0.02em", color: G.ink2 }}>a day</span></p>
            <span style={{ display: "block", height: 26, borderRadius: 99, background: "#eef2f6" }}><i style={{ display: "block", width: `${now * 2}%`, height: "100%", borderRadius: 99, background: i ? "#3f9bff" : "#f0957c" }} /></span>
          </div>
        );
      })}
    </div>
    {[0, 1, 2, 3, 4].map((i) => {
      const p = inOut(b, YES + 0.1 + 0.16 * i, YES + 1 + 0.16 * i);
      return p > 0 && p < 1 && <span key={i} style={{ position: "absolute", left: mix(p, 380, 850), top: 380 - Math.sin(p * Math.PI) * 190, width: 84, height: 84, display: "grid", placeItems: "center", borderRadius: 99, background: "#ffd23f", boxShadow: "inset 0 0 0 7px #f3b81a, 0 14px 24px -10px rgba(120,80,0,.6)", fontSize: 34, fontWeight: 700, color: "#7a5200" }}>$5</span>;
    })}
    <Example style={{ position: "absolute", left: 594, top: 200, opacity: prog(b, 3.6, 0.5) }} />
  </>
);

const CREATORS: [string, string, string, number, string][] = [["H", "Home barista", "42K on Instagram", 91, "#7c3aed"], ["B", "Big kitchen", "310K on Instagram", 58, "#b4541a"], ["S", "Slow mornings", "18K on TikTok", 94, "#0f7f7c"]];
const Creators: React.FC<Beat> = ({ b }) => (
  <div style={three}>
    {CREATORS.map(([letter, name, small, real, tone], i) => {
      const good = real > 80, p = prog(b, 3.6 + 0.3 * i, 2), out = good ? 0 : prog(b, 6.6, 0.6), inn = rise(b, 2.7 + 0.25 * i, 200);
      return (
        <div key={name} style={{ ...card, height: 384, padding: "26px 18px", ...inn, opacity: Number(inn.opacity) * (1 - out * 0.45), scale: `${1 - out * 0.07}` }}>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <i style={{ display: "grid", placeItems: "center", width: 56, height: 56, flexShrink: 0, borderRadius: 99, background: tone, color: "#fff", fontStyle: "normal", fontSize: 32, fontWeight: 600 }}>{letter}</i>
            <span style={{ lineHeight: 1.2, whiteSpace: "nowrap" }}><b style={{ display: "block", fontSize: 30, fontWeight: 600, letterSpacing: "-0.04em" }}>{name}</b><span style={{ fontSize: 24, color: G.ink2 }}>{small}</span></span>
          </span>
          <div style={{ position: "relative", width: 176, height: 176, margin: "16px auto 12px" }}>
            <svg viewBox="0 0 100 100" width="176" height="176" fill="none" strokeWidth="11" strokeLinecap="round"><circle cx="50" cy="50" r="43" stroke="#f1ebe3" /><circle cx="50" cy="50" r="43" pathLength="100" strokeDasharray={`${real * p} 200`} stroke={good ? G.brand : "#e0703a"} transform="rotate(-90 50 50)" opacity={p > 0 ? 1 : 0} /></svg>
            <span style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><b style={{ fontSize: 50, lineHeight: 1, fontWeight: 600, letterSpacing: "-0.05em" }}>{Math.round(real * p)}%</b><span style={{ fontSize: 24, color: G.ink2 }}>real</span></span>
          </div>
          <span style={{ display: "flex", justifyContent: "center" }}>{good ? b > YES + 0.15 ? <Tag good b={b} at={YES + 0.15 + 0.1 * i} size={28}>Saved</Tag> : <Tag good b={b} at={6.1} size={28}>Real fans</Tag> : <Tag b={b} at={6.6} size={28}>Skip</Tag>}</span>
        </div>
      );
    })}
  </div>
);

const Email: React.FC<Beat> = ({ b }) => {
  const up = hop(b, 4.7, 14, 90), fold = inOut(b, YES + 0.15, YES + 0.65), fly = inOut(b, YES + 0.65, YES + 1.6);
  return (
    <>
      <div style={{ position: "absolute", left: 150, top: 188, width: 310, ...rise(b, 2.7, 100) }}>
        <b style={{ display: "block", fontSize: 216, lineHeight: 0.95, fontWeight: 600, letterSpacing: "-0.07em", color: TONE.elliot.deep }}>{Math.round(38 * prog(b, 2.9, 1.8))}</b>
        <span style={{ display: "block", marginTop: 16, fontSize: 38, lineHeight: 1.18, fontWeight: 500 }}>people left a cold brew kit in their cart</span>
        <Example style={{ display: "block", marginTop: 14 }} />
      </div>
      <div style={{ position: "absolute", left: 490, top: 180, width: 640, height: 390, ...rise(b, 3.7, 220), translate: `${fly * 760}px ${-fly * 420}px`, rotate: `${-fly * 16}deg`, scale: `${1 - fly * 0.45}` }}>
        <svg width="640" height="390" viewBox="0 0 640 390" style={{ position: "absolute", overflow: "visible", filter: "drop-shadow(0 34px 34px rgba(150,30,100,.28))" }}><path d="M0 190 320 20 640 190V360a30 30 0 0 1-30 30H30a30 30 0 0 1-30-30Z" fill="#d85a9f" /></svg>
        <div style={{ position: "absolute", left: 40, right: 40, top: 0, height: 360, overflow: "hidden", borderRadius: 26 }}>
          <div style={{ ...card, boxShadow: "none", height: 360, padding: "26px 34px", borderRadius: 26, transform: `translateY(${mix(up, 370, 0) + fold * 370}px)` }}>
            <span style={{ fontSize: 26, color: G.ink2 }}>From your store</span>
            <b style={{ display: "block", margin: "6px 0 8px", height: 104, fontSize: 45, lineHeight: 1.12, fontWeight: 600, letterSpacing: "-0.045em" }}>{write(b, 5.5, "You left something brewing ☕", 32)}</b>
            <span style={{ fontSize: 31, lineHeight: 1.3, color: G.ink2 }}>{write(b, 7, "Your kit is still in your cart.", 40)}</span>
          </div>
        </div>
        <svg width="640" height="390" viewBox="0 0 640 390" style={{ position: "absolute", overflow: "visible" }}><path d="M0 200 292 326a70 70 0 0 0 56 0L640 200V360a30 30 0 0 1-30 30H30a30 30 0 0 1-30-30Z" fill="#f37cba" /><path d="M8 384 250 306M632 384 390 306" stroke="#d85a9f" strokeWidth="4" strokeLinecap="round" /></svg>
      </div>
    </>
  );
};

const RankTile: React.FC<Beat> = ({ b }) => (
  <span style={{ display: "inline-grid", placeItems: "center", width: 152, height: 120, marginRight: 26, borderRadius: 34, background: TONE.sophie.deep, color: "#fff", overflow: "hidden", fontSize: 66, fontWeight: 600, letterSpacing: "-0.04em" }}>
    <span style={{ height: 120, overflow: "hidden" }}>{[["9th", 0], ["6th", 1], ["4th", 2], ["3rd", 3]].map(([text]) => <span key={text} style={{ display: "grid", placeItems: "center", height: 120, transform: `translateY(${-120 * [12.1, 12.55, 13].reduce((sum, at) => sum + inOut(b, at, at + 0.4), 0)}px)` }}>{text}</span>)}</span>
  </span>
);

interface Job { who: Mate; pain: string; says: [number, string][]; Work: React.FC<Beat>; ask: string; yes: string; lines: (b: number) => Token[][]; note?: string; party?: boolean }
const pop = (width: number, node: React.ReactNode, at = 12.2): Token => ({ at, width, node: <span style={{ display: "flex", marginRight: 26 }}>{node}</span> });
const JOBS: Job[] = [
  { who: "sophie", pain: "ChatGPT never mentions us.", says: [[2.4, "Asking 4 AI tools"], [6.2, "Writing a page"]], Work: Answers, ask: "Your page is ready.", yes: "Yes, publish it", lines: () => [["Be", "the", "answer", pop(262, ANSWERS.slice(0, 3).map(([logo, ext], i) => <span key={logo} style={{ marginLeft: i ? -16 : 0 }}><Tile logo={logo} ext={ext} size={90} /></span>))], ["when", "buyers", "ask", "AI"]] },
  { who: "sophie", pain: "We dropped on Google!", says: [[2.4, "Checking “cold brew kit”"], [5.2, "Putting the answer first"]], Work: Google, ask: "Publish the clearer page?", yes: "Yes, publish it", lines: (b) => [["Win", "back", pop(178, <RankTile b={b} />, 11.7), "your"], ["lost", "clicks"]], note: "Example" },
  { who: "buzz", pain: "We haven’t posted in weeks.", says: [[2.4, "Writing 3 posts"], [YES, "Scheduled"]], Work: Social, ask: "Post these this week?", yes: "Yes, post them", lines: (b) => [["A", "week", "of", "posts."], ["One", pop(150, <Mascot who="buzz" size={136} b={b} />), "yes."]], party: true },
  { who: "sam", pain: "My ads are burning money.", says: [[2.4, "Reading your ads"], [6.4, "Found the waste"]], Work: Ads, ask: "Move $25 a day to the winner?", yes: "Yes, move it", lines: (b) => [["Same", "budget."], ["Less", pop(150, <Mascot who="sam" size={136} b={b} />), "waste."]] },
  { who: "remy", pain: "Which creators are worth it?", says: [[2.4, "Checking followers"], [6.1, "Two good fits"]], Work: Creators, ask: "Save the two with real fans?", yes: "Yes, save both", lines: (b) => [["Pay", "for", "real", "fans,"], ["not", pop(150, <Mascot who="remy" size={136} b={b} />), "fake", "ones"]] },
  { who: "elliot", pain: "People leave without buying.", says: [[2.4, "Checking carts"], [4.6, "Writing the email"]], Work: Email, ask: "Send it to all 38?", yes: "Yes, send it", lines: (b) => [["Bring", "back", "buyers"], ["who", pop(150, <Mascot who="elliot" size={136} b={b} />), "left"]] },
];
const startOf = (i: number) => FIRST + i * JOB;

/** One teammate's place on the loop. `b` runs from the moment the camera arrives. */
const Station: React.FC<Beat & { job: Job }> = ({ b, job }) => {
  const { who, pain, says, Work } = job, tone = TONE[who];
  const settle = inOut(b, 0.9, 1.9), size = mix(settle, 320, 132), now = [...says].reverse().find(([at]) => b >= at);
  const lift = inOut(b, 2.1, 2.9), width = widthOf(pain, 72, -0.03) + 92, small = 0.56;
  const bar = hop(b, 7.7, 14, 150), pressed = b >= YES + 0.05, press = b >= YES - 0.1 && b < YES + 0.25, reach = inOut(b, 8.4, 9.4);
  return (
    <>
      <div style={{ position: "absolute", left: mix(settle, 640, 212), top: mix(settle, 360, 94), transform: "translate(-50%,-50%)" }}><Mascot who={who} size={size} b={b} /></div>
      <div style={{ position: "absolute", left: 290, top: 50, opacity: prog(b, 1.7, 0.5), lineHeight: 1.2, whiteSpace: "nowrap" }}>
        <b style={{ display: "block", fontSize: 40, fontWeight: 600, letterSpacing: "-0.04em" }}>{tone.name}</b>
        {now && <span key={now[1]} style={{ display: "block", fontSize: 29, color: tone.deep, fontWeight: 500, ...rise(b, now[0], 16) }}>{now[1]}</span>}
      </div>
      <Work b={b} />
      {b > 1 && <div style={{ position: "absolute", left: mix(lift, 640, 1130 - (width * small) / 2), top: mix(lift, 380, 92), transform: `translate(-50%,-50%) scale(${hop(b, 1.1, 13, 190) * mix(lift, 1, small)})`, padding: "26px 46px 30px", borderRadius: 54, background: tone.me, fontSize: 72, lineHeight: 1.15, fontWeight: 600, letterSpacing: "-0.03em", whiteSpace: "nowrap" }}>{pain}</div>}
      {b > 7.6 && (
        <div style={{ position: "absolute", left: 200, top: 592, width: 880, height: 104, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px 0 38px", borderRadius: 99, background: "#101511", color: "#fff", fontSize: 35, fontWeight: 500, letterSpacing: "-0.03em", whiteSpace: "nowrap", boxShadow: "0 34px 50px -24px rgba(10,30,15,.6)", transform: `translateY(${(1 - bar) * 170}px)` }}>
          {job.ask}
          <span style={{ width: 290, height: 78, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, borderRadius: 99, background: pressed ? "#5fe08a" : G.brand, color: pressed ? "#06210f" : "#fff", fontSize: 34, fontWeight: 600, transform: `scale(${press ? 0.9 : pressed ? mix(hop(b, YES + 0.2, 8), 0.9, 1) : 1})` }}>{pressed && <Tick size={32} />}{job.yes}</span>
        </div>
      )}
      {b > 8.3 && <svg width="74" height="74" viewBox="0 0 24 24" style={{ position: "absolute", left: mix(reach, 1230, 950), top: mix(reach, 800, 640), transform: `scale(${press ? 0.84 : 1})`, filter: "drop-shadow(0 8px 8px rgba(0,0,0,.35))" }}><path d="M5 2.500 19.500 11.400 12.700 13 9.300 19.300Z" fill="#111" stroke="#fff" strokeWidth="1.7" strokeLinejoin="round" /></svg>}
    </>
  );
};

/* The camera flies over a world where the six places lie on one circle. */
const R = 2400;
const spot = (k: number) => { const a = ((60 * k - 90) * Math.PI) / 180; return [Math.cos(a) * R, Math.sin(a) * R] as const; };
const FAR = 0.112;
const camera = (beat: number) => {
  const go = beat - (FIRST - 1);
  if (go < 0) return { x: 0, y: 0, z: 1 };
  if (go >= 6 * JOB) {
    const p = inOut(go - 6 * JOB, 0, 2.8), z = Math.exp(mix(p, 0, Math.log(FAR))), w = (1 / z - 1) / (1 / FAR - 1), [x, y] = spot(5);
    return { x: mix(w, x, -262 / FAR), y: mix(w, y, 0), z };
  }
  const k = Math.floor(go / JOB), q = go - k * JOB, p = inOut(q, 0, 2), b = q - 1, home = 1 - inOut(b, OPEN + 0.2, OPEN + 1);
  const near = inOut(b, 7.8, 9.3) * home, [x, y] = k ? spot(k - 1 + p) : spot(0).map((v) => v * p);
  return { x: x!, y: y! + near * 10, z: (1 - 0.56 * Math.sin(Math.PI * p)) * (1 + (0.015 * inOut(b, 1, 7) + 0.04 * near) * home) };
};

const LIST = ["Get ChatGPT to mention us", "Fix our drop on Google", "Post something this week", "Stop wasting ad money", "Find creators worth paying", "Win back left carts"];
const listY = (i: number) => 118 + i * 88;
const Opening: React.FC<Beat> = ({ b }) => {
  const gone = inOut(b, 7.6, 8.8);
  return (
    <>
      <div style={{ position: "absolute", left: 78, top: 92, fontSize: 104, lineHeight: 1, fontWeight: 600, letterSpacing: "-0.06em", opacity: 1 - gone }}>Your<br />marketing<br />list<span style={{ color: G.red, opacity: prog(b, 1.6, 0.4) }}>: still<br />not done.</span></div>
      <div style={{ ...card, position: "absolute", left: 646, top: 62, width: 560, height: 598, borderRadius: 40, transform: `translateY(${gone * 760}px) rotate(${1.2 + gone * 16}deg)`, overflow: "hidden" }}>
        {LIST.map((text, i) => <span key={text} style={{ position: "absolute", left: 32, right: 32, top: listY(i) - 62 + 72, borderBottom: i < 5 ? `2px solid ${G.line}` : undefined }} />)}
        {LIST.map((text, i) => <span key={text} style={{ position: "absolute", left: 104, top: listY(i) - 62, height: 58, display: "flex", alignItems: "center", fontSize: 35, fontWeight: 500, letterSpacing: "-0.035em", whiteSpace: "nowrap", opacity: i < 3 ? 1 : prog(b, 0.4 * (i - 2), 0.4) }}>{text}</span>)}
      </div>
      <div style={{ position: "absolute", left: 66, top: 512, display: "flex", alignItems: "center", gap: 18, opacity: 1 - gone }}>
        <div style={{ transform: `translateY(${(1 - hop(b, 3.6)) * 300}px)` }}><Mascot who="lora" size={180} b={b} /></div>
        <span style={{ padding: "18px 34px 22px", borderRadius: 40, background: TONE.lora.me, fontSize: 50, fontWeight: 600, letterSpacing: "-0.04em", whiteSpace: "nowrap", transformOrigin: "0 100%", transform: `scale(${hop(b, 4.6)})` }}>We’ll take it.</span>
      </div>
    </>
  );
};

/** The six boxes leave the list and stay at the edge of the picture, where each yes ticks one. */
const Boxes: React.FC<{ beat: number }> = ({ beat }) => (
  <AbsoluteFill style={{ opacity: 1 - prog(beat, REVEAL - 1.2, 0.8) }}>
    {JOBS.map(({ who }, i) => {
      const p = inOut(beat, 6.6 + 0.18 * i, 8.2 + 0.18 * i), done = beat >= startOf(i) + YES + 0.1, now = beat >= startOf(i) && beat < startOf(i) + JOB - 1, s = 46;
      return <span key={i} style={{ position: "absolute", left: mix(p, 678, 48), top: mix(p, listY(i) + 6, 178 + i * 64), width: s, height: s, boxSizing: "border-box", display: "grid", placeItems: "center", borderRadius: mix(p, 14, 23), border: done ? undefined : `4px solid ${now ? TONE[who].deep : "#b9c2bc"}`, background: done ? TONE[who].deep : "#fff", color: "#fff", opacity: i < 3 ? 1 : prog(beat, 0.4 * (i - 2), 0.4), transform: `scale(${done ? mix(hop(beat, startOf(i) + YES + 0.1, 7), 0.5, 1) : now ? 1.12 : 1})` }}>{done && <Tick size={28} />}</span>;
    })}
  </AbsoluteFill>
);

const World: React.FC<{ beat: number }> = ({ beat }) => {
  const { x, y, z } = camera(beat), go = beat - (FIRST - 1), k = Math.floor(go / JOB), q = go - k * JOB;
  const travel = go >= 0 && k < 6 ? inOut(q, 0, 2) : 0, along = go < 0 ? 0 : k < 6 ? Math.max(0, k - 1 + travel) : 5 + inOut(beat, REVEAL + 1.2, REVEAL + 3), open = 1 - inOut(z, 0.7, 0.97);
  const grid = 44 * z, node = 300 + (1 - z) * 320;
  return (
    <AbsoluteFill style={{ background: "#fbfcfd", overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `linear-gradient(128deg, transparent 38%, ${TONE.lora.soft})` }} />
      {JOBS.map(({ who }, i) => {
        const o = prog(beat, startOf(i) - 0.6, 1.2) * (1 - prog(beat, startOf(i) + JOB, 1));
        return o > 0 && <AbsoluteFill key={i} style={{ opacity: o, background: `linear-gradient(128deg, #fbfcfd 34%, ${TONE[who].soft})` }} />;
      })}
      <AbsoluteFill style={{ opacity: inOut(z, 0.3, 0.5), backgroundImage: `radial-gradient(rgba(30,25,60,.17) ${1.7 * z}px, transparent ${1.7 * z + 0.4}px)`, backgroundSize: `${grid}px ${grid}px`, backgroundPosition: `${640 - x * z}px ${360 - y * z}px` }} />
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(640px,360px) scale(${z}) translate(${-x}px,${-y}px)`, transformOrigin: "0 0" }}>
        <svg width="1" height="1" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: open }} fill="none" strokeLinecap="round">
          <circle r={R} stroke="#cdd6d0" strokeWidth={7 / z} strokeDasharray={`${2 / z} ${20 / z}`} />
          <circle r={R} pathLength="6" stroke={G.brand} strokeWidth={12 / z} strokeDasharray={`${along} 7`} transform="rotate(-90)" opacity={along > 0 ? 1 : 0} />
        </svg>
        {beat < FIRST && <div style={{ position: "absolute", left: -640, top: -360, width: 1280, height: 720 }}><Opening b={beat} /></div>}
        {JOBS.map((job, i) => {
          const b = beat - startOf(i), [sx, sy] = spot(i), tone = TONE[job.who];
          if (b < -1.4) return null;
          const shut = inOut(b, CLOSE, CLOSE + 0.9), r = mix(shut, 1320 * prog(b, OPEN, 1.1), node), from = 1 - prog(b, OPEN + 0.1, 1.6), party = b > OPEN + 0.8 && b < CLOSE + 0.6;
          return (
            <div key={i} style={{ position: "absolute", left: sx - 640, top: sy - 360, width: 1280, height: 720 }}>
              {b < OPEN + 1.2 && <Station b={b} job={job} />}
              {b >= OPEN && (
                <div style={{ position: "absolute", left: 640 + 293 * from - r, top: 360 + 284 * from - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: `linear-gradient(#fff calc(50% - ${mix(shut, 90, node * 0.5)}px), ${tone.glow} calc(50% + ${mix(shut, 390, node * 0.8)}px))`, boxShadow: `0 ${20 * shut}px ${60 * shut}px -${10 * shut}px rgba(40,30,90,.35)` }} />
              )}
              {job.party && party && <AbsoluteFill style={{ opacity: 1 - prog(b, CLOSE - 0.1, 0.5) }}><Confetti b={b - OPEN + 0.4} seed="posts" /></AbsoluteFill>}
              {b > OPEN && b < CLOSE + 0.6 && (
                <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", clipPath: b < OPEN + 1 ? `circle(${r}px at ${640 + 293 * from}px ${360 + 284 * from}px)` : undefined }}>
                  <Words b={b} at={OPEN + 0.25} out={CLOSE - 0.2} lines={job.lines(b)} />
                  {job.note && <Example style={{ marginTop: 26, fontSize: 28, opacity: prog(b, 12, 0.4) * (1 - prog(b, CLOSE - 0.2, 0.4)) }} />}
                </AbsoluteFill>
              )}
              {b > CLOSE + 0.3 && (
                <div style={{ position: "absolute", left: 640, top: 360, transform: `scale(${hop(b, CLOSE + 0.35)})` }}>
                  <div style={{ position: "absolute", transform: "translate(-50%,-50%)" }}><Mascot who={job.who} size={node * 1.36} b={b} /></div>
                  <span style={{ position: "absolute", left: node * 0.72, top: node * 0.62, width: node * 0.62, height: node * 0.62, transform: "translate(-50%,-50%)", display: "grid", placeItems: "center", borderRadius: "50%", background: tone.deep, color: "#fff", boxShadow: `0 0 0 ${node * 0.06}px #fff` }}><Tick size={node * 0.36} /></span>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {go >= 0 && k < 6 && q < 2.2 && (
        <div style={{ position: "absolute", left: 640, top: 400, transform: `translate(-50%,-50%) translateY(${-Math.abs(Math.sin(q * Math.PI * 1.5)) * 46}px) scale(${Math.min(hop(q, 0.5), 1 - prog(q, 1.35, 0.4))})` }}><Mascot who="lora" size={190} b={beat} /></div>
      )}
    </AbsoluteFill>
  );
};

const Reveal: React.FC<Beat> = ({ b }) => (
  <>
    {b > 2.8 && <Confetti b={b - 2.6} seed="loop" />}
    <div style={{ position: "absolute", left: 902, top: 360, transform: `translate(-50%,-50%) scale(${hop(b, 1.9)})` }}><Mascot who="lora" size={232} b={b} /></div>
    <div style={{ position: "absolute", left: 66, top: 172 }}>
      <Words left b={b} at={1.9} size={84} lines={[["You", "said", "yes"], ["six", "times."]]} />
      <div style={{ height: 22 }} />
      <span style={{ color: G.acc }}><Words left b={b} at={4} size={84} lines={[["Your", "team"], ["did", "the", "rest."]]} /></span>
    </div>
  </>
);

const Ground: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: `linear-gradient(#fff 34%, ${TONE.lora.glow} 108%)` }}>{children}</AbsoluteFill>;
const APPS = [["claude", "svg", "Claude"], ["chatgpt", "webp", "ChatGPT"], ["grok", "svg", "Grok"], ["muse", "webp", "Muse"]] as const;
const PLAN: [string, string][] = [["instagram", "12 posts"], ["", "3 emails"], ["meta-ads", "1 ad"]];
const Ask: React.FC<Beat> = ({ b }) => {
  const roll = [1.7, 3.2, 4.7, 6.2, 7.7].reduce((sum, at) => sum + inOut(b, at, at + 0.5), 0), row = 124;
  return (
    <Ground>
      <div style={{ position: "absolute", left: 0, right: 0, top: 48, height: row, display: "flex", justifyContent: "center", gap: 26, fontSize: 92, lineHeight: `${row}px`, fontWeight: 600, letterSpacing: "-0.055em", ...rise(b, 0.2) }}>
        Works inside
        <span style={{ width: 490, height: row, overflow: "hidden" }}><span style={{ display: "block", transform: `translateY(${-roll * row}px)` }}>{[...APPS, ...APPS].map(([logo, ext, name], i) => <span key={i} style={{ display: "flex", alignItems: "center", gap: 20, height: row }}><Tile logo={logo} ext={ext} size={92} />{name}</span>)}</span></span>
      </div>
      <span style={{ position: "absolute", right: 190, top: 206, padding: "16px 34px 20px", borderRadius: 42, background: G.ink, color: "#fff", fontSize: 44, fontWeight: 500, letterSpacing: "-0.03em", transformOrigin: "100% 100%", transform: `scale(${hop(b, 1.2, 13, 190)})` }}>Ask Lora to plan my spring launch</span>
      <div style={{ ...card, position: "absolute", left: 190, top: 316, width: 820, padding: "30px 40px 36px", ...rise(b, 2.3, 120) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 40, fontWeight: 600, letterSpacing: "-0.04em" }}><Mascot who="lora" size={92} b={b} /><span style={{ flex: 1 }}>{write(b, 2.6, "Done. Here is your plan:", 40)}</span><Example /></div>
        <div style={{ display: "flex", gap: 16, margin: "24px 0 26px" }}>{PLAN.map(([logo, text], i) => <span key={text} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 28px", borderRadius: 99, background: "#eef4f0", fontSize: 37, fontWeight: 600, letterSpacing: "-0.03em", transform: `scale(${hop(b, 3.8 + 0.3 * i)})` }}>{logo ? <Logo name={logo} size={40} /> : <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={TONE.elliot.deep} strokeWidth="2.2" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7.500l8 6 8-6" /></svg>}{text}</span>)}</div>
        <p style={{ margin: 0, fontSize: 40, fontWeight: 600, letterSpacing: "-0.04em", color: G.acc, ...rise(b, 5, 20) }}>Nothing goes live until you say yes.</p>
      </div>
    </Ground>
  );
};

const TEAM: Mate[] = ["sophie", "buzz", "sam", "lora", "remy", "elliot"];
const End: React.FC<Beat> = ({ b }) => (
  <Ground>
    <div style={{ position: "absolute", left: 0, right: 0, top: 62, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Img src={staticFile("home-2/favicon.svg")} style={{ width: 108, height: 108, borderRadius: 28, transform: `scale(${hop(b, 0)})` }} />
      <p style={{ margin: "18px 0 0", fontSize: 104, lineHeight: 1, fontWeight: 600, letterSpacing: "-0.06em", ...rise(b, 0.2) }}>Loraloop</p>
      <p style={{ margin: "16px 0 26px", fontSize: 40, color: G.ink2, ...rise(b, 0.6) }}>Your AI marketing team · loraloop.com</p>
      <div style={{ display: "flex", alignItems: "center", gap: 28, padding: "16px 32px", borderRadius: 99, background: "#fff", fontSize: 30, fontWeight: 600, boxShadow: "0 24px 50px -34px rgba(20,60,20,.6)", ...rise(b, 1) }}>
        <span style={{ fontWeight: 500, color: G.ink2 }}>Works in</span>
        {APPS.map(([logo, ext, name]) => <span key={name} style={{ display: "flex", alignItems: "center", gap: 11 }}><Logo name={logo} ext={ext} size={36} />{name}</span>)}
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 34, display: "flex", justifyContent: "center", gap: 14 }}>{TEAM.map((who, i) => <div key={who} style={{ transform: `translateY(${(1 - hop(b, 1 + 0.17 * i)) * 320}px)` }}><Mascot who={who} size={176} b={b} phase={i} /></div>)}</div>
  </Ground>
);

export const HomeDemo: React.FC = () => {
  const t = useT(), beat = t / B;
  return (
    <AbsoluteFill style={{ background: "#fff", fontFamily: sans, color: G.ink, letterSpacing: "-0.025em", fontVariantNumeric: "tabular-nums" }}>
      <Audio src={music} />
      {beat < ASK + 1 && <World beat={beat} />}
      {beat < REVEAL && <Boxes beat={beat} />}
      {beat >= REVEAL && beat < ASK + 1 && <Reveal b={beat - REVEAL} />}
      {beat >= ASK && beat < END + 1 && <AbsoluteFill style={{ opacity: prog(beat, ASK, 0.5) }}><Ask b={beat - ASK} /></AbsoluteFill>}
      {beat >= END && <AbsoluteFill style={{ opacity: prog(beat, END, 0.5) }}><End b={beat - END} /></AbsoluteFill>}
      <AbsoluteFill style={{ background: "#0b0b0c", opacity: prog(t, HOME_DEMO_SECONDS - 0.35, 0.35) }} />
    </AbsoluteFill>
  );
};
