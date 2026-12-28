import type { ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { COPYRIGHT, FOOTER_COLUMNS, languageLinks, LEGAL_LINKS, type SiteLink } from "../data/siteLinks";
import { language } from "../../i18n/site/text";
import "../../styles/site-footer.css";

function FooterLink({ label, to }: SiteLink): ReactNode {
  return to.startsWith("http") ? <a href={to} target="_blank" rel="noopener noreferrer">{label}</a> : <Link to={to}>{label}</Link>;
}

/** The same footer as the standalone Home 2 page: links in data/siteLinks.ts, look in styles/site-footer.css. */
export default function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="site-foot">
      <div className="site-foot-in">
        <div className="site-foot-cols">
          <Link to="/" className="site-foot-brand">
            <img src="/home-2/favicon.svg" alt="" width={26} height={26} />
            Loraloop
          </Link>
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading}>
              <p>{column.heading}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}><FooterLink {...link} /></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <nav className="site-foot-languages" aria-label="Language">
          {languageLinks(pathname).map(({ label, tag, href }) => (
            <a key={tag} href={href} hrefLang={tag} lang={tag} translate="no" aria-current={tag === language.tag ? "true" : undefined}>{label}</a>
          ))}
        </nav>
        <div className="site-foot-legal">
          <span>{COPYRIGHT}</span>
          {LEGAL_LINKS.map((link) => <FooterLink key={link.to} {...link} />)}
          <button type="button" className="site-foot-theme" aria-label="Switch between light and dark">
            <span>Light</span>
            <span>Dark</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
