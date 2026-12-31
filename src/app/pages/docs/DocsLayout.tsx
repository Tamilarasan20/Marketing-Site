import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import { DOCS_TABS, docsPage, type DocsTab } from "../../../docs";
import ScrollToTop from "../../components/ScrollToTop";
import { Mascot, SIGNUP_URL } from "../../components/site/ui";
import DocsArticle from "./DocsArticle";
import { Soon } from "./DocsBlocks";
import DocsHome from "./DocsHome";
import DocsSearch from "./DocsSearch";
import "../../../styles/docs.css";

const firstPage = (tab: DocsTab) => (tab.id === "guide" ? "/docs" : `/docs/${tab.groups[0]!.pages[0]!}`);

/** The docs have their own frame: the site's header and footer stay on the marketing pages. */
export default function DocsLayout() {
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const slug = pathname.replace(/^\/docs\/?/, "").replace(/\/$/, "");
  const page = docsPage(slug);
  const tab = page?.tab ?? DOCS_TABS[0]!;

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && event.target.closest("input,textarea,select,[contenteditable]");
      if ((event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) {
        event.preventDefault();
        setSearch(true);
      } else if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="lx docs" data-menu={menu || undefined}>
      <ScrollToTop />
      <a className="docs-skip" href="#docs-main">Skip to the page</a>
      <header className="docs-top">
        <div className="docs-brand">
          <a href="/" aria-label="Loraloop home"><img src="/logo.svg" alt="" width={28} height={28} /><b>Loraloop</b></a>
          <Link to="/docs">Docs</Link>
        </div>
        <nav className="docs-tabs" aria-label="Parts of the docs">
          {DOCS_TABS.map((t) => (
            <Link key={t.id} to={firstPage(t)} aria-current={t === tab ? "true" : undefined}>{t.title}{t.soon && <i title="Coming soon" />}</Link>
          ))}
        </nav>
        <div className="docs-actions">
          <button type="button" className="docs-find" onClick={() => setSearch(true)} aria-label="Search the docs"><Search aria-hidden="true" /><span>Search</span><kbd>⌘K</kbd></button>
          <button type="button" className="site-foot-theme docs-icon" aria-label="Switch between light and dark"><Sun aria-hidden="true" /><Moon aria-hidden="true" /></button>
          <a className="docs-open" href={SIGNUP_URL} data-ml-goal="signup_click">Get started</a>
          <button type="button" className="docs-icon docs-burger" aria-expanded={menu} aria-controls="docs-menu" aria-label={menu ? "Close the menu" : "Open the menu"} onClick={() => setMenu(!menu)}>{menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
        </div>
      </header>
      <div className="docs-frame">
        <aside className="docs-side" id="docs-menu">
          <nav className="docs-side-tabs" aria-label="Parts of the docs">
            {DOCS_TABS.map((t) => <Link key={t.id} to={firstPage(t)} aria-current={t === tab ? "true" : undefined}>{t.title}{t.soon && " (soon)"}</Link>)}
          </nav>
          <Pages tab={tab} slug={slug} />
        </aside>
        <main id="docs-main" className="docs-main">
          {slug ? <DocsArticle slug={slug} /> : <DocsHome />}
        </main>
      </div>
      {search && <DocsSearch onClose={() => setSearch(false)} />}
    </div>
  );
}

function Pages({ tab, slug }: { tab: DocsTab; slug: string }) {
  const nav = useRef<HTMLElement>(null);
  // Keep the open page in view without moving the page itself.
  useEffect(() => {
    const box = nav.current?.closest<HTMLElement>(".docs-side"), at = nav.current?.querySelector<HTMLElement>("[aria-current=page]");
    if (!box || !at) return;
    const top = at.getBoundingClientRect().top - box.getBoundingClientRect().top;
    if (top < 60 || top > box.clientHeight - 80) box.scrollTop += top - box.clientHeight / 3;
  }, [slug]);
  return (
    <nav ref={nav} aria-label={tab.title} data-faces={tab.faces || undefined}>
      {tab.id === "guide" && <NavLink className="docs-home-link" to="/docs" end>Docs home</NavLink>}
      {tab.groups.map((group) => (
        <details key={group.title} open>
          <summary>{!tab.faces && <Mascot name={group.who} />}<span>{group.title}</span>{tab.soon && <Soon />}<ChevronDown aria-hidden="true" /></summary>
          <ul>{group.pages.map((name) => <li key={name}><NavLink to={`/docs/${name}`}>{tab.faces && <Mascot name={docsPage(name)!.who} />}{docsPage(name)!.title}</NavLink></li>)}</ul>
        </details>
      ))}
    </nav>
  );
}
