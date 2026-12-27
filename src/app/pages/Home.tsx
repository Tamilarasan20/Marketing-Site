import { useEffect } from "react";
import { useLocation } from "react-router";
import HomeV4 from "../components/site/HomeV4";
import config from "../../../home.config.json";
import { withoutLanguage } from "../../i18n/site/languages";

// Two home pages. home.config.json says which one "/" shows; each also has its own address.
// Home 1 (/home-1) is HomeV4. Home 2 (/home-2) is the standalone page in home-2/index.html.
const shellPath = typeof window === "undefined" ? "" : withoutLanguage(window.location.pathname);

export const Home1 = HomeV4;

/** Home 2 is not a React page, so arriving from another page needs a real page load. */
export function Home2() {
  const { pathname } = useLocation();
  // The server already answered this address with the React shell: loading again would loop.
  const missing = pathname === shellPath;
  useEffect(() => {
    if (!missing) window.location.reload();
  }, [missing]);
  return missing ? <HomeV4 /> : <div className="min-h-screen" aria-hidden="true" />;
}

export default config.home === 2 ? Home2 : Home1;
