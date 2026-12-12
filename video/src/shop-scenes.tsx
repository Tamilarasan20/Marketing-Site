import React from "react";
import { OffthreadVideo } from "remotion";
import { G, label, lerp, Logo, on, Pill, show, Stage, typed } from "./lora-kit";
import { App, Bar, card, RAIL, SIZE } from "./via-scenes";
import asmr from "./clips/poppi-asmr.mp4";
import can from "./clips/poppi-can.mp4";
import cranberry from "./clips/poppi-cranberry.mp4";
import frozen from "./clips/poppi-frozen.mp4";
import lemonLime from "./clips/poppi-lemon-lime.mp4";
import rootBeer from "./clips/poppi-root-beer.mp4";
import slushy from "./clips/poppi-slushy.mp4";
import toast from "./clips/poppi-toast.mp4";

/*
 * A real brand, for the eCommerce and DTC page. Same windows and timing as via-scenes.tsx.
 *
 * The answers are real, looked up on 12 December 2026: ChatGPT's answer to "best prebiotic soda",
 * poppi's active ads in the Meta Ad Library, and view counts on poppi's TikTok. Change a number
 * only with a new lookup. Clips are 8 seconds, cut so the ad starts when its card appears.
 */

/** A real ad or post, playing. */
const Clip: React.FC<{ src: string; at?: string; style?: React.CSSProperties }> = ({ src, at, style }) => (
  <div style={{ borderRadius: 14, overflow: "hidden", background: G.tint, ...style }}><OffthreadVideo muted src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: at, display: "block" }} /></div>
);

/* ─── ChatGPT: does AI recommend us ────────────────────────────────────────── */

const RANK = [
  { k: "OLIPOP", why: "Best overall, 9g fiber" },
  { k: "Simply Pop", why: "Best alternative, 5–6g fiber" },
  { k: "poppi", why: "Best for taste, 2–3g fiber" },
];

const Answers: React.FC = () => (
  <Stage>
    {(t) => (
      <App
        t={t}
        ask="Does ChatGPT recommend poppi?"
        say="Yes, but third. OLIPOP comes first."
        rail={RAIL.chatgpt}
      >
        <div style={{ display: "grid", gridTemplateColumns: "212px 1fr", gap: 16 }}>
          <Clip src={can} style={{ height: 340, borderRadius: 22, ...show(t, 2.9) }} />
          <div style={{ ...card, padding: "18px 22px 0", height: 340, ...show(t, 3) }}>
            <span style={label}>Best prebiotic soda</span>
            {RANK.map((r, i) => {
              const us = i === 2 ? on(t, 4.5) : 0;
              return (
                <div key={r.k} style={{ position: "relative", display: "flex", alignItems: "center", gap: 18, height: 88, ...show(t, 3.2 + i * 0.35, 8) }}>
                  <span style={{ position: "absolute", inset: "2px -12px", borderRadius: 18, background: G.ok, opacity: us }} />
                  <span style={{ position: "relative", width: 44, height: 44, borderRadius: 99, background: i === 2 ? "#fff" : G.tint, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{i + 1}</span>
                  <span style={{ position: "relative" }}><span style={{ display: "block", fontSize: 25 }}>{r.k}</span><span style={{ display: "block", marginTop: 3, fontSize: 19, color: G.ink2 }}>{r.why}</span></span>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ marginTop: 16, ...show(t, 4.9, 8) }}><Pill tone="ok" tick style={{ fontSize: 21, padding: "9px 16px" }}>It cites Bon Appétit and Eat This</Pill></div>
      </App>
    )}
  </Stage>
);

/* ─── Claude: which rival ads keep running ─────────────────────────────────── */

/** Days from the ad's start date to 12 December 2026. */
const ADS = [
  { src: lemonLime, name: "Lemon lime", days: 218 },
  { src: asmr, name: "Pick a flavor", days: 217 },
  { src: rootBeer, name: "Root beer", days: 217 },
];

const Ads: React.FC = () => (
  <Stage>
    {(t) => (
      <App
        t={t}
        ask="Which poppi ads have run the longest?"
        say="These three have run for seven months."
        rail={RAIL.claude}
      >
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {ADS.map((d, i) => {
            const a = 2.9 + i * 0.3;
            return (
              <div key={d.name} style={{ ...card, padding: 9, ...show(t, a) }}>
                <Clip src={d.src} style={{ height: 250 }} />
                <div style={{ padding: "12px 6px 6px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 20, whiteSpace: "nowrap" }}><Logo name="meta-ads" size={22} />{d.name}</span>
                  <span style={{ display: "block", marginTop: 5, fontSize: 26, letterSpacing: "-0.03em" }}>{Math.round(lerp(t, a, a + 0.8, 0, d.days))} days</span>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 16, ...show(t, 4.9, 8) }}><Pill tone="ok" tick style={{ fontSize: 21, padding: "9px 16px" }}>All three show the pour</Pill></div>
      </App>
    )}
  </Stage>
);

/* ─── Grok bot: a post that worked, turned into yours ──────────────────────── */

const POSTS = [
  { k: "Cherry cola slushy", m: 27.3 },
  { k: "Punch Pop launch", m: 24.6 },
  { k: "Minecraft cans", m: 19.6 },
];

const TikTok: React.FC = () => (
  <Stage>
    {(t) => (
      <App
        t={t}
        bar
        ask="What works for poppi on TikTok?"
        say="This slushy recipe has 27 million views."
        rail={RAIL.grok}
      >
        <div style={{ display: "grid", gridTemplateColumns: "206px 1fr", gap: 16 }}>
          <Clip src={slushy} style={{ height: 366, borderRadius: 22, ...show(t, 2.9) }} />
          <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
            <div style={{ ...card, padding: "16px 22px 18px", height: 206, ...show(t, 3) }}>
              <span style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 19, color: G.ink2 }}><Logo name="tiktok" size={22} />Views</span>
              {POSTS.map((p, i) => {
                const a = 3.2 + i * 0.3;
                return (
                  <div key={p.k} style={{ marginTop: 10, ...show(t, a, 6) }}>
                    <span style={{ display: "flex", justifyContent: "space-between", fontSize: 19 }}>{p.k}<span>{lerp(t, a, a + 0.8, 0, p.m).toFixed(1)}M</span></span>
                    <Bar w={`${(p.m / 27.3) * 100 * on(t, a, 0.8)}%`} h={10} tone={i ? "#cfe9d8" : G.brand} />
                  </div>
                );
              })}
            </div>
            <div style={{ ...card, padding: "16px 22px", height: 146, ...show(t, 4.4) }}>
              <span style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 19, color: G.ink2 }}><Logo name="tiktok" size={22} />Your version</span>
              <span style={{ display: "block", marginTop: 10, fontSize: 25, lineHeight: 1.32 }}>{typed(t, 4.6, "Cold brew slushy at home. Three steps, one blender.", 48)}</span>
            </div>
          </div>
        </div>
      </App>
    )}
  </Stage>
);

/* ─── Muse: what a rival is launching ──────────────────────────────────────── */

const LAUNCH = [
  { src: cranberry, since: "Since Nov 3" },
  { src: frozen, since: "Since Nov 9" },
  { src: toast, since: "Since Nov 9" },
];

const Launch: React.FC = () => (
  <Stage>
    {(t) => (
      <App
        t={t}
        railWidth={92}
        ask="What is poppi pushing right now?"
        say="Cranberry Fizz. At least 15 ads since Nov 3."
        rail={RAIL.muse}
      >
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {LAUNCH.map((d, i) => (
            <div key={i} style={{ ...card, padding: 9, ...show(t, 2.9 + i * 0.3) }}>
              <Clip src={d.src} at="50% 18%" style={{ height: 284 }} />
              <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 6px 7px", fontSize: 21, whiteSpace: "nowrap" }}><Logo name="meta-ads" size={22} />{d.since}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, ...show(t, 4.9, 8) }}><Pill tone="ok" tick style={{ fontSize: 21, padding: "9px 16px" }}>Plan holiday flavors for early November</Pill></div>
      </App>
    )}
  </Stage>
);

export const SHOP_VIDEOS = {
  "shop-answers": { component: Answers, ...SIZE },
  "shop-ads": { component: Ads, ...SIZE },
  "shop-tiktok": { component: TikTok, ...SIZE },
  "shop-launch": { component: Launch, ...SIZE },
};
