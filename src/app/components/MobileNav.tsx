import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import appLogo from "../../assets/loraloop-icon.svg";
import { DESKTOP_AND_HOSTING } from "../data/features";
import { segments } from "../data/segments";
import { PRODUCTS, SPECIALISTS } from "../data/siteLinks";

const RESOURCES = [
  { to: "/free-meta-ads-audit", label: "Meta ads audit" },
  { to: "/blog", label: "Blog" },
  { to: "/tools", label: "Free tools" },
  { to: "/compare", label: "Comparisons" },
  { to: "/pricing", label: "Pricing" },
];

const APP_LINKS = [
  { to: "/download", label: "Desktop app" },
  { to: "/hosting", label: "Hosted Loraloop" },
];

/** Phone header: white bar plus a full-height sheet with every menu as a plain list. */
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location]);
  // The sheet is hidden from 768px up, so close it there or the page stays scroll-locked with no way out.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const close = () => {
      if (wide.matches) setOpen(false);
    };
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const group = "font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.08em] text-[#8592a6]";
  const link = "block py-2.5 text-[17px] text-[#0b1b33]";

  return (
    <div className="md:hidden font-['Geist','Inter',sans-serif]">
      <div className="fixed inset-x-0 top-[var(--launch-banner-h,0px)] z-[60] flex h-14 items-center justify-between border-b border-[#e3e8ef] bg-white/95 px-4 backdrop-blur">
        <Link to="/" className="flex items-center gap-2">
          <img src={appLogo} alt="" className="size-7" />
          <span className="text-[18px] font-semibold tracking-[-0.03em] text-[#0b1b33]">Loraloop</span>
        </Link>
        <div className="flex items-center gap-2">
          <a
            href="https://app.loraloop.com/signup"
            data-ml-goal="signup_click"
            data-ml-goal-location="mobile_header"
            className={`rounded-[8px] px-3 py-1.5 text-[14px] font-medium text-white ${/^\/(lora|market-intelligence)/.test(location.pathname) ? "bg-[#111111]" : "bg-[#1f5eff]"}`}
          >
            Get started
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex size-9 items-center justify-center rounded-[8px] text-[#0b1b33]"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        hidden={!open}
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 top-[calc(var(--launch-banner-h,0px)+3.5rem)] z-[60] overflow-y-auto bg-white px-5 pb-10 pt-4"
      >
        <p className={group}>Product</p>
        <ul className="mb-6 mt-1">
          {PRODUCTS.map((p) => (
            <li key={p.label}>
              <Link to={p.to} onClick={() => setOpen(false)} className="flex items-center gap-3 py-2.5">
                <img src={p.img} alt="" width={44} height={44} className="size-11 shrink-0 rounded-[12px] object-contain" />
                <span>
                  <span className="block text-[17px] font-medium text-[#0b1b33]">{p.label}</span>
                  <span className="block text-[14px] leading-[1.4] text-[#55657d]">{p.note}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className={group}>On Lora's team</p>
        <ul className="mb-6 mt-1">
          {SPECIALISTS.map((p) => (
            <li key={p.label}>
              <Link to={p.to} className={link}>
                {p.label} <span className="text-[14px] text-[#55657d]">· {p.note}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className={group}>Solutions</p>
        <ul className="mb-6 mt-1">
          {segments.map((s) => (
            <li key={s.slug}>
              <Link to={s.slug} className={link}>{s.menuLabel}</Link>
            </li>
          ))}
        </ul>
        {DESKTOP_AND_HOSTING && (
          <>
        <p className={group}>Desktop & hosting</p>
        <ul className="mb-6 mt-1">
          {APP_LINKS.map((r) => (
            <li key={r.to}>
              <Link to={r.to} className={link}>{r.label}</Link>
            </li>
          ))}
        </ul>
          </>
        )}
        <p className={group}>Resources</p>
        <ul className="mb-8 mt-1">
          {RESOURCES.map((r) => (
            <li key={r.to}>
              <Link to={r.to} className={link}>{r.label}</Link>
            </li>
          ))}
        </ul>
        <a href="https://app.loraloop.com/signin" className="block rounded-[8px] border border-[#e3e8ef] py-3 text-center text-[16px] text-[#0b1b33]">
          Log in
        </a>
      </nav>
    </div>
  );
}
