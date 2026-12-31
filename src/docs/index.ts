import { blockText, plain, questions, readBlocks, toMarkdown, type Block } from "./markdown";
import type { MascotName } from "../app/components/site/ui";
import { DOCS_TABS, type DocsGroup, type DocsTab } from "./nav";
import { SOURCES } from "./sources";

export interface DocsPage {
  slug: string;
  path: string;
  title: string;
  /** For search results and the browser tab. It names Loraloop, which the short title does not. */
  seoTitle: string;
  description: string;
  soon: boolean;
  tab: DocsTab;
  group: DocsGroup;
  /** The teammate on the page: "who:" in the title block, or the one of the group. */
  who: MascotName;
  blocks: Block[];
  headings: { id: string; text: string; level: 2 | 3 }[];
  faq: { q: string; a: string }[];
}

function readPage(slug: string, tab: DocsTab, group: DocsGroup): DocsPage {
  const source = SOURCES[slug];
  const parts = source === undefined ? null : /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);
  if (!parts) throw new Error(`Docs page "${slug}" has no file, or its file has no title block`);
  const meta = Object.fromEntries(parts[1]!.split("\n").map((line) => [line.slice(0, line.indexOf(":")), line.slice(line.indexOf(":") + 1).trim()]));
  if (!meta.title || !meta.description) throw new Error(`Docs page "${slug}" needs a title and a description`);
  const blocks = readBlocks(parts[2]!);
  return {
    slug,
    path: `/docs/${slug}`,
    title: meta.title,
    seoTitle: (meta.seo ?? meta.title).includes("Loraloop") ? meta.seo ?? meta.title : `${meta.seo ?? meta.title} | Loraloop`,
    description: meta.description,
    soon: Boolean(tab.soon),
    tab,
    group,
    who: (meta.who as MascotName | undefined) ?? group.who,
    blocks,
    headings: blocks.flatMap((b) => (b.type === "heading" ? [{ id: b.id, text: b.text, level: b.level }] : [])),
    faq: questions(blocks),
  };
}

export const DOCS_PAGES: DocsPage[] = DOCS_TABS.flatMap((tab) => tab.groups.flatMap((group) => group.pages.map((slug) => readPage(slug, tab, group))));
const BY_SLUG = new Map(DOCS_PAGES.map((page) => [page.slug, page]));
export const docsPage = (slug: string) => BY_SLUG.get(slug);

/** The pages before and after, within the same tab. */
export function neighbours(page: DocsPage): { before?: DocsPage; after?: DocsPage } {
  const pages = DOCS_PAGES.filter((other) => other.tab === page.tab);
  const at = pages.indexOf(page);
  return { before: pages[at - 1], after: pages[at + 1] };
}

const SITE = "https://loraloop.com";

export const pageMarkdown = (page: DocsPage) =>
  [`# ${page.title}${page.soon ? " (coming soon)" : ""}`, `> ${page.description}`, `Source: ${SITE}${page.path}`, page.soon && "This feature is not available yet. The page describes the plan.", toMarkdown(page.blocks, SITE)].filter(Boolean).join("\n\n");

export interface SearchHit {
  page: DocsPage;
  heading?: { id: string; text: string };
  text: string;
}

/** Each page is split at its headings, so a hit opens at the right place. */
const PARTS = DOCS_PAGES.flatMap((page) => {
  const parts: { page: DocsPage; heading?: { id: string; text: string }; text: string }[] = [{ page, text: page.description }];
  for (const block of page.blocks) {
    if (block.type === "heading") parts.push({ page, heading: block, text: "" });
    else parts[parts.length - 1]!.text += ` ${blockText(block)}`;
  }
  return parts;
});

export function searchDocs(query: string, limit = 8): SearchHit[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const scored = PARTS.map((part) => {
    const title = part.page.title.toLowerCase(), heading = part.heading?.text.toLowerCase() ?? "", text = part.text.toLowerCase();
    let score = 0;
    for (const word of words) {
      const points = (title.includes(word) ? (part.heading ? 3 : 9) : 0) + (heading.includes(word) ? 6 : 0) + (text.includes(word) ? 1 : 0);
      if (!points) return { part, score: 0 };
      score += points;
    }
    return { part, score };
  });
  const seen = new Map<DocsPage, number>();
  return scored.filter((s) => s.score).sort((a, b) => b.score - a.score).flatMap(({ part }) => {
    const count = seen.get(part.page) ?? 0;
    if (count >= 2) return [];
    seen.set(part.page, count + 1);
    const found = part.text.toLowerCase().indexOf(words[0]!);
    const at = found > 40 ? part.text.indexOf(" ", found - 40) + 1 : 0;
    return [{ page: part.page, heading: part.heading, text: plain(part.text.slice(at, at + 130).trim()) }];
  }).slice(0, limit);
}

export { DOCS_TABS };
export type { Block, DocsGroup, DocsTab };
