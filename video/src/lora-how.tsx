import React from "react";
import { mono } from "./kit";
import { Ask, Button, Cursor, Face, field, Flip, G, is, label, lerp, Logo, on, Pill, show, Stage, Tick, Window } from "./lora-kit";

/* The four "How it works" steps on the Lora page. Same rules as lora-scenes.tsx. */

export const STEP = { w: 1000, h: 720 };

/* ─── 1. Plan: find where the shop loses people, add the fix to the plan ───── */

const FUNNEL = [
  { k: "Visited the shop", v: 48200, w: 100 },
  { k: "Looked at a product", v: 19600, w: 41 },
  { k: "Added to cart", v: 3140, w: 14 },
  { k: "Bought", v: 1284, w: 7 },
];

export const HowPlan: React.FC = () => (
  <Stage>
    {(t) => {
      const click = 5;
      return (
        <>
          <Window who="lora" title="Where your shop loses people" right={<span style={{ display: "flex", gap: 14 }}><Logo name="shopify" /><Logo name="google-analytics" /></span>}>
            {FUNNEL.map((f, i) => {
              const a = 0.5 + i * 0.35;
              const leak = i === 3 && t > 2.4 && t < 7.4;
              return (
                <div key={f.k} style={{ display: "grid", gridTemplateColumns: "236px 1fr 104px", alignItems: "center", gap: 18, height: 78, fontSize: 24 }}>
                  <span>{f.k}</span>
                  <span style={{ height: 22, borderRadius: 99, background: G.tint, overflow: "hidden" }}><span style={{ display: "block", height: "100%", width: `${f.w * on(t, a, 0.8)}%`, borderRadius: 99, background: leak ? "#dd6a4c" : G.brand }} /></span>
                  <span style={{ textAlign: "right", fontWeight: 500 }}>{Math.round(lerp(t, a, a + 0.9, 0, f.v) * (t > 7.35 ? on(t, 0) : 1)).toLocaleString("en-US")}</span>
                </div>
              );
            })}
            <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 12, fontSize: 24, color: G.red, ...show(t, 2.5) }}>
              <span style={{ width: 12, height: 12, borderRadius: 99, background: "#dd6a4c" }} />6 in 10 carts are left behind
            </div>
          </Window>
          <Ask t={t} at={3.5} click={click} who="lora" ask="Add a cart reminder email to the plan?" detail="It fixes your biggest leak first." after="Added. Clara starts today." button="Add it" done="Added" style={{ left: 62, width: 700, bottom: 46 }} />
          <Cursor t={t} x={694} y={626} click={click} />
        </>
      );
    }}
  </Stage>
);

/* ─── 2. Create: every draft is checked before you see it ──────────────────── */

const DRAFTS = [
  { who: "sophie", kind: "Article", text: "Cold brew for beginners", logo: "wordpress", live: "Published" },
  { who: "angie", kind: "Ad", text: "Better mornings, 15 seconds", logo: "meta-ads", live: "Running" },
  { who: "clara", kind: "Email", text: "Your coffee is still here", logo: "klaviyo", live: "Sent" },
] as const;
const CHECKS = ["Sounds like you", "Facts checked"];

export const HowCreate: React.FC = () => (
  <Stage>
    {(t) => {
      const clicks = [4.2, 4.9, 5.6];
      return (
        <>
          <Window who="lora" title="Ready for you" right="3 drafts">
            <div style={{ display: "grid", gap: 16 }}>
              {DRAFTS.map((d, i) => {
                const a = 0.4 + i * 0.4;
                return (
                  <div key={d.text} style={{ ...field, borderRadius: 18, padding: "20px 22px", height: 160, display: "grid", gridTemplateColumns: "58px 1fr 170px", columnGap: 18, alignItems: "center", ...show(t, a) }}>
                    <Face who={d.who} size={58} />
                    <span>
                      <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 19, color: G.ink3 }}><Logo name={d.logo} size={24} />{d.kind}</span>
                      <span style={{ display: "block", marginTop: 6, fontSize: 25, fontWeight: 500 }}>{d.text}</span>
                      <span style={{ display: "flex", gap: 10, marginTop: 12 }}>
                        {CHECKS.map((c, j) => <span key={c} style={show(t, a + 0.8 + j * 0.4, 6)}><Pill tone="ok" tick>{c}</Pill></span>)}
                      </span>
                    </span>
                    <Button t={t} click={clicks[i]} done={d.live} style={{ padding: 0 }}>Approve</Button>
                  </div>
                );
              })}
            </div>
          </Window>
          <Cursor t={t} x={836} y={212} click={clicks[0]} />
        </>
      );
    }}
  </Stage>
);

/* ─── 3. Improve: a grade for everything that ran, and what happens next ───── */

const GRADES = [
  { logo: "meta-ads", text: "Morning ritual video", g: "A", v: 3.4, unit: "x return", goal: "Goal 2.5x", next: "Spend 20% more", tone: "ok" },
  { logo: "klaviyo", text: "Cart reminder", g: "A", v: 41, unit: "% opened", goal: "Goal 35%", next: "Reuse the subject", tone: "ok" },
  { logo: "instagram", text: "Roast to order post", g: "B", v: 5.2, unit: "K reached", goal: "Goal 5K", next: "Post it again", tone: "grey" },
  { logo: "meta-ads", text: "Old holiday offer", g: "D", v: 0.4, unit: "x return", goal: "Goal 2.5x", next: "Stop it", tone: "red" },
] as const;

export const HowImprove: React.FC = () => (
  <Stage>
    {(t) => (
      <Window who="lora" title="How last week went" right="Every Monday" pad={0}>
        <div style={{ display: "grid", gridTemplateColumns: "96px 1fr 208px 220px", padding: "20px 28px 12px", ...label }}>
          <span>Grade</span><span>What ran</span><span>Result</span><span>Next</span>
        </div>
        {GRADES.map((r, i) => {
          const a = 0.5 + i * 0.45;
          const c = { ok: [G.ok, G.acc], grey: [G.tint, G.ink2], red: ["#fdeae6", G.red] }[r.tone];
          return (
            <div key={r.text} style={{ display: "grid", gridTemplateColumns: "96px 1fr 208px 220px", alignItems: "center", height: 138, padding: "0 28px", borderTop: `1.5px solid ${G.line}` }}>
              <span style={{ width: 66, height: 66, borderRadius: 20, background: on(t, a + 0.5) > 0.4 ? c[0] : G.tint, color: c[1], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 600 }}>
                <span style={{ opacity: on(t, a + 0.5, 0.25) }}>{r.g}</span>
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, fontWeight: 500 }}><Logo name={r.logo} size={30} />{r.text}</span>
              <span style={show(t, a)}><span style={{ display: "block", fontSize: 24, whiteSpace: "nowrap" }}>{lerp(t, a, a + 0.8, 0, r.v).toFixed(r.v % 1 ? 1 : 0)}{r.unit}</span><span style={{ fontSize: 18, color: G.ink3 }}>{r.goal}</span></span>
              <span style={show(t, 2.9 + i * 0.4)}><Pill tone={r.tone} style={{ fontSize: 19 }}>{r.next}</Pill></span>
            </div>
          );
        })}
      </Window>
    )}
  </Stage>
);

/* ─── 4. Schedule: a day of checks; one finds a problem and asks ───────────── */

const DAY = [
  { at: "6:00 AM", text: "Check the ads", who: "angie", out: "All good" },
  { at: "8:00 AM", text: "Send your morning brief", who: "lora", out: "Sent" },
  { at: "12:00 PM", text: "Check Google rankings", who: "sophie", out: "Up 2 places" },
  { at: "2:00 PM", text: "Check the ads again", who: "angie", out: "Cost up 24%" },
] as const;

export const HowSchedule: React.FC = () => (
  <Stage>
    {(t) => {
      const click = 5.4;
      return (
        <>
          <Window who="lora" title="Today" right={<span style={{ fontFamily: mono }}>{t < 0.5 || t > 7.7 ? "5:59 AM" : DAY[Math.min(3, Math.floor((t - 0.5) / 0.75))].at}</span>}>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 152, top: 48, width: 3, height: 288, borderRadius: 9, background: G.line }} />
              <span style={{ position: "absolute", left: 152, top: 48, width: 3, height: 288 * lerp(t, 0.6, 3, 0, 1) * (t > 7.35 ? on(t, 0) : 1), borderRadius: 9, background: G.brand }} />
              {DAY.map((d, i) => {
                const a = 0.6 + i * 0.75;
                const bad = i === 3;
                return (
                  <div key={d.at} style={{ display: "grid", gridTemplateColumns: "126px 56px 1fr auto", alignItems: "center", height: 96, columnGap: 0 }}>
                    <span style={{ fontFamily: mono, fontSize: 20, color: G.ink2 }}>{d.at}</span>
                    <span style={{ position: "relative", width: 30, height: 30, marginLeft: 12, borderRadius: 99, background: is(t, a) ? (bad ? "#dd6a4c" : G.brand) : "#fff", border: `3px solid ${is(t, a) ? (bad ? "#dd6a4c" : G.brand) : G.line}`, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {is(t, a) && (bad ? <b style={{ fontSize: 18 }}>!</b> : <Tick size={16} />)}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 25 }}><Face who={d.who} size={46} />{d.text}</span>
                    {bad ? (
                      <Flip t={t} at={click + 0.2} start={a + 0.2} from={<Pill tone="red" style={{ fontSize: 19 }}>{d.out}</Pill>} to={<Pill tone="ok" tick style={{ fontSize: 19 }}>Fixed</Pill>} />
                    ) : (
                      <span style={show(t, a + 0.2, 6)}><Pill tone="ok" style={{ fontSize: 19 }}>{d.out}</Pill></span>
                    )}
                  </div>
                );
              })}
            </div>
          </Window>
          <Ask t={t} at={3.7} click={click} who="angie" ask="One ad got expensive. Move its money?" detail="$120 a day, to your two best ads." after="Done. Cost is back on target." style={{ left: 62, width: 700, bottom: 46 }} />
          <Cursor t={t} x={680} y={626} click={click} />
        </>
      );
    }}
  </Stage>
);
