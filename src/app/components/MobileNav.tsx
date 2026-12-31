import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import appLogo from "../../assets/loraloop-icon.svg";
import { PRODUCTS, SPECIALISTS, type Product } from "../data/siteLinks";
import { MENUS, type MenuItem, type MenuKey } from "../data/menus";
import { FeaturedLink } from "./Header";
import { cn } from "./ui/utils";

const ROW = "flex min-h-14 w-full items-center justify-between text-left text-[18px] font-medium tracking-[-0.01em] text-[#0b1b33]";
const HEADING = "text-[14px] text-[#8592a6]";
const PLAIN = "flex min-h-11 items-center text-[16px] leading-[1.35] text-[#0b1b33]";

function Items({ items }: { items: MenuItem[] }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {items.map(({ to, label, note, icon: Icon, img }) => (
        <li key={to}>
          <Link to={to} className="flex items-center gap-3.5 py-2">
            {Icon ? (
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#f6f8fb] text-[#425166]" aria-hidden="true">
                <Icon className="size-[18px]" strokeWidth={1.7} />
              </span>
            ) : img?.startsWith("/home-2/logos/") || img?.endsWith("favicon.svg") ? (
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-white shadow-[0_0_0_1px_#e3e8ef]">
                <img src={img} alt="" width={24} height={24} className="size-6 object-contain" />
              </span>
            ) : (
              <img src={img} alt="" width={44} height={44} className="size-11 shrink-0 rounded-[12px] object-contain" />
            )}
            <span className="min-w-0">
              <span className="block text-[16px] font-medium text-[#0b1b33]">{label}</span>
              <span className="block text-[14px] leading-[1.4] text-[#55657d]">{note}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const Teammates = ({ items }: { items: Product[] }) => (
  <ul className="mt-2.5 grid grid-cols-4 gap-3">
    {items.map((p) => (
      <li key={p.label}>
        <Link to={p.to} className="block">
          <img src={p.img} alt="" width={44} height={44} className="size-12 object-contain" />
          <span className="mt-2 block text-[15px] font-medium leading-[1.25] text-[#0b1b33]">{p.label}</span>
          <span className="block text-[13.5px] leading-[1.35] text-[#55657d]">{p.note}</span>
        </Link>
      </li>
    ))}
  </ul>
);

/** Phone header: a bar plus a full-height sheet. The sheet has the desktop menus (data/menus.ts), one open at a time. */
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<MenuKey | null>("product");
  const sheet = useRef<HTMLElement>(null);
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

  const show = (key: MenuKey | null) => {
    setSection(key);
    // The menu that closes above would push the one that opens out of view.
    sheet.current?.scrollTo(0, 0);
  };
  const close = () => setOpen(false);

  return (
    <div className="md:hidden font-['Geist','Inter',sans-serif]" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="fixed inset-x-3 top-[calc(var(--launch-banner-h,0px)+0.5rem)] z-[61] flex h-14 items-center justify-between rounded-full border border-[#e3e8ef] bg-white/85 pl-4 pr-1.5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <Link to="/" className="flex items-center gap-2">
          <img src={appLogo} alt="" className="size-7" />
          <span className="text-[18px] font-semibold tracking-[-0.03em] text-[#0b1b33]">Loraloop</span>
        </Link>
        {/* Tablets have room for the menu names: each opens the sheet at its menu. */}
        <div className="ml-7 mr-auto hidden gap-5 sm:flex">
          {MENUS.map((m) => (
            <button
              key={m.key}
              type="button"
              aria-expanded={open && section === m.key}
              aria-controls="mobile-menu"
              onClick={() => {
                show(m.key);
                setOpen(!(open && section === m.key));
              }}
              className={cn("min-h-11 text-[15px] transition-colors hover:text-[#0b1b33]", open && section === m.key ? "text-[#0b1b33]" : "text-[#425166]")}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <a
            href="https://app.loraloop.com/signup"
            data-ml-goal="signup_click"
            data-ml-goal-location="mobile_header"
            className="flex min-h-10 items-center rounded-full bg-[#111111] px-4 text-[14.5px] font-medium text-white"
          >
            Get started
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => {
              if (!open) show("product");
              setOpen(!open);
            }}
            className="flex size-11 items-center justify-center rounded-full text-[#0b1b33]"
          >
            {open ? <X className="size-[22px]" /> : <Menu className="size-[22px]" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        ref={sheet}
        hidden={!open}
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 top-[var(--launch-banner-h,0px)] z-[60] flex flex-col overflow-y-auto overscroll-contain bg-white px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-[4.75rem]"
      >
        {MENUS.map((m) => {
          const on = section === m.key;
          return (
            <div key={m.key} className="border-b border-[#e3e8ef]">
              <button type="button" aria-expanded={on} aria-controls={`menu-${m.key}`} onClick={() => show(on ? null : m.key)} className={ROW}>
                {m.label}
                <ChevronDown className={cn("size-5 text-[#8592a6] transition-transform duration-200", on && "rotate-180")} strokeWidth={1.6} aria-hidden="true" />
              </button>
              <div id={`menu-${m.key}`} hidden={!on} className="pb-5 motion-safe:transition-opacity motion-safe:duration-200 starting:opacity-0">
                {m.jobs && (
                  <div className="mb-5">
                    <p className={HEADING}>{m.jobs.heading}</p>
                    <Teammates items={m.jobs.items} />
                  </div>
                )}
                {(m.links || m.jobs) && <p className={cn(HEADING, "mb-1")}>{m.heading}</p>}
                <Items items={m.key === "product" ? PRODUCTS : m.items} />
                {m.key === "product" && (
                  <>
                    <p className={cn(HEADING, "mt-3")}>On Lora's team</p>
                    <Teammates items={SPECIALISTS} />
                  </>
                )}
                {m.links?.map((group) => (
                  <div key={group.heading}>
                    <p className={cn(HEADING, "mt-4")}>{group.heading}</p>
                    <ul className={cn("mt-1 grid gap-x-4 sm:grid-cols-2", group.items.every((l) => l.label.length < 20) && "grid-cols-2")}>
                      {group.items.map((l) => (
                        <li key={l.to}>
                          <Link to={l.to} className={PLAIN}>{l.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="mt-4 rounded-[18px] bg-[#f6f8fb] px-4 pb-1.5 pt-3.5">
                  <p className={HEADING}>Featured</p>
                  {m.featured.map((f) => (
                    <FeaturedLink key={f.to} to={f.to} onClick={close} className="block border-b border-[#e3e8ef] py-2.5">
                      <span className="block text-[16px] font-medium text-[#0b1b33]">{f.title}</span>
                      <span className="block text-[14px] leading-[1.4] text-[#55657d]">{f.note}</span>
                    </FeaturedLink>
                  ))}
                  <Link to={m.featuredLink.to} className={cn(PLAIN, "gap-1.5 text-[15px] font-medium")}>
                    {m.featuredLink.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
        <Link to="/interactive-demo" className={ROW}>
          Demo
        </Link>
        <Link to="/pricing" data-ml-goal="pricing_view" className={cn(ROW, "mb-5 border-b border-[#e3e8ef]")}>
          Pricing
        </Link>
        <a href="https://app.loraloop.com/signin" className="mt-auto flex min-h-[50px] shrink-0 items-center justify-center rounded-[12px] border border-[#e3e8ef] text-[16px] font-medium text-[#0b1b33]">
          Log in
        </a>
      </nav>
    </div>
  );
}
