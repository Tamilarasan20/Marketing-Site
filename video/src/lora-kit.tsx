import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { clamp, ease, mono, pop, prog, sans, useT } from "./kit";

/*
 * Shared pieces for the green product videos on the Lora page. Colours follow the Home 2 page.
 * Two canvas sizes with the same height, so a wide and a square video share a row. The page
 * crops wide videos to a square on phones, keeping the left side: put what matters there.
 * Every video is example data for a sample brand (Brewly) and starts and ends on the same
 * frame, so the loop has no visible seam.
 */

export const WIDE = { w: 1300, h: 800 };
export const SQUARE = { w: 800, h: 800 };
export const SECONDS = 8;
const OUT = 7.35;
/** Scene time of the first frame: the finished screen, so nobody scrolls onto an empty one. */
const START = 6.4;

export const G = {
  ink: "#0d1510",
  ink2: "#4d5a51",
  ink3: "#7d8a81",
  line: "#e1e9e3",
  tint: "#f1f6f2",
  wash: "#f7faf7",
  brand: "#14a148",
  acc: "#0d8138",
  ok: "#dff5e6",
  warn: "#8a4b00",
  warnBg: "#fff0d8",
  red: "#b93a22",
};

/** 0 → 1 at `a`, back to 0 when the loop resets. */
export const on = (t: number, a: number, dur = 0.45) => prog(t, a, dur) * (1 - prog(t, OUT, 0.4));
/** True from `a` until the loop resets. */
export const is = (t: number, a: number) => t >= a && t < OUT + 0.2;

export const show = (t: number, a: number, dist = 14): React.CSSProperties => {
  const p = prog(t, a, 0.5);
  return { opacity: on(t, a, 0.5), transform: `translateY(${(1 - p) * dist}px)` };
};

export const typed = (t: number, a: number, text: string, cps = 34) => text.slice(0, Math.max(0, Math.round((t - a) * cps)));

export const Logo: React.FC<{ name: string; size?: number; ext?: string; style?: React.CSSProperties }> = ({ name, size = 26, ext = "svg", style }) => (
  <Img src={staticFile(`home-2/logos/${name}.${ext}`)} style={{ width: size, height: size, objectFit: "contain", flexShrink: 0, ...style }} />
);

/** Brand logo on a white tile, as on the home page. */
export const LogoTile: React.FC<{ name: string; ext?: string; size?: number }> = ({ name, ext, size = 64 }) => (
  <span style={{ width: size, height: size, borderRadius: size * 0.26, background: "#fff", border: `1.5px solid ${G.line}`, boxShadow: "0 10px 22px -14px rgba(13,30,19,.35)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    <Logo name={name} ext={ext} size={size * 0.54} />
  </span>
);

export type Agent = "lora" | "angie" | "sophie" | "clara";
export const Face: React.FC<{ who: Agent; size?: number; style?: React.CSSProperties }> = ({ who, size = 40, style }) => (
  <Img src={staticFile(`agents/${who}.webp`)} style={{ width: size, height: size, borderRadius: 999, flexShrink: 0, ...style }} />
);

export const Spinner: React.FC<{ t: number; size?: number; style?: React.CSSProperties }> = ({ t, size = 22, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ transform: `rotate(${t * 400}deg)`, flexShrink: 0, ...style }}>
    <circle cx="12" cy="12" r="9" fill="none" stroke={G.line} strokeWidth="3" />
    <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke={G.brand} strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const Check: React.FC<{ size?: number; style?: React.CSSProperties }> = ({ size = 24, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0, ...style }}>
    <circle cx="12" cy="12" r="11" fill={G.brand} />
    <path d="M7.2 12.4l3.2 3.2 6.4-6.8" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Tick: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0 }}><path d="M2.5 8.6l3.6 3.6 7.4-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const label: React.CSSProperties = { fontFamily: mono, fontSize: 15, letterSpacing: "0.05em", textTransform: "uppercase", color: G.ink3 };
export const field: React.CSSProperties = { border: `1.5px solid ${G.line}`, borderRadius: 14, background: "#fff" };

export const Pill: React.FC<{ tone?: "ok" | "warn" | "grey" | "red"; tick?: boolean; children: React.ReactNode; style?: React.CSSProperties }> = ({ tone = "grey", tick, children, style }) => {
  const [bg, fg] = { ok: [G.ok, G.acc], warn: [G.warnBg, G.warn], grey: [G.tint, G.ink2], red: ["#fdeae6", G.red] }[tone];
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 7, whiteSpace: "nowrap", borderRadius: 9, padding: "5px 11px", fontSize: 17, fontWeight: 500, background: bg, color: fg, ...style }}>{tick && <Tick size={15} />}{children}</span>;
};

/** One pill that turns into another at `at`. */
export const Flip: React.FC<{ t: number; at: number; from: React.ReactNode; to: React.ReactNode; start?: number; style?: React.CSSProperties }> = ({ t, at, from, to, start = 0, style }) => (
  <span style={{ display: "inline-grid", alignItems: "center", ...style }}>
    <span style={{ gridArea: "1/1", opacity: t < at ? on(t, start, 0.3) : 0 }}>{from}</span>
    <span style={{ gridArea: "1/1", ...pop(t, at), opacity: t >= at ? on(t, at, 0.15) : 0 }}>{to}</span>
  </span>
);

export const Button: React.FC<{ t: number; click: number; children: React.ReactNode; done?: React.ReactNode; style?: React.CSSProperties }> = ({ t, click, children, done, style }) => {
  const pressed = t >= click && t < click + 0.16;
  const after = is(t, click + 0.16);
  return (
    <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 9, height: 52, padding: "0 24px", borderRadius: 13, fontSize: 20, fontWeight: 500, whiteSpace: "nowrap", background: after ? G.ok : G.ink, color: after ? G.acc : "#fff", transform: `scale(${pressed ? 0.94 : 1})`, ...style }}>
      {after ? <><Tick size={18} />{done ?? "Approved"}</> : children}
    </span>
  );
};

/** Cursor that glides in, presses at `click`, then leaves. */
export const Cursor: React.FC<{ t: number; x: number; y: number; click: number }> = ({ t, x, y, click }) => {
  const go = prog(t, click - 0.95, 0.8);
  const leave = prog(t, click + 0.75, 0.5);
  const ring = prog(t, click, 0.45);
  return (
    <>
      {t >= click && ring < 1 && <div style={{ position: "absolute", left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 99, border: `2.5px solid ${G.brand}`, opacity: 1 - ring, transform: `scale(${0.4 + ring})` }} />}
      <svg width="34" height="40" viewBox="0 0 26 30" style={{ position: "absolute", left: interpolate(go, [0, 1], [x + 190, x]), top: interpolate(go, [0, 1], [y + 210, y]), opacity: Math.min(go * 3, 1 - leave), transform: `scale(${t >= click && t < click + 0.16 ? 0.86 : 1})`, transformOrigin: "0 0", filter: "drop-shadow(0 4px 5px rgba(0,0,0,.25))" }}>
        <path d="M2 2 L2 24 L8 18.5 L12.5 28 L16.5 26.2 L12 17 L20 17 Z" fill={G.ink} stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </>
  );
};

export const Stage: React.FC<{ children: (t: number) => React.ReactNode }> = ({ children }) => {
  const t = (useT() + START) % SECONDS;
  return (
    <AbsoluteFill style={{ background: G.tint, fontFamily: sans, color: G.ink, fontSize: 21, letterSpacing: "-0.012em", fontVariantNumeric: "tabular-nums" }}>{children(t)}</AbsoluteFill>
  );
};

/** White app window that runs off the bottom edge. */
export const Window: React.FC<{ who: Agent; title: string; right?: React.ReactNode; children: React.ReactNode; pad?: number | string; style?: React.CSSProperties }> = ({ who, title, right, children, pad = 28, style }) => (
  <div style={{ position: "absolute", left: 36, right: 36, top: 20, bottom: -30, background: "#fff", border: `1.5px solid ${G.line}`, borderRadius: 26, overflow: "hidden", boxShadow: "0 30px 70px -44px rgba(13,30,19,.4)", ...style }}>
    <div style={{ height: 78, display: "flex", alignItems: "center", gap: 14, padding: "0 26px", borderBottom: `1.5px solid ${G.line}`, background: G.wash }}>
      <Face who={who} size={44} />
      <span style={{ fontSize: 22, fontWeight: 500 }}>{title}</span>
      <span style={{ marginLeft: "auto", color: G.ink3, fontSize: 18 }}>{right}</span>
    </div>
    <div style={{ position: "relative", padding: pad }}>{children}</div>
  </div>
);

/** Card that slides over the bottom of a window: who is asking, what, and the button. */
export const Ask: React.FC<{ t: number; at: number; click: number; who: Agent; ask: string; detail: string; after: string; button?: string; done?: string; style: React.CSSProperties }> = ({ t, at, click, who, ask, detail, after, button = "Approve", done = "Approved", style }) => {
  const p = prog(t, at, 0.5);
  return (
    <div style={{ position: "absolute", background: "#fff", border: `1.5px solid ${G.line}`, borderRadius: 22, padding: "20px 22px", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 30px 60px -26px rgba(13,30,19,.45)", opacity: on(t, at, 0.5), transform: `translateY(${(1 - p) * 34}px)`, ...style }}>
      <Face who={who} size={54} />
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: "block", fontSize: 21, fontWeight: 500, lineHeight: 1.25 }}>{ask}</span>
        <span style={{ display: "block", marginTop: 4, fontSize: 18, color: G.ink2 }}>{is(t, click + 0.16) ? after : detail}</span>
      </span>
      <Button t={t} click={click} done={done}>{button}</Button>
    </div>
  );
};

export const lerp = (t: number, a: number, b: number, from: number, to: number) => interpolate(t, [a, b], [from, to], { ...clamp, easing: ease });
