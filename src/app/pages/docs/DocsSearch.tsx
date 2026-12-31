import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { Search } from "lucide-react";
import { docsPage, searchDocs, type SearchHit } from "../../../docs";
import { Mascot } from "../../components/site/ui";

const OFTEN: SearchHit[] = ["quick-start", "approvals", "ai-answers", "posts", "plans-and-credits", "fix-a-problem"].map((slug) => ({ page: docsPage(slug)!, text: docsPage(slug)!.description }));

export default function DocsSearch({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const hits = useMemo(() => (query.trim() ? searchDocs(query) : OFTEN), [query]);

  useEffect(() => { dialog.current?.showModal(); }, []);
  useEffect(() => { dialog.current?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" }); }, [at]);

  const open = (hit: SearchHit | undefined) => {
    if (!hit) return;
    dialog.current?.close();
    navigate(hit.page.path + (hit.heading ? `#${hit.heading.id}` : ""));
  };

  return (
    <dialog ref={dialog} className="docs-search" aria-label="Search the docs" onClose={onClose} onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div>
        <label>
          <Search aria-hidden="true" />
          <input
            autoFocus
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls="docs-hits"
            aria-activedescendant={hits.length ? `docs-hit-${at}` : undefined}
            aria-label="Search the docs"
            placeholder="What do you want to do?"
            value={query}
            onChange={(event) => { setQuery(event.target.value); setAt(0); }}
            onKeyDown={(event) => {
              const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
              if (step && hits.length) { event.preventDefault(); setAt((at + step + hits.length) % hits.length); }
              else if (event.key === "Enter") { event.preventDefault(); open(hits[at]); }
            }}
          />
          <kbd>esc</kbd>
        </label>
        {!query.trim() && <p>Read often</p>}
        <ul id="docs-hits" role="listbox" aria-label="Pages">
          {hits.map((hit, i) => (
            <li key={`${hit.page.slug}#${hit.heading?.id ?? ""}`} id={`docs-hit-${i}`} role="option" aria-selected={i === at} onMouseMove={() => setAt(i)} onClick={() => open(hit)}>
              <Mascot name={hit.page.group.who} />
              <span><b>{hit.page.title}{hit.heading && <i>{hit.heading.text}</i>}{hit.page.soon && <em className="docs-soon">Coming soon</em>}</b><small>{hit.text}</small></span>
            </li>
          ))}
        </ul>
        {!hits.length && <p>Nothing found. Try one word, such as “credits” or “approve”.</p>}
      </div>
    </dialog>
  );
}
