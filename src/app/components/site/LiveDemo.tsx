import { useEffect, useRef } from "react";
import { liveDemoHtml, startLiveDemo } from "../../../lib/liveDemo";
import "../../../styles/live-demo.css";

const HTML = { __html: liveDemoHtml() };

/** The same sample window as on the home page (lib/liveDemo.ts). */
export function LiveDemo() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => startLiveDemo(root.current!), []);
  return <div ref={root} dangerouslySetInnerHTML={HTML} />;
}
