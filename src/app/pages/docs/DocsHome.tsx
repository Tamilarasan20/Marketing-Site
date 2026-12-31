import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { DOCS_DEVELOPERS, DOCS_HOME, DOCS_JOBS, DOCS_START, DOCS_TOPICS } from "../../../docs/home";
import { Mascot, type MascotName } from "../../components/site/ui";
import { Ask, Cards, DocsLink, Shot, Soon } from "./DocsBlocks";

const TEAM: MascotName[] = ["sam", "sophie", "lora", "elliot", "remy"];

export default function DocsHome() {
  useEffect(() => { document.title = DOCS_HOME.title; }, []);
  return (
    <div className="docs-home">
      <section className="docs-hero">
        <div className="docs-faces">{TEAM.map((name) => <Mascot key={name} name={name} />)}</div>
        <h1>{DOCS_HOME.h1}</h1>
        <p className="docs-lead">{DOCS_HOME.lead}</p>
        <div className="docs-hero-links">
          <DocsLink href="/docs/quick-start" className="docs-open">Start here</DocsLink>
          <DocsLink href="/docs/examples">See examples<ArrowRight aria-hidden="true" /></DocsLink>
        </div>
      </section>
      <Shot eager src="/docs/img/home.webp" alt="Loraloop with a chat open. Lora shows this week's sales, ad spend and cost per order, then a plan for next week that waits for approval." />
      <section>
        <h2>Three steps to your first result</h2>
        <ol className="docs-start">
          {DOCS_START.map((step) => <li key={step.href}><DocsLink href={step.href}><b>{step.title}</b><span>{step.text}</span></DocsLink></li>)}
        </ol>
      </section>
      <section>
        <h2>Copy a job that works</h2>
        <p>Paste one into Loraloop and change the details.</p>
        <div className="docs-jobs">
          {DOCS_JOBS.map((job) => <div key={job.who}><Ask who={job.who} text={job.text} /><DocsLink href={job.href}>{job.more}<ArrowRight aria-hidden="true" /></DocsLink></div>)}
        </div>
      </section>
      <section>
        <h2>Look something up</h2>
        <Cards cards={DOCS_TOPICS} />
      </section>
      <section>
        <h2>For developers and AI apps</h2>
        <ul className="docs-dev">
          {DOCS_DEVELOPERS.map((item) => <li key={item.id} id={item.id}><DocsLink href={item.href}><b>{item.title}</b><span>{item.text}</span><ArrowRight aria-hidden="true" /></DocsLink></li>)}
          <li><DocsLink href="/docs/self-host"><b>Self-host <Soon /></b><span>Run Loraloop on a computer you control.</span><ArrowRight aria-hidden="true" /></DocsLink></li>
        </ul>
      </section>
    </div>
  );
}
