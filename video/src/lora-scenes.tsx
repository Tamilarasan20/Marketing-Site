import React from "react";
import { count, mono, prog } from "./kit";
import { HowCreate, HowImprove, HowPlan, HowSchedule, STEP } from "./lora-how";
import { Ask, Button, Check, Cursor, field, Flip, G, is, label, lerp, Logo, LogoTile, on, Pill, show, Spinner, SQUARE, Stage, Tick, typed, WIDE, Window } from "./lora-kit";

/* ─── 1. Social: a week of posts, approved in one go ───────────────────────── */

export const ART: Record<string, React.ReactNode> = {
  cup: <><path d="M26 34h40v16a18 18 0 0 1-18 18h-4a18 18 0 0 1-18-18z" fill="#fff8ee" /><path d="M66 40h6a8 8 0 0 1 0 16h-7" fill="none" stroke="#fff8ee" strokeWidth="5" /><path d="M39 26c-4-5 4-7 0-12M52 26c-4-5 4-7 0-12" stroke="#fff8ee" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".8" /></>,
  glass: <><path d="M32 18h34l-5 54H37z" fill="#fff" opacity=".55" /><path d="M34.5 36h29L61 70H37.5z" fill="#4a2c1b" /><rect x="40" y="40" width="10" height="10" rx="2" fill="#fff" opacity=".6" /><rect x="50" y="49" width="9" height="9" rx="2" fill="#fff" opacity=".45" /></>,
  bean: <><ellipse cx="42" cy="46" rx="15" ry="22" fill="#fff4e4" transform="rotate(-28 42 46)" /><path d="M33 29c10 8-2 20 16 34" stroke="#8a5a36" strokeWidth="3" fill="none" /><ellipse cx="64" cy="54" rx="10" ry="15" fill="#fff4e4" opacity=".75" transform="rotate(24 64 54)" /></>,
  bag: <><path d="M32 26h32l5 46H27z" fill="#fff8ee" /><path d="M32 26l4-9h24l4 9z" fill="#f0dcc2" /><rect x="38" y="42" width="20" height="14" rx="3" fill="#14a148" /></>,
  gift: <><rect x="27" y="36" width="42" height="34" rx="4" fill="#fff8ee" /><rect x="23" y="28" width="50" height="12" rx="3" fill="#fff" /><rect x="44" y="28" width="8" height="42" fill="#b93a22" /><path d="M48 28c-14-4-12-16-4-13 4 2 4 8 4 13zm0 0c14-4 12-16 4-13-4 2-4 8-4 13z" fill="#b93a22" /></>,
};

const POSTS = [
  { day: "Mon", time: "9:00", net: "instagram", art: "cup", bg: "linear-gradient(150deg,#f0c79a,#b9713d)", text: "Slow mornings start with a fresh roast" },
  { day: "Tue", time: "6:30", net: "tiktok", art: "glass", bg: "linear-gradient(150deg,#bfe5d2,#4d9c7c)", text: "Cold brew in four easy steps" },
  { day: "Wed", time: "8:00", net: "linkedin", art: "bean", bg: "linear-gradient(150deg,#d9c8ae,#8b6a47)", text: "Why we only roast to order" },
  { day: "Thu", time: "12:00", net: "facebook", art: "bag", bg: "linear-gradient(150deg,#cfe3ff,#6b93d6)", text: "Meet the new house blend" },
  { day: "Fri", time: "5:00", net: "x", art: "gift", bg: "linear-gradient(150deg,#ffd9cf,#dd8168)", text: "Gift a month of great coffee" },
];

export const Social: React.FC = () => (
  <Stage>
    {(t) => {
      const click = 5;
      return (
        <>
          <Window who="lora" title="Content calendar" right="brewly.com">
            <div style={{ display: "flex", alignItems: "center", gap: 18, height: 56 }}>
              <span style={{ fontSize: 34, letterSpacing: "-0.03em" }}>Next week</span>
              <Flip t={t} at={click + 0.6} from={<Pill tone="grey" style={{ fontSize: 18 }}>{t < 3.7 || t > 7.7 ? <><Spinner t={t} size={18} />Lora is planning</> : "5 posts ready"}</Pill>} to={<Pill tone="ok" style={{ fontSize: 18 }}>5 posts scheduled</Pill>} />
              <span style={{ position: "absolute", left: 508, top: 30, opacity: on(t, 3.7) }}>
                <Button t={t} click={click} done="All approved">Approve all five</Button>
              </span>
              <span style={{ marginLeft: "auto", display: "flex", gap: 16 }}>{POSTS.map((p) => <Logo key={p.net} name={p.net} size={28} />)}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 14, marginTop: 26 }}>
              {POSTS.map((p, i) => {
                const a = 0.5 + i * 0.5;
                return (
                  <div key={p.day}>
                    <div style={{ fontSize: 20, fontWeight: 500, color: G.ink2, marginBottom: 12 }}>{p.day}</div>
                    <div style={{ ...field, borderRadius: 18, height: 540, padding: 12, background: on(t, a) > 0.5 ? "#fff" : G.wash }}>
                      <div style={show(t, a)}>
                        <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 18, color: G.ink2 }}><Logo name={p.net} size={24} />{p.time}</div>
                        <div style={{ marginTop: 12, height: 300, borderRadius: 12, background: G.tint, overflow: "hidden", position: "relative" }}>
                          <div style={{ position: "absolute", inset: 0, background: p.bg, opacity: on(t, a + 0.45), display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg viewBox="0 0 96 84" width="186">{ART[p.art]}</svg>
                          </div>
                        </div>
                        <div style={{ marginTop: 14, fontSize: 20, lineHeight: 1.3, height: 84 }}>{typed(t, a + 0.6, p.text)}</div>
                        <Flip t={t} at={click + 0.2 + i * 0.1} start={a + 1.5} from={<Pill tone="warn">Needs your OK</Pill>} to={<Pill tone="ok" tick>Scheduled</Pill>} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Window>
          <Cursor t={t} x={640} y={158} click={click} />
        </>
      );
    }}
  </Stage>
);

/* ─── 2. Ads: Lora moves budget to the winners ────────────────────────────── */

const ADS = [
  { n: "Morning ritual video", p: "Meta Ads", logo: "meta-ads", from: 80, to: 150, s: "Winning", tone: "ok" },
  { n: "Cold brew in 15 seconds", p: "TikTok Ads", logo: "tiktok", from: 50, to: 90, s: "Winning", tone: "ok" },
  { n: "Brewly brand search", p: "Google Ads", logo: "google-ads", from: 60, to: 70, s: "Steady", tone: "grey" },
  { n: "Old holiday offer", p: "Meta Ads", logo: "meta-ads", from: 120, to: 0, s: "Pause", tone: "red" },
] as const;

export const Ads: React.FC = () => (
  <Stage>
    {(t) => {
      const click = 5.1;
      return (
        <>
          <Window who="lora" title="Your ads, checked today" right="6:00 AM" pad={0}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 210px 132px", padding: "20px 26px 12px", ...label }}>
              <span>Ad</span><span>Daily budget</span><span>Result</span>
            </div>
            {ADS.map((r, i) => {
              const a = 1.1 + i * 0.5;
              return (
                <div key={r.n} style={{ display: "grid", gridTemplateColumns: "1fr 210px 132px", alignItems: "center", height: 114, padding: "0 26px", borderTop: `1.5px solid ${G.line}` }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <Logo name={r.logo} size={34} />
                    <span><span style={{ display: "block", fontSize: 21, fontWeight: 500 }}>{r.n}</span><span style={{ fontSize: 17, color: G.ink3 }}>{r.p}</span></span>
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 22 }}>
                    <span style={{ color: on(t, a) > 0.5 ? G.ink3 : G.ink }}>${r.from}</span>
                    {t > 0.5 && t < a ? <Spinner t={t} size={20} /> : (
                      <span style={{ opacity: on(t, a), display: "flex", gap: 10 }}>
                        <span style={{ color: G.ink3 }}>→</span>
                        <span style={{ fontWeight: 600, color: r.to > r.from ? G.acc : G.red }}>${Math.round(lerp(t, a, a + 0.7, r.from, r.to))}</span>
                      </span>
                    )}
                  </span>
                  <span style={show(t, a + 0.3)}><Pill tone={r.tone}>{r.s}</Pill></span>
                </div>
              );
            })}
          </Window>
          <Ask t={t} at={3.7} click={click} who="lora" ask="Move $120 a day to your winners?" detail="Total spend stays the same." after="Done. Next check at 6:00 AM." style={{ left: 62, right: 62, bottom: 44 }} />
          <Cursor t={t} x={650} y={706} click={click} />
        </>
      );
    }}
  </Stage>
);

/* ─── 3. Search: Lora writes the article, then AI answers name the brand ─── */

const ANSWERS = [["google", "svg", "Google"], ["chatgpt", "webp", "ChatGPT"], ["perplexity", "svg", "Perplexity"]] as const;

export const Search: React.FC = () => (
  <Stage>
    {(t) => {
      const click = 4.5;
      const p = prog(t, 1.4, 1.5) * (1 - prog(t, 7.35, 0.4));
      return (
        <>
          <Window who="lora" title="New article" right="SEO and AI answers">
            <div style={{ fontSize: 34, letterSpacing: "-0.03em", height: 46, whiteSpace: "nowrap" }}>
              <span style={{ opacity: is(t, 0.4) ? on(t, 0.4, 0.1) : 1, color: is(t, 0.4) ? G.ink : "#b9c4bc" }}>{is(t, 0.4) ? typed(t, 0.4, "How to make cold brew at home", 44) : "Untitled"}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 214px", gap: 14, marginTop: 20 }}>
              {[["People search for", "how to make cold brew"], ["Searches a month", "8,900"]].map(([k, v]) => (
                <div key={k} style={{ ...field, padding: "14px 18px", height: 92 }}>
                  <div style={{ fontSize: 17, color: G.ink3 }}>{k}</div>
                  <div style={{ marginTop: 6, fontSize: 22, ...show(t, 1.1, 6) }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ ...field, padding: "18px 20px", marginTop: 14, height: 112 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22 }}>
                <span><b style={{ fontWeight: 600 }}>{Math.round(1640 * p).toLocaleString("en-US")}</b> words</span>
                <span style={{ display: "flex", alignItems: "center", gap: 9, color: G.acc, fontWeight: 500, opacity: on(t, 2.9) }}><Tick size={20} />Search score 92</span>
              </div>
              <div style={{ marginTop: 20, height: 10, borderRadius: 99, background: G.tint, overflow: "hidden" }}><div style={{ height: "100%", width: `${92 * p}%`, borderRadius: 99, background: G.brand }} /></div>
            </div>
            <div style={{ ...field, padding: "0 12px 0 20px", marginTop: 14, height: 80, display: "flex", alignItems: "center", gap: 14 }}>
              <Logo name="wordpress" size={34} /><span style={{ fontSize: 22 }}>brewly.com/blog</span>
              <span style={{ marginLeft: "auto", opacity: 0.35 + 0.65 * on(t, 3.1) }}><Button t={t} click={click} done="Published">Publish</Button></span>
            </div>
            <div style={{ marginTop: 26 }}>
              <div style={{ ...label, opacity: on(t, click + 0.5) }}>Two weeks later, named in</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginTop: 14 }}>
                {ANSWERS.map(([logo, ext, name], i) => (
                  <div key={name} style={{ ...field, height: 74, display: "flex", alignItems: "center", gap: 12, padding: "0 16px", fontSize: 20, fontWeight: 500, ...show(t, click + 0.6 + i * 0.22) }}>
                    <Logo name={logo} ext={ext} size={30} />{name}<Check size={22} style={{ marginLeft: "auto" }} />
                  </div>
                ))}
              </div>
              <div style={{ ...field, height: 92, marginTop: 14, padding: "0 20px", display: "flex", alignItems: "center", gap: 14, fontSize: 21, ...show(t, click + 1.3) }}>
                <Logo name="google-analytics" size={30} /><span style={{ fontWeight: 500 }}>Visits from search</span>
                <svg width="210" height="50" viewBox="0 0 210 50" style={{ marginLeft: "auto" }}><path d="M4 42 L32 39 L60 41 L92 32 L122 30 L152 20 L178 17 L206 5" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - prog(t, click + 1.5, 0.8)} fill="none" stroke={G.brand} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <span style={{ color: G.acc, fontWeight: 600 }}>▲ 38%</span>
              </div>
            </div>
          </Window>
          <Cursor t={t} x={664} y={463} click={click} />
        </>
      );
    }}
  </Stage>
);

/* ─── 4. Morning brief: yesterday, what to approve, what ran overnight ──────── */

const TODO = [
  { logo: "meta-ads", text: "Add $40 a day to the winning video" },
  { logo: "klaviyo", text: "Resend Friday's email to non-openers" },
  { logo: "instagram", text: "Reply to three product questions" },
];
const NIGHT = [
  { logo: "meta-ads", name: "Ads", did: "Spotted one tired ad" },
  { logo: "google", name: "Search", did: "Two pages reached page one" },
  { logo: "klaviyo", name: "Email", did: "Won back 14 customers" },
];
const BARS = [52, 61, 48, 70, 66, 78, 96];

export const Brief: React.FC = () => (
  <Stage>
    {(t) => {
      const clicks = [4.5, 5.2, 5.9];
      return (
        <>
          <Window who="lora" title="Morning brief" right="8:00 AM" pad={0}>
            <div style={{ display: "grid", gridTemplateColumns: "762px 1fr", height: 720 }}>
              <div style={{ padding: "30px 30px 0", borderRight: `1.5px solid ${G.line}` }}>
                <div style={{ fontSize: 34, letterSpacing: "-0.03em", ...show(t, 0.3) }}>Good morning. Here is yesterday.</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginTop: 26 }}>
                  {([["Revenue", 4820, "$", "", 0, "12%"], ["Return on ads", 3.1, "", "x", 1, "0.3"], ["New customers", 186, "", "", 0, "9%"]] as const).map(([k, v, pre, post, d, up], i) => (
                    <div key={k} style={{ ...field, padding: "20px 20px 22px", ...show(t, 0.7 + i * 0.12) }}>
                      <div style={{ fontSize: 18, color: G.ink2 }}>{k}</div>
                      <div style={{ marginTop: 8, fontSize: 32, letterSpacing: "-0.03em", whiteSpace: "nowrap" }}>{count(t, 0.9 + i * 0.12, v, { pre, post, decimals: d })} <span style={{ fontSize: 18, color: G.acc, letterSpacing: 0 }}>▲ {up}</span></div>
                    </div>
                  ))}
                </div>
                <div style={{ ...label, marginTop: 34 }}>Three things for today</div>
                <div style={{ marginTop: 10 }}>
                  {TODO.map((x, i) => (
                    <div key={x.text} style={{ display: "flex", alignItems: "center", gap: 16, height: 108, borderBottom: `1.5px solid ${G.line}`, ...show(t, 2 + i * 0.35) }}>
                      <Logo name={x.logo} size={32} /><span style={{ flex: 1, fontSize: 22 }}>{x.text}</span>
                      <Button t={t} click={clicks[i]} done="Approved" style={{ width: 140, padding: 0 }}>Approve</Button>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ padding: "34px 30px", background: G.wash }}>
                <div style={label}>Revenue this week</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 224, marginTop: 18 }}>
                  {BARS.map((h, i) => <span key={i} style={{ flex: 1, height: `${h * on(t, 1 + i * 0.1, 0.6)}%`, minHeight: 6, borderRadius: 8, background: i === 6 ? G.brand : "#cfe6d6" }} />)}
                </div>
                <div style={{ ...label, marginTop: 40 }}>While you slept</div>
                {NIGHT.map((m, i) => (
                  <div key={m.name} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 28, ...show(t, 2.2 + i * 0.35) }}>
                    <LogoTile name={m.logo} size={54} />
                    <span><span style={{ display: "block", fontSize: 21, fontWeight: 500 }}>{m.name}</span><span style={{ fontSize: 18, color: G.ink2 }}>{m.did}</span></span>
                  </div>
                ))}
              </div>
            </div>
          </Window>
          <Cursor t={t} x={712} y={440} click={clicks[0]} />
        </>
      );
    }}
  </Stage>
);

/* ─── 5. Competitors: what changed, and a reply drafted ────────────────────── */

const RIVALS = [
  { n: "Beanly", d: "beanly.co", c: "#e0663f", launch: "Cold brew kit, $29", when: "2 days ago", spend: [22, 26, 28, 34, 42, 84], up: "40%", idea: "“Better than the café”", live: "14 ads live" },
  { n: "Roast & Co", d: "roastandco.com", c: "#6d5bd0", launch: "Gift box, $48", when: "5 days ago", spend: [34, 36, 40, 42, 40, 46], up: "6%", idea: "“For the coffee dad”", live: "6 ads live" },
  { n: "Kettle Lane", d: "kettlelane.com", c: "#2b7fb8", launch: "Plan, 20% off", when: "Today", spend: [18, 22, 24, 30, 36, 52], up: "22%", idea: "“Meet our farmers”", live: "9 ads live" },
];

export const Rivals: React.FC = () => (
  <Stage>
    {(t) => {
      const click = 5.4;
      return (
        <>
          <Window who="lora" title="Competitor watch" right={<span style={{ display: "flex", gap: 14, alignItems: "center" }}><Logo name="meta-ads" /><Logo name="google" /><Logo name="tiktok" />Checked daily</span>}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
              {RIVALS.map((r, i) => {
                const a = 0.6 + i * 0.45;
                return (
                  <div key={r.n}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14, height: 60 }}>
                      <span style={{ width: 46, height: 46, borderRadius: 99, background: r.c, color: "#fff", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>{r.n[0]}</span>
                      <span><span style={{ display: "block", fontSize: 23, fontWeight: 500 }}>{r.n}</span><span style={{ fontSize: 17, color: G.ink3 }}>{r.d}</span></span>
                    </div>
                    <div style={{ ...field, padding: "16px 18px", height: 112, marginTop: 14 }}>
                      <div style={label}>Just launched</div>
                      {t > 0.3 && t < a ? <Spinner t={t} style={{ marginTop: 14 }} /> : <div style={{ marginTop: 10, whiteSpace: "nowrap", ...show(t, a, 6) }}><b style={{ fontWeight: 500, fontSize: 22 }}>{r.launch}</b> <span style={{ fontSize: 17, color: G.ink3 }}>{r.when}</span></div>}
                    </div>
                    <div style={{ ...field, padding: "16px 18px", height: 172, marginTop: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}><span style={label}>Ad spend</span><span style={{ fontSize: 18, fontWeight: 500, color: G.acc, opacity: on(t, a + 1.1) }}>▲ {r.up}</span></div>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: 9, height: 96, marginTop: 14 }}>
                        {r.spend.map((h, j) => <span key={j} style={{ flex: 1, height: `${h * on(t, a + 0.5 + j * 0.08, 0.5)}%`, minHeight: 5, borderRadius: 6, background: j === 5 ? G.brand : "#cfe6d6" }} />)}
                      </div>
                    </div>
                    <div style={{ ...field, padding: "16px 18px", height: 112, marginTop: 12 }}>
                      <div style={label}>Their best idea</div>
                      <div style={{ marginTop: 10, whiteSpace: "nowrap", ...show(t, a + 1.4, 6) }}><b style={{ fontWeight: 500, fontSize: 21 }}>{r.idea}</b></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Window>
          <Ask t={t} at={3.9} click={click} who="lora" ask="Beanly is pushing a $29 kit. Reply to it?" detail="They added nine ads in two days." after="Your counter-offer is ready to review." button="Draft it" done="Drafted" style={{ left: 62, width: 696, bottom: 40 }} />
          <Cursor t={t} x={694} y={710} click={click} />
        </>
      );
    }}
  </Stage>
);

/* ─── 6. Email: Lora builds a cart reminder and you switch it on ──────────── */

export const Email: React.FC = () => (
  <Stage>
    {(t) => {
      const click = 5.2;
      const live = is(t, click + 0.16);
      const line = (a: number, h = 26) => <span style={{ width: 2, height: h * on(t, a, 0.3), background: "#c3d2c8", margin: `0 auto ${h * (1 - on(t, a, 0.3))}px`, display: "block" }} />;
      const node: React.CSSProperties = { ...field, boxShadow: "0 14px 26px -20px rgba(13,30,19,.5)" };
      return (
        <>
          <Window who="lora" title="Cart reminder" pad={0} right={
            <span style={{ display: "flex", alignItems: "center", gap: 14, color: live ? G.acc : G.ink2, fontWeight: 500 }}>
              <Logo name="klaviyo" size={30} />{live ? "Live" : "Draft"}
              <span style={{ width: 52, height: 30, borderRadius: 99, background: live ? G.brand : "#cfd9d2", position: "relative" }}><span style={{ position: "absolute", top: 4, left: live ? 26 : 4, width: 22, height: 22, borderRadius: 99, background: "#fff" }} /></span>
            </span>
          }>
            <div style={{ height: 720, background: `radial-gradient(#d9e4dc 1.5px, transparent 1.5px) 0 0/22px 22px, ${G.wash}`, paddingTop: 24 }}>
              <div style={{ ...node, width: 400, margin: "0 auto", padding: "14px 20px", ...show(t, 0.4) }}>
                <div style={label}>When</div><div style={{ marginTop: 5, fontSize: 22 }}>Someone leaves their cart</div>
              </div>
              {line(0.9)}
              <div style={{ textAlign: "center", ...show(t, 1.1, 8) }}><span style={{ ...node, display: "inline-block", borderRadius: 99, padding: "9px 22px", fontSize: 20 }}>Wait 1 hour</span></div>
              {line(1.5)}
              <div style={{ ...node, width: 540, margin: "0 auto", padding: 18, display: "flex", gap: 18, alignItems: "center", ...show(t, 1.7) }}>
                <div style={{ flex: 1 }}>
                  <div style={label}>Email 1</div>
                  <div style={{ marginTop: 6, fontSize: 23, fontWeight: 500, height: 30 }}>{typed(t, 1.9, "Your coffee is still here")}</div>
                  <div style={{ marginTop: 5, fontSize: 18, color: G.ink2, opacity: on(t, 2.7) }}>Written in your brand voice</div>
                </div>
                <div style={{ width: 104, height: 116, borderRadius: 12, border: `1.5px solid ${G.line}`, padding: 8, opacity: on(t, 2.3) }}>
                  <div style={{ height: 48, borderRadius: 7, background: POSTS[0].bg, display: "flex", justifyContent: "center" }}><svg viewBox="0 0 96 84" width="50">{ART.cup}</svg></div>
                  <div style={{ height: 6, borderRadius: 9, background: G.line, marginTop: 9 }} /><div style={{ height: 6, width: "65%", borderRadius: 9, background: G.line, marginTop: 6 }} />
                  <div style={{ height: 14, width: 52, borderRadius: 5, background: G.ink, margin: "9px auto 0" }} />
                </div>
              </div>
              <svg width="300" height="44" viewBox="0 0 300 44" style={{ display: "block", margin: "0 auto", opacity: on(t, 2.9) }}><path d="M150 0V20M15 44V28Q15 20 23 20H277Q285 20 285 28V44" fill="none" stroke="#c3d2c8" strokeWidth="2" /></svg>
              <div style={{ display: "grid", gridTemplateColumns: "250px 250px", gap: 20, justifyContent: "center" }}>
                {[["If they open it", "Free shipping today"], ["If they don't", "A short text message"]].map(([k, v], i) => (
                  <div key={k} style={{ ...node, padding: "14px 18px", ...show(t, 3.1 + i * 0.25) }}><div style={{ fontSize: 17, color: G.ink3 }}>{k}</div><div style={{ marginTop: 5, fontSize: 21 }}>{v}</div></div>
                ))}
              </div>
            </div>
          </Window>
          <Ask t={t} at={3.9} click={click} who="lora" ask="Ready to switch this on?" detail="312 carts were left this week." after="Live. I will report back on Friday." button="Turn it on" done="On" style={{ left: 62, right: 62, bottom: 40 }} />
          <Cursor t={t} x={646} y={710} click={click} />
        </>
      );
    }}
  </Stage>
);

/* ─── 7. Plan: your accounts in, one plan out ──────────────────────────────── */

const SOURCES = ["shopify", "google-analytics", "meta-ads", "klaviyo", "instagram"];
const MIX = [["Ads", 45, "#14a148"], ["Social", 25, "#7cc796"], ["Email", 18, "#0d5a2a"], ["Search", 12, "#f0b44c"]] as const;

export const Plan: React.FC = () => (
  <Stage>
    {(t) => {
      const cx = (i: number) => 120 + i * 140;
      return (
        <>
          <svg width="800" height="800" style={{ position: "absolute", inset: 0 }}>
            {SOURCES.map((s, i) => (
              <path key={s} d={`M${cx(i)} 108 C${cx(i)} 160 400 138 400 196`} fill="none" stroke="#9fb8a7" strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" strokeDashoffset={-t * 26} opacity={on(t, 0.5 + i * 0.15)} />
            ))}
          </svg>
          {SOURCES.map((s, i) => (
            <span key={s} style={{ position: "absolute", left: cx(i) - 40, top: 24 }}>
              <LogoTile name={s} size={80} />
              <span style={{ position: "absolute", right: -9, top: -9, opacity: on(t, 1.1 + i * 0.22, 0.2) }}><Check size={30} /></span>
            </span>
          ))}
          <Window who="lora" title="Your plan for the next 90 days" style={{ top: 190 }} right={is(t, 4.9) ? "Plan ready" : "Reading"}>
            <div style={{ ...field, padding: "16px 20px", display: "flex", alignItems: "center", height: 70 }}>
              <span style={{ fontSize: 19, color: G.ink3, width: 92 }}>Goal</span>
              <span style={{ fontSize: 23, fontWeight: 500, ...show(t, 2.3, 6) }}>$240K in sales, at 3x return on ads</span>
            </div>
            <div style={{ marginTop: 26, display: "flex", height: 16, borderRadius: 99, overflow: "hidden", background: G.tint }}>
              {MIX.map(([n, w, c]) => <span key={n} style={{ width: `${w * on(t, 2.8, 0.9)}%`, background: c }} />)}
            </div>
            <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", fontSize: 19, color: G.ink2, opacity: on(t, 3.3) }}>
              {MIX.map(([n, w, c]) => <span key={n} style={{ display: "flex", alignItems: "center", gap: 9 }}><span style={{ width: 11, height: 11, borderRadius: 4, background: c }} />{n} {w}%</span>)}
            </div>
            <div style={{ ...label, marginTop: 34 }}>First three jobs</div>
            {[["Refresh six tired ads", "meta-ads"], ["Win back past buyers", "klaviyo"], ["Publish a gift guide", "google"]].map(([text, logo], i) => (
              <div key={logo} style={{ display: "flex", alignItems: "center", gap: 16, height: 82, borderBottom: `1.5px solid ${G.line}`, ...show(t, 3.8 + i * 0.35) }}>
                <LogoTile name={logo} size={52} /><span style={{ fontSize: 23 }}>{text}</span>
              </div>
            ))}
          </Window>
        </>
      );
    }}
  </Stage>
);

/* ─── 8. Your own AI: ask and approve from the assistant you already use ───── */

const AIS = [["claude", "svg", "Claude"], ["chatgpt", "webp", "ChatGPT"], ["grok", "svg", "Grok bot"], ["muse", "webp", "Muse"], ["manus", "svg", "Manus"]] as const;
const WAIT = [
  { logo: "instagram", text: "5 posts for next week", live: "Scheduled" },
  { logo: "meta-ads", text: "$120 a day to winners", live: "Updated" },
  { logo: "klaviyo", text: "Cart reminder email", live: "Live" },
];

export const OwnAi: React.FC = () => (
  <Stage>
    {(t) => {
      const pick = Math.floor(t * 1.25) % AIS.length;
      const current = t > 4 ? 0 : pick;
      const [logo, ext] = AIS[current];
      // The reply comes from the visitor's own AI, so it carries that app's logo, not Lora's face.
      const ai = <span style={{ width: 50, height: 50, borderRadius: 16, border: `1.5px solid ${G.line}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Logo name={logo} ext={ext} size={30} style={{ mixBlendMode: "multiply" }} /></span>;
      const bubble: React.CSSProperties = { marginLeft: "auto", width: "fit-content", background: G.ink, color: "#fff", borderRadius: "20px 20px 6px 20px", padding: "14px 20px", fontSize: 22 };
      return (
        <>
          <div style={{ position: "absolute", left: 36, top: 20, width: 728, bottom: -30, background: "#fff", border: `1.5px solid ${G.line}`, borderRadius: 26, boxShadow: "0 30px 70px -44px rgba(13,30,19,.4)", overflow: "hidden" }}>
            <div style={{ height: 88, display: "flex", alignItems: "center", gap: 12, padding: "0 24px", borderBottom: `1.5px solid ${G.line}` }}>
              {AIS.map(([logo, ext, name], i) => (
                <span key={name} style={{ display: "flex", alignItems: "center", gap: 10, height: 52, padding: i === current ? "0 18px 0 13px" : "0 13px", borderRadius: 14, background: i === current ? G.tint : "transparent", border: `1.5px solid ${i === current ? G.line : "transparent"}`, fontSize: 21, fontWeight: 500 }}>
                  <Logo name={logo} ext={ext} size={30} />{i === current && name}
                </span>
              ))}
              <span style={{ marginLeft: "auto", fontSize: 18, color: G.ink3 }}>Your own AI</span>
            </div>
            <div style={{ padding: "26px 28px" }}>
              <div style={{ ...bubble, ...show(t, 0.4) }}>What needs my OK today?</div>
              <div style={{ display: "flex", gap: 14, marginTop: 24, ...show(t, 1.2) }}>
                {ai}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 18, color: G.ink2 }}><Check size={20} />Used Loraloop</div>
                    <div style={{ marginTop: 10, fontSize: 22 }}>Three things are ready for you:</div>
                  <div style={{ ...field, marginTop: 14, overflow: "hidden" }}>
                    {WAIT.map((w, i) => (
                      <div key={w.logo} style={{ display: "flex", alignItems: "center", gap: 14, height: 74, padding: "0 18px", borderTop: i ? `1.5px solid ${G.line}` : 0, fontSize: 21, ...show(t, 1.6 + i * 0.3, 6) }}>
                        <Logo name={w.logo} size={30} />{w.text}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ ...bubble, marginTop: 18, ...show(t, 3.8) }}>Approve all three</div>
              <div style={{ display: "flex", gap: 14, marginTop: 18, alignItems: "center", ...show(t, 4.6) }}>
                {ai}
                {t < 5.1 ? <span style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 18, color: G.ink2 }}><Spinner t={t} size={20} />Using Loraloop</span> : <span style={{ fontSize: 22 }}>Done. All three are live.</span>}
              </div>
            </div>
            <div style={{ position: "absolute", left: 28, right: 28, bottom: 62, height: 70, ...field, borderRadius: 20, display: "flex", alignItems: "center", padding: "0 12px 0 22px", fontSize: 21, color: G.ink3 }}>
              Ask anything
              <span style={{ marginLeft: "auto", width: 46, height: 46, borderRadius: 14, background: G.ink, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="20" height="20" viewBox="0 0 20 20"><path d="M10 17V4M4 9.5L10 3.5l6 6" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
            </div>
          </div>
          <div style={{ position: "absolute", left: 806, right: 44, top: 124 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
              <span style={{ fontSize: 30, letterSpacing: "-0.03em" }}>In your accounts</span>
            </div>
            {WAIT.map((w, i) => (
              <div key={w.logo} style={{ background: "#fff", border: `1.5px solid ${G.line}`, borderRadius: 22, height: 146, marginBottom: 20, padding: "0 24px", display: "flex", alignItems: "center", gap: 18, boxShadow: "0 20px 44px -34px rgba(13,30,19,.5)", ...show(t, 1.7 + i * 0.3) }}>
                <LogoTile name={w.logo} size={70} />
                <span>
                  <span style={{ display: "block", fontSize: 21, fontWeight: 500, marginBottom: 9 }}>{w.text}</span>
                  <Flip t={t} at={4.9 + i * 0.25} start={1.9 + i * 0.3} from={<Pill tone="warn">Waiting for you</Pill>} to={<Pill tone="ok" tick>{w.live}</Pill>} />
                </span>
              </div>
            ))}
            <div style={{ fontFamily: mono, fontSize: 16, color: G.ink3, marginTop: 26 }}>Nothing goes out before you say so</div>
          </div>
        </>
      );
    }}
  </Stage>
);

export const LORA_VIDEOS = {
  "lora-social": { component: Social, ...WIDE },
  "lora-ads": { component: Ads, ...SQUARE },
  "lora-search": { component: Search, ...SQUARE },
  "lora-brief": { component: Brief, ...WIDE },
  "lora-competitors": { component: Rivals, ...WIDE },
  "lora-email": { component: Email, ...SQUARE },
  "lora-plan": { component: Plan, ...SQUARE },
  "lora-own-ai": { component: OwnAi, ...WIDE },
  "lora-how-plan": { component: HowPlan, ...STEP },
  "lora-how-create": { component: HowCreate, ...STEP },
  "lora-how-improve": { component: HowImprove, ...STEP },
  "lora-how-schedule": { component: HowSchedule, ...STEP },
};
