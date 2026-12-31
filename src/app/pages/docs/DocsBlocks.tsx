import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, Check, Copy } from "lucide-react";
import type { Block } from "../../../docs";
import { readInline } from "../../../docs/markdown";
import { Mascot, type MascotName } from "../../components/site/ui";

export const Soon = () => <span className="docs-soon">Coming soon</span>;

/** A link inside the docs changes the page in place. Everything else is a normal link. */
export function DocsLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (/^\/docs(\/|#|$)/.test(href) && !href.endsWith(".md")) return <Link to={href} className={className}>{children}</Link>;
  return <a href={href} className={className} {...(/^https?:/.test(href) ? { target: "_blank", rel: "noopener" } : {})}>{children}</a>;
}

export const Text = ({ children }: { children: string }) => (
  <>
    {readInline(children).map((part, i) => {
      if (part.type === "link") return <DocsLink key={i} href={part.href}>{part.text}</DocsLink>;
      if (part.type === "bold") return <strong key={i}>{part.text}</strong>;
      if (part.type === "code") return <code key={i}>{part.text}</code>;
      return <Fragment key={i}>{part.text}</Fragment>;
    })}
  </>
);

export function CopyButton({ text, label = "Copy", className }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setDone(false), 1800);
    } catch { /* The browser said no: the text is on the page to select. */ }
  };
  return <button type="button" className={className} onClick={copy}>{done ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}<span aria-live="polite">{done ? "Copied" : label}</span></button>;
}

export function Ask({ who, text }: { who: string; text: string }) {
  return (
    <div className="docs-ask">
      <div><Mascot name={who.toLowerCase() as MascotName} /><span>Send to <b>{who}</b></span><CopyButton text={text} /></div>
      <p>{text}</p>
    </div>
  );
}

export function Cards({ cards }: { cards: { title: string; text: string; href: string; who?: MascotName }[] }) {
  return (
    <ul className="docs-cards">
      {cards.map((card) => (
        <li key={card.href}><DocsLink href={card.href}>{card.who && <Mascot name={card.who} />}<b>{card.title}<ArrowRight aria-hidden="true" /></b><span>{card.text}</span></DocsLink></li>
      ))}
    </ul>
  );
}

export function Shot({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  return <figure className="docs-shot"><div><img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding={eager ? "sync" : "async"} width={2160} height={1350} /></div></figure>;
}

export default function DocsBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading": {
            const Tag = block.level === 2 ? "h2" : "h3";
            return <Tag key={i} id={block.id}><a href={`#${block.id}`} aria-label={`Link to ${block.text}`}>#</a>{block.text}</Tag>;
          }
          case "text": return <p key={i}><Text>{block.text}</Text></p>;
          case "list": {
            const Tag = block.ordered ? "ol" : "ul";
            return <Tag key={i}>{block.items.map((item, n) => <li key={n}><div><Text>{item}</Text></div></li>)}</Tag>;
          }
          case "table":
            return (
              <div key={i} className="docs-table" tabIndex={0} role="region" aria-label="Table">
                <table>
                  <thead><tr>{block.head.map((cell, n) => <th key={n} scope="col"><Text>{cell}</Text></th>)}</tr></thead>
                  <tbody>{block.rows.map((row, r) => <tr key={r}>{row.map((cell, n) => <td key={n}><Text>{cell}</Text></td>)}</tr>)}</tbody>
                </table>
              </div>
            );
          case "code": return <div key={i} className="docs-code"><CopyButton text={block.text} /><pre tabIndex={0}><code translate="no">{block.text}</code></pre></div>;
          case "ask": return <Ask key={i} who={block.who} text={block.text} />;
          case "cards": return <Cards key={i} cards={block.cards} />;
          case "note": return <aside key={i} className="docs-note"><p><Text>{block.text}</Text></p></aside>;
          case "image": return <Shot key={i} src={block.src} alt={block.alt} eager={i < 3} />;
        }
      })}
    </>
  );
}
