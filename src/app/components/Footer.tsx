import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { AGENT_LOGOS, AI_FILES, COPYRIGHT, FOOTER_COLUMNS, languageLinks, LEGAL_LINKS, type SiteLink } from "../data/siteLinks";
import { language } from "../../i18n/site/text";
import { onSystemStatus } from "../../lib/systemStatus";
import "../../styles/site-footer.css";

function FooterLink({ label, to }: SiteLink): ReactNode {
  return to.startsWith("http") ? <a href={to} target="_blank" rel="noopener noreferrer">{label}</a> : <Link to={to}>{label}</Link>;
}

/** Stays empty until the check has answered, so the light is never a guess. */
function Status() {
  const [up, setUp] = useState<boolean>();
  useEffect(() => onSystemStatus(setUp), []);
  if (up === undefined) return null;
  return <span className="site-foot-status" data-up={up}>{up ? "All systems operational" : "Some systems are having problems"}</span>;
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
        <div className="site-foot-row">
          <nav className="site-foot-links" aria-label="Language">
            {languageLinks(pathname).map(({ label, tag, href }) => (
              <a key={tag} href={href} hrefLang={tag} lang={tag} translate="no" aria-current={tag === language.tag ? "true" : undefined}>{label}</a>
            ))}
          </nav>
          <button type="button" className="site-foot-theme" aria-label="Switch between light and dark">
            <span>Light</span>
            <span>Dark</span>
          </button>
        </div>
        <div className="site-foot-row">
          <div className="site-foot-links site-foot-files">
            <p><span>RSS</span><a href="/rss.xml">Blog</a></p>
            <p><span>For AI assistants</span>{AI_FILES.map((file) => <a key={file} href={`/${file}`} translate="no">{file}</a>)}</p>
          </div>
          <div className="site-foot-links">
            {LEGAL_LINKS.map((link) => <FooterLink key={link.to} {...link} />)}
          </div>
        </div>
        <div className="site-foot-end">
          <span>{COPYRIGHT}</span>
          <Status />
          <Link className="site-foot-agent" to="/integrations" data-ml-goal="footer_onboard_agent">
            <span>{AGENT_LOGOS.map((logo) => <img key={logo} src={logo} alt="" width={16} height={16} />)}</span>
            <b>Onboard your agent</b>
          </Link>
        </div>
      </div>
    </footer>
  );
}
