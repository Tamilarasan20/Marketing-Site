import React from "react";
import { AbsoluteFill } from "remotion";
import { Check, field, G, is, label, lerp, Logo, on, Pill, show, Spinner, Stage, typed } from "./lora-kit";
import { ART } from "./lora-scenes";

/*
 * "In your own AI" on the Market Intelligence page: one clip per AI app, each with its own sidebar.
 * The window runs off the right and bottom edges. Same rules as lora-scenes.tsx: example data,
 * done by 6.4 seconds, and the loop has no seam.
 */

export const SIZE = { w: 1000, h: 700 };
const LEFT = 64;
const TOP = 60;

const ICONS: Record<string, React.ReactNode> = {
  plus: <path d="M12 5v14M5 12h14" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></>,
  image: <><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M5 17l5-5 4 4 2-2 4 4" /></>,
  folder: <path d="M4 7.5A1.500 1.500 0 0 1 5.500 6H10l2 2h6.500A1.500 1.500 0 0 1 20 9.500v7a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 16.500z" />,
  shapes: <><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /><circle cx="16.500" cy="7.500" r="3.500" /><circle cx="7.500" cy="16.500" r="3.500" /></>,
  chat: <path d="M5 18.500V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H8.500z" />,
  bulb: <path d="M9 18h6M10 21h4M8.500 14.500a5.500 5.500 0 1 1 7 0c-.7.600-1 1.200-1 2h-5c0-.8-.3-1.400-1-2z" />,
  tick: <><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M8.500 12.200l2.500 2.500 4.500-5" /></>,
};
const Icon: React.FC<{ name: string; size?: number }> = ({ name, size = 25 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={G.ink2} strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>{ICONS[name]}</svg>
);
export const Bar: React.FC<{ w: number | string; h?: number; tone?: string }> = ({ w, h = 14, tone = G.line }) => <span style={{ display: "block", width: w, height: h, borderRadius: 99, background: tone }} />;

/** The app around the chat. `rail` is the app's own sidebar. */
export const App: React.FC<{ t: number; rail: React.ReactNode; railWidth?: number; bar?: boolean; ask: string; say: string; children: React.ReactNode }> = ({ t, rail, railWidth = 208, bar, ask, say, children }) => (
  <AbsoluteFill style={{ background: "linear-gradient(150deg,#c4ebd1 0%,#dff5e6 45%,#eef8f1 100%)" }}>
    <div style={{ position: "absolute", left: LEFT, top: TOP, right: -40, bottom: -40, background: "#fff", borderRadius: 28, overflow: "hidden", boxShadow: `0 0 0 1.500px ${G.line}, 0 34px 70px -34px rgba(13,60,30,.45)` }}>
      {bar && (
        <div style={{ height: 46, display: "flex", alignItems: "center", gap: 10, padding: "0 24px", background: G.wash, borderBottom: `1.500px solid ${G.line}` }}>
          {["#f2766b", "#f3bf4f", "#5cc46b"].map((c) => <span key={c} style={{ width: 15, height: 15, borderRadius: 99, background: c }} />)}
        </div>
      )}
      <div style={{ position: "absolute", top: bar ? 46 : 0, bottom: 0, left: 0, width: railWidth, background: G.wash, borderRight: `1.500px solid ${G.line}` }}>{rail}</div>
      <div style={{ position: "absolute", top: bar ? 46 : 0, left: railWidth, right: 40, padding: `${bar ? 22 : 30}px 30px 0 30px` }}>
        <div style={{ display: "flex", justifyContent: "flex-end", height: 60, opacity: on(t, 0.15, 0.25) }}>
          <span style={{ background: G.ok, borderRadius: "20px 20px 6px 20px", padding: "0 22px", lineHeight: "60px", fontSize: 25, whiteSpace: "nowrap" }}>{typed(t, 0.2, ask, 44)}</span>
        </div>
        <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12, height: 34, fontSize: 20, color: G.ink2, ...show(t, 1.2, 8) }}>
          {is(t, 2.1) ? <Check size={24} /> : <Spinner t={t} size={24} />}
          {is(t, 2.1) ? "Used Loraloop" : "Using Loraloop"}
        </div>
        <div style={{ marginTop: 10, height: 36, fontSize: 25, lineHeight: "36px", whiteSpace: "nowrap", opacity: on(t, 2.2, 0.2) }}>{typed(t, 2.2, say, 60)}</div>
        <div style={{ marginTop: 18 }}>{children}</div>
      </div>
    </div>
  </AbsoluteFill>
);

const Nav: React.FC<{ items: [string, string][] }> = ({ items }) => (
  <div style={{ display: "grid", gap: 20 }}>
    {items.map(([icon, text]) => <span key={text} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 19, color: G.ink2, whiteSpace: "nowrap" }}><Icon name={icon} />{text}</span>)}
  </div>
);
export const card: React.CSSProperties = { ...field, borderRadius: 22, boxShadow: "0 18px 30px -26px rgba(13,30,19,.5)" };

/** Each AI app's own sidebar. */
export const RAIL = {
  chatgpt: <div style={{ padding: "30px 24px", display: "grid", gap: 32 }}><Logo name="chatgpt" ext="webp" size={42} /><Nav items={[["plus", "New chat"], ["search", "Search chats"], ["image", "Images"]]} /><div style={{ display: "grid", gap: 16, marginTop: 8 }}>{[150, 120, 140].map((w) => <Bar key={w} w={w} />)}</div></div>,
  claude: <div style={{ padding: "28px 24px", display: "grid", gap: 30 }}><span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 28, fontFamily: "Georgia, serif" }}><Logo name="claude" size={34} />Claude</span><Nav items={[["plus", "New chat"], ["folder", "Projects"], ["shapes", "Artifacts"]]} /><div style={{ display: "grid", gap: 16 }}><span style={{ fontSize: 17, color: G.ink3 }}>Recents</span>{[154, 126, 142, 110].map((w) => <Bar key={w} w={w} />)}</div></div>,
  grok: <div style={{ padding: "18px 14px" }}> <span style={{ display: "flex", alignItems: "center", gap: 12, height: 60, padding: "0 12px", borderRadius: 16, background: "#fff", boxShadow: `0 0 0 1.500px ${G.line}`, fontSize: 22, whiteSpace: "nowrap" }}><Logo name="grokbot" ext="png" size={34} />Grok bot</span> <div style={{ display: "grid", gap: 26, padding: "28px 10px" }}>{[110, 84, 104, 76, 96].map((w) => <span key={w} style={{ display: "flex", alignItems: "center", gap: 12 }}><Bar w={38} h={38} /><span style={{ display: "grid", gap: 8 }}><Bar w={w} h={13} /><Bar w={w * 0.6} h={10} tone="#eaf0ec" /></span></span>)}</div> </div>,
  muse: <div style={{ display: "grid", justifyItems: "center", gap: 36, paddingTop: 30 }}><Logo name="muse" ext="webp" size={46} style={{ mixBlendMode: "multiply" }} />{["chat", "bulb", "tick", "shapes", "image"].map((i) => <Icon key={i} name={i} size={30} />)}</div>,
};

/* ─── ChatGPT: why AI names a rival ────────────────────────────────────────── */

const WHY = [
  { k: "Buying guides", us: 1, them: 5 },
  { k: "Reddit threads", us: 2, them: 8 },
  { k: "Review sites", us: 3, them: 4 },
];

const ViaChatGPT: React.FC = () => (
  <Stage>
    {(t) => (
      <App
        t={t}
        ask="Why does AI pick our rival, not us?"
        say="It finds them in more of the pages it trusts."
        rail={RAIL.chatgpt}
      >
        <div style={{ ...card, padding: "20px 24px 24px", ...show(t, 2.9) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 19, color: G.ink2 }}>
            <span style={{ ...label, marginRight: "auto" }}>Pages that name you</span>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}><Bar w={16} h={16} tone={G.brand} />You</span>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}><Bar w={16} h={16} tone="#c3cfc6" />Rival</span>
          </div>
          {WHY.map((r, i) => {
            const a = 3.2 + i * 0.35;
            return (
              <div key={r.k} style={{ display: "grid", gridTemplateColumns: "176px 1fr", alignItems: "center", height: 74, fontSize: 23, ...show(t, a, 8) }}>
                {r.k}
                <span style={{ display: "grid", gap: 7 }}>
                  {[[r.us, G.brand], [r.them, "#c3cfc6"]].map(([v, c]) => <span key={String(c)} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 19 }}><Bar w={(v as number) * 44 * on(t, a, 0.7)} h={18} tone={c as string} />{v}</span>)}
                </span>
              </div>
            );
          })}
          <div style={{ marginTop: 12, ...show(t, 4.9, 8) }}><Pill tone="ok" tick style={{ fontSize: 21, padding: "9px 16px" }}>Start with two buying guides</Pill></div>
        </div>
      </App>
    )}
  </Stage>
);

/* ─── Claude: which rival ads are working ──────────────────────────────────── */

const ADS = [
  { art: "glass", bg: "linear-gradient(150deg,#ffcf9a,#ee8a3c)", name: "Taste test", days: 71 },
  { art: "bag", bg: "linear-gradient(150deg,#cfe3ff,#6b93d6)", name: "First bag free", days: 46 },
  { art: "cup", bg: "linear-gradient(150deg,#bfe5d2,#4d9c7c)", name: "Slow morning", days: 33 },
];

const ViaClaude: React.FC = () => (
  <Stage>
    {(t) => (
      <App
        t={t}
        ask="Which rival ads are working best?"
        say="These three have run for over a month."
        rail={RAIL.claude}
      >
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {ADS.map((d, i) => {
            const a = 3 + i * 0.35;
            const best = i === 0 ? on(t, 4.7) : 0;
            return (
              <div key={d.name} style={{ ...card, padding: 10, boxShadow: `0 0 0 ${3 * best}px ${G.brand}`, ...show(t, a) }}>
                <div style={{ height: 176, borderRadius: 14, background: d.bg, display: "flex", alignItems: "center", justifyContent: "center" }}><svg viewBox="0 0 96 84" width="136">{ART[d.art]}</svg></div>
                <div style={{ padding: "14px 6px 8px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 21, whiteSpace: "nowrap" }}><Logo name="meta-ads" size={22} />{d.name}</span>
                  <span style={{ display: "block", marginTop: 8, fontSize: 28, letterSpacing: "-0.03em" }}>{Math.round(lerp(t, a, a + 0.8, 0, d.days))} days</span>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 18, ...show(t, 4.9, 8) }}><Pill tone="ok" tick style={{ fontSize: 21, padding: "9px 16px" }}>Try a street taste test next</Pill></div>
      </App>
    )}
  </Stage>
);

/* ─── Grok bot: what is rising, turned into a post ─────────────────────────── */

const DAYS = [51, 55, 48, 54, 58, 56, 64, 62, 72, 78, 76, 92, 106, 122];

const ViaGrok: React.FC = () => (
  <Stage>
    {(t) => (
      <App
        t={t}
        bar
        ask="What should we post this week?"
        say="Cold brew at home is climbing fast."
        rail={RAIL.grok}
      >
        <div style={{ ...card, padding: "18px 24px 20px", ...show(t, 2.9) }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 22 }}>Searches, last 14 days<span style={{ marginLeft: "auto", ...show(t, 3.9, 6) }}><Pill tone="ok" style={{ fontSize: 20 }}>Up 140%</Pill></span></div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 13, height: 136, marginTop: 10 }}>
            {DAYS.map((d, i) => <span key={i} style={{ flex: 1, height: d * on(t, 3 + i * 0.05, 0.5), borderRadius: 7, background: i > 10 ? G.brand : "#cfe9d8" }} />)}
          </div>
        </div>
        <div style={{ ...card, marginTop: 14, padding: 14, display: "grid", gridTemplateColumns: "150px 1fr", gap: 20, alignItems: "center", ...show(t, 4.4) }}>
          <div style={{ height: 124, borderRadius: 14, background: "linear-gradient(150deg,#bfe5d2,#4d9c7c)", display: "flex", alignItems: "center", justifyContent: "center" }}><svg viewBox="0 0 96 84" width="112">{ART.glass}</svg></div>
          <span>
            <span style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 19, color: G.ink2 }}><Logo name="instagram" size={24} />Draft post</span>
            <span style={{ display: "block", marginTop: 8, fontSize: 25, lineHeight: 1.3, height: 66 }}>{typed(t, 4.6, "Cold brew in four easy steps. No machine needed.", 48)}</span>
          </span>
        </div>
      </App>
    )}
  </Stage>
);

/* ─── Muse: businesses worth talking to ────────────────────────────────────── */

const CAFES = [
  { k: "Downtown cafe", why: "No cold brew on the menu", stars: "4.8" },
  { k: "Bookshop cafe", why: "Opening a second shop", stars: "4.7" },
  { k: "Hotel coffee bar", why: "Looking for a new roaster", stars: "4.6" },
];

const ViaMuse: React.FC = () => (
  <Stage>
    {(t) => (
      <App
        t={t}
        railWidth={92}
        ask="Find cafes in Austin we could sell to"
        say="I found 38. These three fit you best."
        rail={RAIL.muse}
      >
        <div style={{ ...card, padding: "4px 24px", ...show(t, 2.9) }}>
          {CAFES.map((c, i) => {
            const a = 3.1 + i * 0.45;
            return (
              <div key={c.k} style={{ display: "grid", gridTemplateColumns: "58px 1fr auto", gap: 18, alignItems: "center", height: 104, borderTop: i ? `1.500px solid ${G.line}` : undefined }}>
                <span style={{ width: 58, height: 58, borderRadius: 18, background: G.ok, display: "flex", alignItems: "center", justifyContent: "center", ...show(t, a, 6) }}><svg viewBox="22 8 60 64" width="32"><path d="M26 34h40v16a18 18 0 0 1-18 18h-4a18 18 0 0 1-18-18z" fill={G.brand} /><path d="M66 40h6a8 8 0 0 1 0 16h-7" fill="none" stroke={G.brand} strokeWidth="5" /></svg></span>
                <span style={show(t, a, 6)}><span style={{ display: "block", fontSize: 25 }}>{c.k}</span><span style={{ display: "block", marginTop: 4, fontSize: 21, color: G.ink2 }}>{c.why}</span></span>
                <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 23, ...show(t, a + 0.25, 6) }}><svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2.500l2.900 6.200 6.800.8-5 4.600 1.300 6.700L12 17.500l-6 3.300 1.300-6.700-5-4.600 6.800-.8z" fill="#f0b429" /></svg>{c.stars}</span>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 18, ...show(t, 4.9, 8) }}><Pill tone="ok" tick style={{ fontSize: 21, padding: "9px 16px" }}>Contact details ready for all three</Pill></div>
      </App>
    )}
  </Stage>
);

export const VIA_VIDEOS = {
  "via-chatgpt": { component: ViaChatGPT, ...SIZE },
  "via-claude": { component: ViaClaude, ...SIZE },
  "via-grok": { component: ViaGrok, ...SIZE },
  "via-muse": { component: ViaMuse, ...SIZE },
};
