import { Outlet, useLocation } from "react-router";
import { Suspense, useEffect } from "react";
import Header from "./Header";
import MobileNav from "./MobileNav";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import LaunchBanner from "./LaunchBanner";
import { useAnalyticsPageviews } from "../hooks/useAnalyticsPageviews";
import { mountAiPill, USE_APPS } from "../../lib/aiPill";
import { translate } from "../../i18n/site/text";

export default function Layout() {
  const location = useLocation();
  // The redesigned home page uses the warm light skin for header and footer;
  // every other route keeps the original look until it is redesigned.
  // v4: one header and one footer on every route.
  const chrome = "default" as const;
  useAnalyticsPageviews();

  // Blog articles bring their own pill (BlogDetail.tsx). The live demo, the audit form, the connect pages and the legal pages have none.
  useEffect(() => {
    if (/^\/(blog\/.|interactive-demo|for-agencies|for-media-buyers|pricing|free-meta-ads-audit|integrations|bring-your-own-ai|new-year|enterprise|privacy-policy|terms|data-deletion)/.test(location.pathname)) return;
    return mountAiPill({
      place: "site",
      label: translate("Use Loraloop in"),
      close: translate("Close"),
      question: translate("Help me connect Loraloop, an AI marketing tool, to this app. The guide is at https://loraloop.com/llms.txt. Show me the steps first and ask before you change anything."),
      apps: USE_APPS,
      copy: { label: translate("Copy"), done: translate("Copied") },
    });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <ScrollToTop />
      {!location.pathname.startsWith("/new-year") && <LaunchBanner />}
      <div className="hidden md:block">
        <Header variant={chrome} />
      </div>
      <MobileNav />
      <main className="flex-1">
        {/* key forces remount → restarts the page-enter animation on navigation */}
        <div key={location.pathname} className="page-enter">
          <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
