import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Check, FileText, Layers, Target, TrendingDown } from "lucide-react";
import { Button, Container, Heading, SIGNUP_URL } from "./ui";
import { segmentExtras } from "../../data/segmentExtras";
import type { Segment } from "../../data/segments";
import "../../../styles/buyer.css";

const offers = {
  shopify: {
    action: "Start with Shopify",
    next: "Connect Shopify and your ad account to find products worth promoting.",
    trust: "Read-only Shopify access. You approve ads before launch.",
    close: "Which products should you advertise this week?",
  },
  woocommerce: {
    action: "Start with WooCommerce",
    next: "Connect WooCommerce, Meta and Google to compare reported sales with paid orders.",
    trust: "No plugin needed. You can use read-only API keys.",
    close: "Check your ad reports against paid orders.",
  },
  performance: {
    action: "Review my ad accounts",
    next: "Connect Meta or Google Ads and set your target cost per acquisition.",
    trust: "Budget changes wait for approval by default. Ad spend is separate.",
    close: "Start with one ad account.",
  },
  agency: {
    action: "Set up my agency",
    next: "Create a workspace, connect one client’s accounts and review their first report.",
    trust: "Each client has separate accounts, brand rules and approvals.",
    close: "Start with one client.",
  },
};

export type Buyer = keyof typeof offers;

export function BuyerActions({ buyer, closing = false }: { buyer: Buyer; closing?: boolean }) {
  const offer = offers[buyer];
  const agency = buyer === "agency";
  // Ads are on every plan, so people who only run ads start on Starter; stores also need email and search.
  const { plan, price, size } = agency ? { plan: "scale", price: "Scale from $199/month", size: "5 seats · Unlimited brands · 2,000 credits" }
    : buyer === "performance" ? { plan: "starter", price: "Starter from $39/month", size: "1 seat · 3 brands · 200 credits" }
    : { plan: "pro", price: "Pro from $99/month", size: "2 seats · 5 brands · 700 credits" };
  const place = buyer + (closing ? "_closing" : "_hero");
  return (
    <div className="buyer-actions">
      <p className="buyer-price">
        <Link to={`/pricing#${plan}`} data-ml-goal="buyer_plan_click" data-ml-goal-location={place} data-ml-goal-plan={plan}>
          {price} <ArrowUpRight size={16} aria-hidden />
        </Link>
        <span>{size}</span>
      </p>
      <div className="flex flex-wrap gap-3">
        <Button href={SIGNUP_URL} arrow data-ml-goal="signup_click" data-ml-goal-location={place}>
          {offer.action}
        </Button>
        {closing ? <Button variant="secondary" to="/pricing">Compare plans</Button> :
          buyer === "performance" ? <Button variant="secondary" to="/free-meta-ads-audit" data-ml-goal="audit_click" data-ml-goal-location={place}>Meta ads audit</Button> :
          buyer === "agency" ? <Button variant="secondary" to="/pricing#pro" data-ml-goal="agency_pro_click">Up to 5 brands? See Pro</Button> :
          <Button variant="secondary" href="#steps" data-ml-goal="store_steps_click" data-ml-goal-location={place}>See setup steps</Button>}
      </div>
      <p className="buyer-trust"><Check size={16} aria-hidden />{closing ? offer.next : offer.trust}</p>
    </div>
  );
}

export function BuyerClose({ buyer }: { buyer: Buyer }) {
  return (
    <section className="buyer-close">
      <Container>
        <Heading lead={offers[buyer].close} />
        <BuyerActions buyer={buyer} closing />
      </Container>
    </section>
  );
}

export function ClientPreview({ segment, buyer }: { segment: Segment; buyer: "agency" | "performance" }) {
  const [selected, setSelected] = useState(0);
  const agency = buyer === "agency";
  const tabs = agency ? [1, 4, 0] : [0, 2, 3];
  const index = tabs[selected];
  const example = segmentExtras[segment.slug].examples[index];
  const Icon = agency ? [FileText, Check, Layers][selected] : [Target, TrendingDown, FileText][selected];
  return (
    <div className="buyer-preview">
      <div className="buyer-tools">
        <span><img src="/home-2/favicon.svg" width="22" height="22" alt="" />Loraloop</span>
        <small>Example data</small>
      </div>
      <div className="buyer-tabs" role="group" aria-label="Sample workflows">
        {tabs.map((job, i) => <button key={job} type="button" aria-pressed={selected === i}
          onClick={() => {
            setSelected(i);
            window.minilytics?.("goal", "workflow_preview", { audience: buyer, task: segment.jobs[job].tag });
          }}>{segment.jobs[job].tag}</button>)}
      </div>
      <div aria-live="polite">
        <div className="buyer-report">
          <h3><Icon size={19} aria-hidden />{example.head}</h3>
          <dl>{example.rows.map(row => <div key={row.k}><dt>{row.k}</dt><dd data-tone={row.tone}>{row.v}</dd></div>)}</dl>
        </div>
        <p>{segment.jobs[index].body}</p>
      </div>
    </div>
  );
}
