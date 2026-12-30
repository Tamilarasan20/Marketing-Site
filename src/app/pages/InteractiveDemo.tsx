import { useEffect } from "react";
import { Link } from "react-router";
import { LIVE_DEMO } from "../data/liveDemo";
import { DEMO_PAGE } from "../data/homeVideo";
import { LiveDemo } from "../components/site/LiveDemo";
import { CtaBand } from "../components/site/sections";

export default function InteractiveDemo() {
  useEffect(() => {
    document.title = `${LIVE_DEMO.title} | Loraloop`;
  }, []);

  return (
    <div className="lx lx-green">
      <section aria-labelledby="live-demo-heading" className="ld-stage bd-dots">
        <h1 id="live-demo-heading">{LIVE_DEMO.h1}</h1>
        <p>{LIVE_DEMO.lead}</p>
        <LiveDemo />
      </section>
      <p className="ld-watch">Short on time? <Link to={DEMO_PAGE.path}>Watch the 86-second video</Link></p>
      <CtaBand lead="Now try it" rest="with your own store." location="live_demo_cta" />
    </div>
  );
}
