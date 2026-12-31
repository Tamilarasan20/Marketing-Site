import { lazy, Suspense } from "react";
import { Navigate, type RouteObject } from "react-router";
import { useAnalyticsPageviews } from "./hooks/useAnalyticsPageviews";
import Layout from "./components/Layout";
import Home, { Home1, Home2 } from "./pages/Home";
import { DESKTOP_AND_HOSTING } from "./data/features";

// Home is the primary landing route, so it stays in the initial bundle to
// avoid a load waterfall. Every other route is code-split into its own chunk
// and only fetched when the user navigates to it — this keeps the initial
// download small (blog data, tool widgets and their heavy deps no longer ship
// on first paint).
const Lora = lazy(() => import("./pages/Lora"));
const MarketIntelligence = lazy(() => import("./pages/MarketIntelligence"));
const Integrations = lazy(() => import("./pages/Integrations"));
const Integration = lazy(() => import("./pages/Integration"));
const OwnAi = lazy(() => import("./pages/OwnAi"));
const NewYear = lazy(() => import("./pages/NewYear"));
const Demo = lazy(() => import("./pages/Demo"));
const InteractiveDemo = lazy(() => import("./pages/InteractiveDemo"));
const Creators = lazy(() => import("./pages/Creators"));
const Aeo = lazy(() => import("./pages/GrowthPage").then((m) => ({ default: m.Aeo })));
const OrganicMarketing = lazy(() => import("./pages/GrowthPage").then((m) => ({ default: m.OrganicMarketing })));
const Ads = lazy(() => import("./pages/GrowthPage").then((m) => ({ default: m.Ads })));
const Seo = lazy(() => import("./pages/GrowthPage").then((m) => ({ default: m.Seo })));
const Email = lazy(() => import("./pages/GrowthPage").then((m) => ({ default: m.Email })));
const Enterprise = lazy(() => import("./pages/Enterprise"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Solution = lazy(() => import("./pages/Solution"));
const Solutions = lazy(() => import("./pages/Solutions"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetailWithAdditional"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Terms = lazy(() => import("./pages/Terms"));
const DataDeletion = lazy(() => import("./pages/DataDeletion"));
const ToolEmbed = lazy(() => import("./pages/ToolEmbed"));
const AllToolsPage = lazy(() => import("./pages/AllToolsPage"));
const Partners = lazy(() => import("./pages/Partners"));
const PartnerTerms = lazy(() => import("./pages/PartnerTerms"));
const NotFound = lazy(() => import("./pages/NotFound"));
const DocsLayout = lazy(() => import("./pages/docs/DocsLayout"));
const SegmentPage = lazy(() => import("./pages/SegmentPage"));
const AiMarketingLead = lazy(() => import("./pages/AiMarketingLead"));
const Compare = lazy(() => import("./pages/Compare"));
const CompareIndex = lazy(() => import("./pages/Compare").then((m) => ({ default: m.CompareIndex })));
const AuthorPage = lazy(() => import("./pages/AuthorPage"));
const FreeMetaAdsAudit = lazy(() => import("./pages/FreeMetaAdsAudit"));
const Download = lazy(() => import("./pages/Download"));
const Hosting = lazy(() => import("./pages/Hosting"));
// A docs page arrives as finished HTML. It stays on screen until its code has loaded.
const firstHtml = typeof document === "undefined" ? "" : document.getElementById("root")?.innerHTML ?? "";
const Prerendered = () => (location.pathname.startsWith("/docs") ? <div dangerouslySetInnerHTML={{ __html: firstHtml }} /> : null);
function Docs() {
  useAnalyticsPageviews();
  return <Suspense fallback={<Prerendered />}><DocsLayout /></Suspense>;
}
const ToHome = () => <Navigate to="/" replace />;

export const routes: RouteObject[] = [
  { path: "/docs/*", Component: Docs },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "home-1", Component: Home1 },
      { path: "home-2", Component: Home2 },
      { path: "lora", Component: Lora },
      { path: "market-intelligence", Component: MarketIntelligence },
      { path: "creators", Component: Creators },
      { path: "aeo", Component: Aeo },
      { path: "organic-marketing", Component: OrganicMarketing },
      { path: "integrations", Component: Integrations },
      { path: "integrations/:slug", Component: Integration },
      { path: "bring-your-own-ai", Component: OwnAi },
      { path: "new-year", Component: NewYear },
      { path: "enterprise", Component: Enterprise },
      { path: "demo", Component: Demo },
      { path: "interactive-demo", Component: InteractiveDemo },
      { path: "pricing", Component: Pricing },
      { path: "solution", Component: Solution },
      { path: "solutions", Component: Solutions },
      { path: "blog", Component: Blog },
      { path: "blog/:slug", Component: BlogDetail },
      { path: "tools", Component: AllToolsPage },
      { path: "tools/:slug", Component: ToolEmbed },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "privacy-policy", Component: PrivacyPolicy },
      { path: "terms", Component: Terms },
      { path: "data-deletion", Component: DataDeletion },
      { path: "partners", Component: Partners },
      { path: "partner-terms", Component: PartnerTerms },
      { path: "for-ecommerce", Component: SegmentPage },
      { path: "for-saas", Component: SegmentPage },
      { path: "for-agencies", Component: SegmentPage },
      { path: "for-media-buyers", Component: SegmentPage },
      { path: "for-marketing-teams", Component: SegmentPage },
      { path: "for-local-businesses", Component: SegmentPage },
      { path: "ai-marketing-lead", Component: AiMarketingLead },
      { path: "ai-seo-geo-strategist", Component: Seo },
      { path: "ai-email-marketer", Component: Email },
      { path: "ai-ads-manager", Component: Ads },
      { path: "compare", Component: CompareIndex },
      { path: "compare/:slug", Component: Compare },
      { path: "authors/:slug", Component: AuthorPage },
      { path: "free-meta-ads-audit", Component: FreeMetaAdsAudit },
      { path: "download", Component: DESKTOP_AND_HOSTING ? Download : ToHome },
      { path: "hosting", Component: DESKTOP_AND_HOSTING ? Hosting : ToHome },
      { path: "*", Component: NotFound },
    ],
  },
];
