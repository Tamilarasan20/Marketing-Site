import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "../components/site/sections";
import { Button, Container, Heading, Section, SIGNUP_URL } from "../components/site/ui";
import { DEMO_PAGE, formatTime, HOME_VIDEO } from "../data/homeVideo";

import "../../styles/demo.css";

/** /demo: the product video is the page, so Google can list it. prerender.mjs adds its VideoObject. */
export default function Demo() {
  const video = useRef<HTMLVideoElement>(null);
  const counted = useRef(false);
  const [time, setTime] = useState(0);
  const now = HOME_VIDEO.chapters.filter((c) => time >= c.start).length - 1;

  useEffect(() => {
    document.title = `${DEMO_PAGE.title} | Loraloop`;
    // Google's "key moments" open /demo?t=24.
    const from = /[?&]t=(\d+)/.exec(window.location.search);
    if (from && video.current) video.current.currentTime = Number(from[1]);
  }, []);

  const playFrom = (start: number) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = start;
    v.play().catch(() => {});
    v.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  const count = () => {
    if (counted.current) return;
    counted.current = true;
    (window as unknown as { minilytics?: (...args: unknown[]) => void }).minilytics?.("goal", "demo_video_play", { location: "demo" });
  };

  return (
    <div className="lx lx-green">
      <section aria-labelledby="demo-heading" className="pt-20 md:pt-28">
        <Container>
          <div className="dm-top">
            <Heading as="h1" id="demo-heading" lead={DEMO_PAGE.h1Lead} rest={DEMO_PAGE.h1Rest} />
            <video ref={video} controls playsInline preload="metadata" poster="/video/home.jpg" width={HOME_VIDEO.width} height={HOME_VIDEO.height} aria-label={HOME_VIDEO.title} onPlay={count} onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}>
              <source src="/video/home.webm" type="video/webm" />
              <source src="/video/home.mp4" type="video/mp4" />
            </video>
            <div className="dm-say">
              <p className="lx-lead">{DEMO_PAGE.lead}</p>
              <div className="flex flex-wrap gap-3">
                <Button href={SIGNUP_URL} arrow data-ml-goal="signup_click" data-ml-goal-location="demo_hero">Get started</Button>
                <Button to="/interactive-demo" variant="secondary">Try it yourself</Button>
                    <Button to="/pricing" variant="secondary">See pricing</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section aria-labelledby="demo-parts">
        <Heading id="demo-parts" className="max-w-[720px]" lead="What the demo shows," rest="step by step." />
        <ol className="dm-parts">
          {HOME_VIDEO.chapters.map((c, i) => (
            <li key={c.start} data-now={(time > 0 && i === now) || undefined}>
              <a href={`/demo?t=${c.start}`} onClick={(e) => { e.preventDefault(); playFrom(c.start); }}>
                <span className="lx-mono">{formatTime(c.start)}</span>
                <h3>{c.title}</h3>
              </a>
              <p>{c.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="mist" aria-labelledby="demo-next">
        <Heading id="demo-next" className="max-w-[720px]" lead="See it" rest="for your kind of business." />
        <ul className="dm-next">
          {DEMO_PAGE.links.map((l) => (
            <li key={l.href}><Link to={l.href}><b>{l.label}</b><small>{l.note}</small><ArrowRight aria-hidden="true" /></Link></li>
          ))}
        </ul>
      </Section>

      <CtaBand lead="Now try it" rest="with your own store." location="demo_cta" />
    </div>
  );
}
