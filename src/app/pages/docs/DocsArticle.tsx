import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, FileText } from "lucide-react";
import { docsPage, neighbours, pageMarkdown, type DocsPage } from "../../../docs";
import { Mascot } from "../../components/site/ui";
import DocsBlocks, { CopyButton, DocsLink, Soon } from "./DocsBlocks";

export default function DocsArticle({ slug }: { slug: string }) {
  const page = docsPage(slug);
  useEffect(() => { document.title = page ? page.seoTitle : "Page not found | Loraloop Docs"; }, [page]);
  if (!page) {
    return (
      <article className="docs-article docs-missing">
        <Mascot name="remy" />
        <h1>This page is not here</h1>
        <p className="docs-lead">It may have moved. Search the docs, or start from the docs home.</p>
        <p><DocsLink href="/docs">Go to the docs home</DocsLink></p>
      </article>
    );
  }
  return <Article key={slug} page={page} />;
}

function Article({ page }: { page: DocsPage }) {
  const { before, after } = neighbours(page);
  const sections = useSections(page);
  return (
    <div className="docs-columns">
      <SectionBar {...sections} />
      <article className="docs-article">
        <p className="docs-label"><Mascot name={page.who} />{page.group.title}{page.soon && <Soon />}</p>
        <h1>{page.title}</h1>
        <p className="docs-lead">{page.description}</p>
        {page.soon && <aside className="docs-note docs-note-soon"><p><strong>Self-hosting is not available yet.</strong> This page describes the plan, so you can prepare. Details can change before it opens. Until then, use Loraloop in your browser: nothing to install.</p></aside>}
        <DocsBlocks blocks={page.blocks} />
        <nav className="docs-next" aria-label="More pages">
          {before && <DocsLink href={before.path}><small><ArrowLeft aria-hidden="true" />Before</small><b>{before.title}</b></DocsLink>}
          {after && <DocsLink href={after.path} className="docs-after"><small>Next<ArrowRight aria-hidden="true" /></small><b>{after.title}</b></DocsLink>}
        </nav>
        <p className="docs-help">Still stuck? <a href="/contact">Write to us</a>. We answer Monday to Friday.</p>
      </article>
      <aside className="docs-aside">
        <OnThisPage {...sections} />
        <CopyButton text={pageMarkdown(page)} label="Copy page for an AI" className="docs-copy-page" />
        <a className="docs-copy-page" href={`${page.path}.md`}><FileText aria-hidden="true" /><span>View as Markdown</span></a>
      </aside>
    </div>
  );
}

interface Sections {
  headings: DocsPage["headings"];
  /** The id of the section on screen, "" above the first one. */
  at: string;
}

function useSections(page: DocsPage): Sections {
  const headings = useMemo(() => page.headings.filter((h) => h.level === 2), [page]);
  const [at, setAt] = useState("");
  useEffect(() => {
    const onScroll = () => {
      let current = "";
      for (const { id } of headings) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 150) current = id;
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setAt(end && window.scrollY > 0 ? headings[headings.length - 1]?.id ?? "" : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [headings]);
  return { headings, at };
}

/** The sections on narrow screens: a bar under the header that names the current one and opens the list. */
function SectionBar({ headings, at }: Sections) {
  const box = useRef<HTMLDetailsElement>(null);
  if (headings.length < 2) return null;
  const now = headings.findIndex((h) => h.id === at);
  return (
    <details ref={box} className="docs-bar">
      <summary>
        <i style={{ "--part": `${((now + 1) / headings.length) * 100}%` } as CSSProperties} />
        <span>{now < 0 ? "On this page" : headings[now]!.text}</span>
        <ChevronDown aria-hidden="true" />
      </summary>
      <ul>{headings.map((h) => <li key={h.id}><a href={`#${h.id}`} aria-current={h.id === at ? "true" : undefined} onClick={() => { if (box.current) box.current.open = false; }}>{h.text}</a></li>)}</ul>
    </details>
  );
}

function OnThisPage({ headings, at }: Sections) {
  if (headings.length < 2) return null;
  return (
    <nav aria-label="On this page">
      <p>On this page</p>
      <ul>{headings.map((h) => <li key={h.id}><a href={`#${h.id}`} aria-current={h.id === at ? "true" : undefined}>{h.text}</a></li>)}</ul>
    </nav>
  );
}
