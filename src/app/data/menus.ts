import { Building2, CreditCard, Download, LayoutGrid, MapPin, Megaphone, Server, ShoppingBag, Users, type LucideIcon } from "lucide-react";
import { DESKTOP_AND_HOSTING } from "./features";
import { segments } from "./segments";
import { CONNECT, RESOURCES, SOLUTION_JOBS, type Product } from "./siteLinks";

export type MenuKey = "product" | "solutions" | "resources" | "app";

export const SEGMENT_ICONS: Record<string, LucideIcon> = {
  "/for-ecommerce": ShoppingBag,
  "/for-saas": LayoutGrid,
  "/for-agencies": Users,
  "/for-media-buyers": Megaphone,
  "/for-marketing-teams": Building2,
  "/for-local-businesses": MapPin,
};

export interface MenuItem {
  to: string;
  label: string;
  note: string;
  icon?: LucideIcon;
  /** A logo, shown in place of the icon. */
  img?: string;
}
export interface MenuDef {
  key: MenuKey;
  label: string;
  heading: string;
  /** Optional row of characters above the items (Solutions). */
  jobs?: { heading: string; items: Product[] };
  items: MenuItem[];
  /** Optional second column of plain links (Resources). */
  links?: { heading: string; items: { to: string; label: string }[] }[];
  featured: { title: string; note: string; to: string }[];
  featuredLink: { to: string; label: string };
}

/** The header menus of every page. */
export const MENUS: MenuDef[] = [
  {
    key: "product",
    label: "Product",
    heading: "Products",
    items: [], // the products and the team
    featured: [
      { title: "Use your ChatGPT or Claude", note: "Connect the plan you already have, or add your own API key", to: "/bring-your-own-ai" },
      { title: "4,000+ integrations", note: "Shopify, Klaviyo, Meta, Google Ads and thousands more", to: "/integrations" },
    ],
    featuredLink: { to: "/solution", label: "See how the team works" },
  },
  {
    key: "solutions",
    label: "Solutions",
    heading: "By team",
    jobs: { heading: "By job", items: SOLUTION_JOBS },
    items: segments.map((seg) => ({ to: seg.slug, label: seg.menuLabel, note: seg.menuNote, icon: SEGMENT_ICONS[seg.slug] })),
    featured: [
      { title: "Free Meta ads audit", note: "Find wasted spend, tracking and creative problems in your account", to: "/free-meta-ads-audit" },
      { title: "Shopify and your AI", note: "Ask about sales and stock, then turn the answer into ads and emails", to: "/integrations/shopify" },
    ],
    featuredLink: { to: "/integrations/woocommerce", label: "WooCommerce and your AI" },
  },
  {
    key: "resources",
    label: "Resources",
    heading: "Connect your AI",
    items: CONNECT,
    links: [
      { heading: "Resources", items: RESOURCES.filter((l) => !/^\/(integrations\/shopify|enterprise)/.test(l.to)) },
      {
        heading: "Popular guides",
        items: [
          { to: "/blog/meta-ads-creative-testing-framework-2026", label: "Meta ads creative testing framework" },
          { to: "/blog/geo-vs-seo-2026", label: "GEO vs SEO in 2026" },
          { to: "/blog/best-ai-agents-meta-google-ads-ecommerce", label: "Best AI ads agents for online stores" },
          { to: "/blog/how-to-choose-ai-marketing-agent", label: "How to choose an AI marketing agent" },
        ],
      },
    ],
    featured: [
      { title: "Shopify and your AI", note: "Ask about sales and stock, then turn the answer into ads and emails", to: "/integrations/shopify" },
      { title: "Enterprise", note: "Many brands, one team, with spend limits and roles", to: "/enterprise" },
    ],
    featuredLink: { to: "/integrations", label: "See all integrations" },
  },
  ...(DESKTOP_AND_HOSTING ? [{
    key: "app" as const,
    label: "Desktop & hosting",
    heading: "Run Loraloop your way",
    items: [
      { to: "/download", label: "Desktop app", note: "For macOS, Windows and Linux", icon: Download },
      { to: "/hosting", label: "Hosted Loraloop", note: "Your own server, run by us", icon: Server },
      { to: "/pricing", label: "Plans and pricing", note: "Pick a plan and get started", icon: CreditCard },
    ],
    featured: [
      { title: "Works while you sleep", note: "A hosted server keeps schedules, ad checks and reports running", to: "/hosting" },
      { title: "Hosted or on your computer?", note: "Compare the two ways to run Loraloop", to: "/hosting#compare" },
    ],
    featuredLink: { to: "/pricing", label: "See pricing" },
  }] : []),
];
