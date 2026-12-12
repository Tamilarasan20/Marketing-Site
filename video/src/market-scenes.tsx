import React from "react";
import { STEP } from "./lora-how";
import { Check, field, G, is, label, lerp, Logo, on, Pill, show, Stage, typed } from "./lora-kit";
import { ART } from "./lora-scenes";

/*
 * The four use cases on the Market Intelligence page: a question to your own AI, then the answer.
 * Same rules as lora-scenes.tsx: example data, done by 6.4 seconds, and the loop has no seam.
 */

/** Chat window of one AI. The sources it uses light up in the header after the question. */
const Chat: React.FC<{ t: number; ai: string; logo: string; ext?: string; ask: string; from: string[]; children: React.ReactNode }> = ({ t, ai, logo, ext, ask, from, children }) => (
  <div style={{ position: "absolute", left: 36, right: 36, top: 20, bottom: -30, background: "#fff", border: `1.5px solid ${G.line}`, borderRadius: 26, overflow: "hidden", boxShadow: "0 30px 70px -44px rgba(13,30,19,.4)" }}>
    <div style={{ height: 78, display: "flex", alignItems: "center", gap: 14, padding: "0 28px", borderBottom: `1.5px solid ${G.line}`, background: G.wash }}>
      <Logo name={logo} ext={ext} size={38} style={{ mixBlendMode: "multiply" }} />
      <span style={{ fontSize: 23, fontWeight: 500 }}>{ai}</span>
      <span style={{ marginLeft: "auto", display: "flex", gap: 18 }}>
        {from.map((f, i) => <Logo key={f} name={f} size={30} style={{ opacity: 0.2 + 0.8 * on(t, 1.3 + i * 0.15), transform: `scale(${0.86 + 0.14 * on(t, 1.3 + i * 0.15)})` }} />)}
      </span>
    </div>
    <div style={{ position: "relative", padding: "24px 28px" }}>
      <div style={{ display: "flex", justifyContent: "flex-end", height: 58, opacity: on(t, 0.15, 0.25) }}>
        <span style={{ background: G.ink, color: "#fff", borderRadius: "20px 20px 6px 20px", padding: "0 24px", lineHeight: "58px", fontSize: 25, whiteSpace: "nowrap" }}>{typed(t, 0.2, ask, 46)}</span>
      </div>
      <div style={{ marginTop: 22 }}>{children}</div>
    </div>
  </div>
);

/** A number that counts up at `a` and fades with the loop. */
const up = (t: number, a: number, v: number) => lerp(t, a, a + 0.9, 0, v);

/* ─── 1. Viral posts, and why the best one worked ──────────────────────────── */

const VIRAL = [
  { net: "tiktok", art: "glass", bg: "linear-gradient(150deg,#ffcf9a,#ee8a3c)", views: 4.2, x: 18 },
  { net: "instagram", art: "cup", bg: "linear-gradient(150deg,#bfe5d2,#4d9c7c)", views: 1.9, x: 11 },
  { net: "youtube", art: "bean", bg: "linear-gradient(150deg,#cfe3ff,#6b93d6)", views: 1.1, x: 7 },
];
const PARTS = [
  { k: "Hook", at: "0 to 2s", text: "“Nobody orders this”" },
  { k: "Twist", at: "2 to 9s", text: "Coffee meets orange juice" },
  { k: "Payoff", at: "9 to 15s", text: "The first sip" },
];

export const Viral: React.FC = () => (
  <Stage>
    {(t) => (
      <Chat t={t} ai="Muse" logo="muse" ext="webp" ask="Find coffee videos that blew up this week" from={["tiktok", "instagram", "youtube"]}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {VIRAL.map((v, i) => {
            const a = 1.6 + i * 0.3;
            const best = i === 0 ? on(t, 3.3) : 0;
            return (
              <div key={v.net} style={{ ...field, borderRadius: 20, padding: 10, height: 318, boxShadow: `0 0 0 ${3 * best}px ${G.brand}`, ...show(t, a) }}>
                <div style={{ position: "relative", height: 220, borderRadius: 12, background: v.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 96 84" width="196">{ART[v.art]}</svg>
                  <span style={{ position: "absolute", left: 10, top: 10, width: 42, height: 42, borderRadius: 12, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}><Logo name={v.net} size={25} /></span>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 6px", height: 76 }}>
                  <span style={{ fontSize: 25, fontWeight: 500, whiteSpace: "nowrap" }}>{up(t, a, v.views).toFixed(1)}M views</span>
                  <Pill tone="ok" style={{ fontSize: 19 }}>{v.x}x usual</Pill>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 24, fontSize: 24, fontWeight: 500, ...show(t, 3.5) }}>Why the first one worked</div>
        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "2fr 3fr 2.2fr", gap: 10 }}>
          {PARTS.map((p, i) => {
            const a = 3.8 + i * 0.6;
            return (
              <div key={p.k} style={show(t, a - 0.1)}>
                <span style={{ display: "block", height: 12, borderRadius: 9, background: G.tint, overflow: "hidden" }}><span style={{ display: "block", height: "100%", width: `${100 * on(t, a, 0.6)}%`, background: G.brand, borderRadius: 9 }} /></span>
                <span style={{ display: "flex", gap: 10, marginTop: 14, fontSize: 21, fontWeight: 500, color: G.acc, whiteSpace: "nowrap" }}>{p.k}<span style={{ color: G.ink3, fontWeight: 400 }}>{p.at}</span></span>
                <span style={{ display: "block", marginTop: 4, fontSize: 23, whiteSpace: "nowrap" }}>{p.text}</span>
              </div>
            );
          })}
        </div>
      </Chat>
    )}
  </Stage>
);

/* ─── 2. Reviews: thousands read, grouped, and what people really said ─────── */

const THEMES = [
  { k: "Tastes too bitter", v: 34 },
  { k: "Bottles leak", v: 27 },
  { k: "Slow delivery", v: 18 },
];
const SAID = [
  { logo: "trustpilot", text: "“Strong, but so bitter I had to add sugar.”" },
  { logo: "reddit", text: "“Why is every cold brew this harsh?”" },
];

export const Reviews: React.FC = () => (
  <Stage>
    {(t) => (
      <Chat t={t} ai="ChatGPT" logo="chatgpt" ext="webp" ask="What do people dislike about cold brew?" from={["trustpilot", "reddit", "yelp"]}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, height: 44, ...show(t, 1.5) }}>
          <span style={{ fontSize: 34, letterSpacing: "-0.03em" }}>{Math.round(up(t, 1.5, 2480)).toLocaleString("en-US")}</span>
          <span style={{ fontSize: 23, color: G.ink2 }}>reviews read</span>
        </div>
        {THEMES.map((r, i) => {
          const a = 2 + i * 0.3;
          return (
            <div key={r.k} style={{ display: "grid", gridTemplateColumns: "240px 1fr 64px", alignItems: "center", gap: 18, height: 70, fontSize: 25, ...show(t, a) }}>
              <span style={{ fontWeight: i ? 400 : 500 }}>{r.k}</span>
              <span style={{ height: 22, borderRadius: 99, background: G.tint, overflow: "hidden" }}><span style={{ display: "block", height: "100%", width: `${r.v * 2.6 * on(t, a, 0.8)}%`, borderRadius: 99, background: i ? "#f0b6a6" : "#dd6a4c" }} /></span>
              <span style={{ textAlign: "right", fontWeight: 500 }}>{Math.round(up(t, a, r.v))}%</span>
            </div>
          );
        })}
        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {SAID.map((s, i) => (
            <div key={s.logo} style={{ ...field, borderRadius: 18, padding: "18px 20px", height: 102, display: "flex", gap: 14, ...show(t, 3.4 + i * 0.35) }}>
              <Logo name={s.logo} size={28} style={{ marginTop: 2 }} />
              <span style={{ fontSize: 23, lineHeight: 1.35 }}>{s.text}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 14, height: 68, borderRadius: 18, padding: "0 22px", background: G.ok, color: G.acc, fontSize: 24, fontWeight: 500, ...show(t, 4.6) }}>
          <Check size={30} />Say “smooth, never bitter” in your next ad
        </div>
      </Chat>
    )}
  </Stage>
);

/* ─── 3. AI answers: who gets recommended, and which pages decide it ───────── */

const AIS: [string, string][] = [["chatgpt", "webp"], ["perplexity", "svg"], ["google", "svg"], ["grok", "svg"]];
const ASKED = [
  { q: "Best coffee beans", in: [1, 1, 1, 0] },
  { q: "Coffee gifts under $50", in: [1, 0, 1, 1] },
  { q: "Best cold brew at home", in: [0, 0, 1, 0] },
  { q: "Low acid coffee", in: [0, 0, 0, 0] },
];
const QUOTED = [
  { logo: "reddit", k: "A Reddit thread", n: "Quoted 6 times" },
  { logo: "web", k: "A home brewing guide", n: "Quoted 4 times" },
];

export const Answers: React.FC = () => (
  <Stage>
    {(t) => (
      <Chat t={t} ai="Claude" logo="claude" ask="When does AI recommend our coffee?" from={["perplexity", "google", "grok"]}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr repeat(4,108px)", alignItems: "center", height: 50, ...show(t, 1.5) }}>
          <span style={label}>What buyers ask</span>
          {AIS.map(([n, ext]) => <span key={n} style={{ display: "flex", justifyContent: "center" }}><Logo name={n} ext={ext} size={32} /></span>)}
        </div>
        {ASKED.map((r, i) => {
          const a = 1.8 + i * 0.3;
          return (
            <div key={r.q} style={{ display: "grid", gridTemplateColumns: "1fr repeat(4,108px)", alignItems: "center", height: 62, borderTop: `1.5px solid ${G.line}`, fontSize: 25 }}>
              <span style={show(t, a, 6)}>{r.q}</span>
              {r.in.map((yes, j) => (
                <span key={j} style={{ display: "flex", justifyContent: "center", ...show(t, a + 0.15 + j * 0.12, 6) }}>
                  {yes ? <Check size={32} /> : <span style={{ width: 32, height: 32, borderRadius: 99, border: `2.5px solid ${G.line}` }} />}
                </span>
              ))}
            </div>
          );
        })}
        <div style={{ marginTop: 22, fontSize: 24, fontWeight: 500, ...show(t, 3.7) }}>Get into the pages AI quotes</div>
        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {QUOTED.map((s, i) => (
            <div key={s.k} style={{ ...field, borderRadius: 18, padding: "0 20px", height: 104, display: "flex", alignItems: "center", gap: 16, ...show(t, 4 + i * 0.35) }}>
              <Logo name={s.logo} size={38} />
              <span>
                <span style={{ display: "block", fontSize: 24, fontWeight: 500 }}>{s.k}</span>
                <span style={{ display: "block", marginTop: 3, fontSize: 21, color: G.ink2 }}>{s.n}</span>
              </span>
            </div>
          ))}
        </div>
      </Chat>
    )}
  </Stage>
);

/* ─── 4. A rival's year: when it grew, and which move did it ───────────────── */

const LINE = "M0 226C70 222 120 216 178 204C240 190 262 150 330 138C400 128 430 124 490 112C548 98 566 66 636 56C716 46 786 34 870 14";
const MOVES = [
  { x: 178, y: 204, when: "March", what: "40 recipe pages", logo: "google" },
  { x: 490, y: 112, when: "June", what: "20 small creators", logo: "tiktok" },
  { x: 636, y: 56, when: "September", what: "Taste test ads", logo: "meta-ads" },
];

export const Rival: React.FC = () => (
  <Stage>
    {(t) => {
      const draw = lerp(t, 1.5, 3.5, 0, 1);
      return (
        <Chat t={t} ai="Grok" logo="grokbot" ext="png" ask="How did our biggest rival grow this year?" from={["google", "tiktok", "meta-ads"]}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, height: 44, ...show(t, 1.5) }}>
            <span style={{ fontSize: 34, letterSpacing: "-0.03em" }}>{up(t, 1.8, 3.1).toFixed(1)}x</span>
            <span style={{ fontSize: 23, color: G.ink2 }}>the visitors it had in January</span>
          </div>
          <svg viewBox="0 0 870 250" width="870" height="250" style={{ display: "block", marginTop: 4, overflow: "visible" }}>
            {[40, 110, 180, 250].map((y) => <path key={y} d={`M0 ${y}H870`} stroke={G.line} strokeWidth="1.5" />)}
            <path d={`${LINE}V250H0Z`} fill={G.ok} opacity={0.75 * on(t, 3, 0.7)} />
            <path d={LINE} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} fill="none" stroke={G.brand} strokeWidth="6" strokeLinecap="round" opacity={on(t, 1.5, 0.1)} />
            {MOVES.map((m, i) => {
              const p = on(t, 1.9 + i * 0.6, 0.35);
              return (
                <g key={m.when} transform={`translate(${m.x} ${m.y}) scale(${p})`}>
                  <circle r="21" fill="#fff" stroke={G.brand} strokeWidth="5" />
                  <text y="8" textAnchor="middle" fontSize="23" fontWeight="600" fill={G.ink}>{i + 1}</text>
                </g>
              );
            })}
          </svg>
          <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
            {MOVES.map((m, i) => {
              const best = i === 0 ? on(t, 4.9) : 0;
              return (
                <div key={m.when} style={{ ...field, borderRadius: 18, padding: "16px 18px", height: 152, boxShadow: `0 0 0 ${3 * best}px ${G.brand}`, ...show(t, 3.3 + i * 0.35) }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 21, color: G.ink2 }}><b style={{ color: G.ink, fontWeight: 600 }}>{i + 1}</b>{m.when}<Logo name={m.logo} size={26} style={{ marginLeft: "auto" }} /></span>
                  <span style={{ display: "block", marginTop: 8, fontSize: 25, fontWeight: 500, whiteSpace: "nowrap" }}>{m.what}</span>
                  {i === 0 && is(t, 4.9) && <span style={{ display: "block", marginTop: 12, ...show(t, 4.9, 6) }}><Pill tone="ok" tick style={{ fontSize: 19 }}>Copy this first</Pill></span>}
                </div>
              );
            })}
          </div>
        </Chat>
      );
    }}
  </Stage>
);

export const MARKET_VIDEOS = {
  "market-viral": { component: Viral, ...STEP },
  "market-reviews": { component: Reviews, ...STEP },
  "market-answers": { component: Answers, ...STEP },
  "market-rival": { component: Rival, ...STEP },
};
