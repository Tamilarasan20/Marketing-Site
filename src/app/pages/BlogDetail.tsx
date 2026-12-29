import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowLeft, Check, ChevronDown, Link as LinkIcon, X } from "lucide-react";
import imgLogos from "../../imports/BlogL2-1/808cf4a87ce2d856a11af393004688f1a9052950.png";
import imgLogos1 from "../../imports/BlogL2-1/6f9e851061034196060606283f0f5c6f664e7d42.png";
import imgLogos2 from "../../imports/BlogL2-1/72ee0c7d47bda910cca59fa484d03b9bb78885a3.png";
import imgLogos3 from "../../imports/BlogL2-1/d1c6a905b8b39c18046fbb8588b05eca44cfbfd5.png";
import imgLogos4 from "../../imports/BlogL2-1/c19b58cb0cef79f0c6f9f6c2d6119a3abcab1737.png";
import { getBlogSummary, getRelatedPosts, type BlogSummary } from "../data/blogList";
import type { BlogPost, ContentSection } from "../data/blogData";
import { getAuthor } from "../data/authors";
import { blogOffer, type TopicOffer } from "../data/offers";
import { getToolBySlug } from "../data/toolsData";
import { BlogThumbnail } from "../components/BlogThumbnail";
import { NextStep } from "../components/NextStep";
import { SIGNUP_URL } from "../components/site/ui";
import { isLateInArticle, mountAiPill } from "../../lib/aiPill";

const ASK_AI: { name: string; icon: string; url: (prompt: string) => string }[] = [
  { name: "ChatGPT", icon: imgLogos, url: (q) => `https://chatgpt.com/?q=${q}` },
  { name: "Claude", icon: imgLogos2, url: (q) => `https://claude.ai/new?q=${q}` },
  { name: "Perplexity", icon: imgLogos1, url: (q) => `https://www.perplexity.ai/search?q=${q}` },
  { name: "Grok", icon: imgLogos3, url: (q) => `https://grok.com/?q=${q}` },
  { name: "Gemini", icon: imgLogos4, url: (q) => `https://gemini.google.com/app?q=${q}` },
];

const SHARE: { name: string; path: string; url: (page: string, title: string) => string }[] = [
  {
    name: "LinkedIn",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452z",
    url: (page) => `https://www.linkedin.com/sharing/share-offsite/?url=${page}`,
  },
  {
    name: "X",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    url: (page, title) => `https://x.com/intent/tweet?url=${page}&text=${title}`,
  },
  {
    name: "Facebook",
    path: "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.174 2.097 15.943 2 14.643 2 11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z",
    url: (page) => `https://www.facebook.com/sharer/sharer.php?u=${page}`,
  },
];

const BODY = "font-['General_Sans',sans-serif]";
const HEAD = "font-['Satoshi',sans-serif]";
const MONO = "font-['Geist_Mono',ui-monospace,monospace]";
const LABEL = `${MONO} text-xs uppercase leading-[18px] tracking-[0.05em] text-[#737373]`;
const TEXT = `${BODY} text-[17px] leading-[1.75] text-[#404040]`;
const ROUND = "flex size-10 items-center justify-center rounded-full bg-[#f5f5f5] text-[#525252] transition-colors hover:bg-[#e5e5e5] hover:text-[#111111] lg:size-8";
const SOURCE_LINK = "underline decoration-[#a3a3a3] underline-offset-4 transition-colors hover:text-[#111111]";

const FAQ_ID = "faq";

function headingId(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

interface Entry { id: string; label: string }

/** "On this page", from the headings on the page, so every entry has a place to go. */
function getContents(content: ContentSection[]): Entry[] {
  return content.flatMap((section, i) => {
    if (section.type === "heading") return [{ id: headingId(section.text), label: section.text }];
    if (section.type === "faq" && content[i - 1]?.type !== "heading") return [{ id: FAQ_ID, label: "Frequently asked questions" }];
    return [];
  });
}

/** Scrolls without a route change, which would jump to the top of the page first. */
function goToSection(e: MouseEvent, id: string) {
  const el = document.getElementById(id);
  if (!el || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  el.scrollIntoView();
  window.history.replaceState(window.history.state, "", `#${id}`);
}

/** The section being read: the last heading that has passed under the header. */
function useActiveSection(contents: Entry[]): string | undefined {
  const [active, setActive] = useState(contents[0]?.id);
  const ids = contents.map((c) => c.id).join(" ");
  useEffect(() => {
    const headings = ids.split(" ").flatMap((id) => document.getElementById(id) ?? []);
    const read = () => setActive((headings.filter((el) => el.getBoundingClientRect().top < 180).pop() ?? headings[0])?.id);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [ids]);
  return active;
}

// Added to the page's scroll padding, which already clears the header.
const BELOW_BANNER = { scrollMarginTop: "var(--launch-banner-h, 0px)" };

function Figure({ caption, children }: { caption?: ReactNode; children: ReactNode }) {
  return (
    <figure className="my-8">
      <div className="overflow-hidden rounded-2xl bg-[#f5f5f5]">{children}</div>
      {caption && <figcaption className={`${BODY} mt-3 text-sm leading-[1.6] text-[#737373]`}>{caption}</figcaption>}
    </figure>
  );
}

function Table({ headers, rows, cell }: { headers: string[]; rows: string[][]; cell?: (text: string, column: number) => ReactNode }) {
  return (
    <div className="my-7 overflow-x-auto max-sm:-mx-4 max-sm:px-4">
      <table className={`${BODY} w-full min-w-[540px] border-collapse text-left text-[15px] leading-[1.6]`}>
        <thead>
          <tr className="border-b border-[#d4d4d4]">
            {headers.map((h, i) => (
              <th key={i} scope="col" className="py-3 pr-5 align-top font-semibold text-[#111111] last:pr-0">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-b border-[#ebebeb]">
              {row.map((text, c) => (
                <td key={c} className={`py-3 pr-5 align-top last:pr-0 ${c === 0 ? "font-medium text-[#111111]" : "text-[#525252]"}`}>{cell ? cell(text, c) : text}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderSection(section: ContentSection, index: number, offer: TopicOffer) {
  switch (section.type) {
    case "heading":
      return (
        <h2 key={index} id={headingId(section.text)} style={BELOW_BANNER} className={`${HEAD} mb-5 mt-14 text-2xl font-bold leading-[1.3] tracking-[-0.01em] text-[#111111] md:text-[28px]`}>
          {section.text}
        </h2>
      );
    case "subheading":
      return <h3 key={index} className={`${HEAD} mb-3 mt-9 text-xl font-bold leading-[1.4] tracking-[-0.01em] text-[#111111]`}>{section.text}</h3>;
    case "paragraph":
      return <p key={index} className={`${TEXT} my-5`}>{section.text}</p>;
    case "callout":
      return (
        <div key={index} className="my-7 rounded-2xl border border-[#e5e5e5] bg-[#fafafa] px-5 py-5 sm:px-6">
          <p className={`${BODY} text-[17px] font-medium leading-[1.7] text-[#111111]`}>{section.text}</p>
        </div>
      );
    case "list":
    case "numbered-list": {
      const List = section.type === "list" ? "ul" : "ol";
      return (
        <List key={index} className={`${TEXT} my-5 space-y-2 pl-6 marker:text-[#a3a3a3] ${section.type === "list" ? "list-disc" : "list-decimal"}`}>
          {section.items.map((item, i) => <li key={i} className="pl-1">{item}</li>)}
        </List>
      );
    }
    case "sources":
      return (
        <ul key={index} className={`${BODY} my-5 space-y-2.5 text-[15px] leading-[1.6] text-[#525252]`}>
          {section.items.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className={SOURCE_LINK}>{s.title}</a>
            </li>
          ))}
        </ul>
      );
    case "faq":
      return (
        <div key={index} id={FAQ_ID} style={BELOW_BANNER} className="my-5 border-t border-[#e5e5e5]">
          {section.items.map((item, i) => (
            <details key={i} className="group border-b border-[#e5e5e5]">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className={`${BODY} text-[17px] font-medium leading-[1.5] tracking-normal text-[#111111]`}>{item.q}</h3>
                <ChevronDown size={18} aria-hidden="true" className="mt-1 shrink-0 text-[#737373] transition-transform group-open:rotate-180" />
              </summary>
              <p className={`${BODY} pb-5 pr-8 text-base leading-[1.7] text-[#525252]`}>{item.a}</p>
            </details>
          ))}
        </div>
      );
    case "cta":
      return (
        <div key={index} className="mt-12">
          <NextStep offer={offer} place="blog_article" text={section.text} />
        </div>
      );
    case "video":
      return (
        <Figure key={index} caption={section.captionLink ? <a href={section.captionLink} target="_blank" rel="noopener noreferrer" className={SOURCE_LINK}>{section.caption}</a> : section.caption}>
          <video src={section.src} poster={section.poster} title={section.title} controls playsInline muted preload="none" className="block aspect-video h-auto w-full" />
        </Figure>
      );
    case "image":
      return (
        <Figure key={index} caption={section.captionLink ? <a href={section.captionLink} target="_blank" rel="noopener noreferrer nofollow" className={SOURCE_LINK}>{section.caption}</a> : section.caption}>
          <img src={section.src} alt={section.alt} width={section.width ?? 1200} height={section.height ?? 800} loading="lazy" decoding="async"
            referrerPolicy="no-referrer-when-downgrade" className="block aspect-[3/2] h-auto w-full object-cover" />
        </Figure>
      );
    case "youtube":
      return (
        <Figure key={index} caption={(
          <a href={`https://www.youtube.com/watch?v=${section.videoId}`} target="_blank" rel="noopener noreferrer" className={SOURCE_LINK}>
            {section.caption ?? `Video: ${section.title} (YouTube)`}
          </a>
        )}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${section.videoId}`}
            title={section.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="block aspect-video w-full"
          />
        </Figure>
      );
    case "table":
      return <Table key={index} headers={section.headers} rows={section.rows} />;
    case "checklist":
      return (
        <Table key={index} headers={section.headers} rows={section.rows} cell={(text, c) => {
          const answer = c > 0 ? text.toLowerCase() : "";
          if (answer === "yes") return <span className="inline-flex items-center gap-1.5 font-medium text-[#111111]"><Check className="size-4 text-[#059669]" aria-hidden="true" />Yes</span>;
          if (answer === "no") return <span className="inline-flex items-center gap-1.5 text-[#737373]"><X className="size-4" aria-hidden="true" />No</span>;
          return text;
        }} />
      );
    case "stats":
      return (
        <dl key={index} className="my-7 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-[#e5e5e5] py-6 md:grid-cols-3">
          {section.stats.map((s, i) => (
            <div key={i} className="flex flex-col-reverse justify-end">
              <dt className={`${BODY} mt-1 text-sm leading-[1.5] text-[#525252]`}>{s.label}</dt>
              <dd className={`${HEAD} text-2xl font-bold leading-tight text-[#111111]`}>{s.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "bars": {
      const max = Math.max(...section.bars.map((b) => b.value), 1);
      return (
        <figure key={index} className="my-7 rounded-2xl border border-[#e5e5e5] p-5">
          <figcaption className={`${HEAD} mb-4 text-base font-bold text-[#111111]`}>{section.title}</figcaption>
          <div className={`${BODY} flex flex-col gap-3 text-sm`}>
            {section.bars.map((b, i) => (
              <div key={i}>
                <div className={`mb-1 flex items-baseline justify-between gap-3 ${b.highlight ? "font-semibold text-[#111111]" : "text-[#525252]"}`}>
                  <span>{b.label}</span>
                  <span>{b.display}</span>
                </div>
                <div className="h-2 rounded-full bg-[#f0f0f0]">
                  <div className={`h-2 rounded-full ${b.highlight ? "bg-[var(--solid,#111111)]" : "bg-[#a3a3a3]"}`} style={{ width: `${Math.max(4, (b.value / max) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
          {section.note && <p className={`${BODY} mt-4 text-xs leading-[1.6] text-[#737373]`}>{section.note}</p>}
        </figure>
      );
    }
    default:
      return null;
  }
}

function ArticleCard({ article }: { article: BlogSummary }) {
  return (
    <Link to={`/blog/${article.slug}`} className="group flex gap-4 sm:flex-col">
      <div className="aspect-[4/3] w-[116px] shrink-0 self-start overflow-hidden rounded-xl sm:aspect-[16/9] sm:w-full sm:rounded-2xl">
        <BlogThumbnail src={article.hero?.card} alt={article.hero?.alt} category={article.category} />
      </div>
      <div className="min-w-0">
        <h3 className={`${BODY} line-clamp-3 text-base font-medium leading-[1.4] tracking-[-0.01em] text-[#111111] underline-offset-4 group-hover:underline sm:text-lg`}>{article.title}</h3>
        <p className={`${BODY} mt-2 line-clamp-2 text-sm leading-[1.55] text-[#737373] max-sm:hidden`}>{article.description}</p>
        <p className={`${BODY} mt-2 text-sm text-[#737373]`}>{article.date}</p>
      </div>
    </Link>
  );
}

function Article({ post }: { post: BlogPost }) {
  const [copied, setCopied] = useState(false);
  const [late, setLate] = useState(false);
  const { hero, readTime } = getBlogSummary(post.slug)!;
  const author = getAuthor(post.author);
  const offer = blogOffer(post.slug);
  const contents = getContents(post.content);
  const active = useActiveSection(contents);
  const sideNav = useRef<HTMLElement>(null);
  const relatedTools = (post.relatedTools ?? []).flatMap((slug) => getToolBySlug(slug) ?? []);
  const page = encodeURIComponent(typeof window === "undefined" ? "" : window.location.origin + window.location.pathname);

  // A long list scrolls by itself, so the section being read stays in view.
  useEffect(() => {
    const nav = sideNav.current;
    const link = nav?.querySelector<HTMLElement>("[aria-current]");
    if (nav && link) nav.scrollTop = link.offsetTop - nav.clientHeight / 2;
  }, [active]);

  useEffect(() => { document.title = `${post.seoTitle || post.title} | Loraloop`; }, [post]);

  useEffect(() => {
    const read = () => setLate(isLateInArticle());
    read();
    window.addEventListener("scroll", read, { passive: true });
    const removePill = mountAiPill({
      place: "blog",
      label: "Read it in",
      close: "Close",
      question: `Read this article and summarize it for me: https://loraloop.com/blog/${post.slug}`,
      apps: ["ChatGPT", "Claude", "Grok", "Muse", "Manus", "Kimi"],
      hidden: () => window.innerWidth < 1024 && isLateInArticle(),
    });
    return () => {
      window.removeEventListener("scroll", read);
      removePill();
    };
  }, [post.slug]);

  function copyLink() {
    navigator.clipboard?.writeText(decodeURIComponent(page));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const contentsList = (
    <ul className="border-l border-[#e5e5e5]">
      {contents.map(({ id, label }) => (
        <li key={id}>
          <a href={`#${id}`} onClick={(e) => goToSection(e, id)} aria-current={id === active ? "location" : undefined}
            className={`${BODY} -ml-px block border-l py-1.5 pl-4 text-sm leading-[1.5] transition-colors ${id === active ? "border-[#111111] text-[#111111]" : "border-transparent text-[#737373] hover:text-[#111111]"}`}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );

  const share = (
    <div className="flex items-center justify-between gap-3 lg:block">
      <p className={LABEL}>Share this article</p>
      <div className="flex gap-2 lg:mt-3">
        {SHARE.map((s) => (
          <a key={s.name} href={s.url(page, encodeURIComponent(post.title))} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${s.name}`} title={`Share on ${s.name}`} className={ROUND}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-3.5"><path d={s.path} /></svg>
          </a>
        ))}
        <button type="button" onClick={copyLink} aria-label={copied ? "Link copied" : "Copy link"} title={copied ? "Link copied" : "Copy link"} className={ROUND}>
          {copied ? <Check size={14} aria-hidden="true" /> : <LinkIcon size={14} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-white pb-10 pt-24 md:pt-36">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <header className="border-b border-[#e5e5e5] pb-8 md:pb-11">
          <Link to="/blog" className={`${BODY} group inline-flex items-center gap-2.5 py-1 text-base text-[#525252] transition-colors hover:text-[#111111]`}>
            <span className="flex size-5 items-center justify-center rounded-full bg-[var(--solid,#111111)] text-[var(--on-solid,#ffffff)]"><ArrowLeft size={12} strokeWidth={2.5} aria-hidden="true" /></span>
            All articles
          </Link>
          <p className={`${LABEL} mt-7 flex flex-wrap gap-x-2.5 gap-y-1 md:mt-10`}>
            <span className="text-[#111111]">{post.category}</span>
            <span aria-hidden="true" className="text-[#a3a3a3]">/</span>
            <span>{post.date}</span>
            {post.updated && post.updated !== post.date && (
              <>
                <span aria-hidden="true" className="text-[#a3a3a3]">/</span>
                <span>Updated {post.updated}</span>
              </>
            )}
          </p>
          <h1 className={`${HEAD} mt-4 max-w-[860px] text-[32px] font-bold leading-[1.12] tracking-[-0.02em] text-[#111111] md:text-[44px]`}>{post.title}</h1>
          <p className={`${BODY} mt-4 max-w-[720px] text-[17px] leading-[1.6] text-[#525252] md:text-lg`}>{post.description}</p>
          <p className={`${LABEL} mt-5`}>{readTime} minutes read</p>
        </header>

        <div className="grid gap-8 pt-7 md:pt-10 lg:grid-cols-[192px_minmax(0,1fr)_212px] lg:gap-10 xl:gap-16">
          {/* Who wrote it, sharing, and the AI apps */}
          <div>
            <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:gap-6">
              <Link to={`/authors/${author.slug}`} rel="author" className="group flex items-center gap-3">
                <img src={author.image ?? "/logo.svg"} alt="" width={44} height={44} className="size-11 shrink-0 rounded-full border border-[#e5e5e5] bg-white object-cover" />
                <span className={`${BODY} text-sm leading-[1.5]`}>
                  <span className="block font-medium text-[#111111] underline-offset-4 group-hover:underline">{author.name}</span>
                  <span className="block text-[#737373]">{author.type === "Person" ? author.role : "Marketing team"}</span>
                </span>
              </Link>
              <div className="max-lg:hidden">{share}</div>
              {/* Phones and tablets have the pill for this */}
              <div className="max-lg:hidden">
                <p className={LABEL}>Ask AI about it</p>
                <div className="mt-3 flex gap-2">
                  {ASK_AI.map((ai) => (
                    <a key={ai.name} href={ai.url(encodeURIComponent("Summarize this article for me: ") + page)} target="_blank" rel="noopener noreferrer" aria-label={`Summarize with ${ai.name}`} title={`Summarize with ${ai.name}`} className={ROUND}>
                      <img src={ai.icon} alt="" loading="lazy" decoding="async" className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* The article */}
          <div className="min-w-0">
            {hero && <img src={hero.src} alt={hero.alt} fetchPriority="high" decoding="async" className="mb-8 block aspect-[16/9] w-full rounded-[20px] bg-[#f5f5f5] object-cover md:rounded-3xl" />}

            {/* Phones and tablets: beside the article there is no room for it */}
            <details className="group mb-6 rounded-2xl border border-[#e5e5e5] lg:hidden">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 [&::-webkit-details-marker]:hidden">
                <span className={LABEL}>On this page</span>
                <ChevronDown size={18} aria-hidden="true" className="text-[#737373] transition-transform group-open:rotate-180" />
              </summary>
              <nav aria-label="On this page" className="px-4 pb-4">{contentsList}</nav>
            </details>

            <article className="[&>:first-child]:mt-0">
              {post.content.map((section, index) => renderSection(section, index, offer))}
              {!post.content.some((s) => s.type === "cta") && <div className="mt-12"><NextStep offer={offer} place="blog_article" /></div>}
            </article>

            <div className="mt-8 lg:hidden">{share}</div>

            {relatedTools.length > 0 && (
              <section aria-labelledby="free-tools" className="mt-14">
                <h2 id="free-tools" className={`${HEAD} text-2xl font-bold tracking-[-0.01em] text-[#111111]`}>Free tools for this topic</h2>
                <ul className="mt-5 border-t border-[#e5e5e5]">
                  {relatedTools.map((t) => (
                    <li key={t.slug} className="border-b border-[#e5e5e5]">
                      <Link to={`/tools/${t.slug}`} className={`${BODY} group block py-4`}>
                        <span className="block text-base font-medium text-[#111111] underline-offset-4 group-hover:underline">{t.name}</span>
                        <span className="mt-0.5 block text-sm leading-[1.55] text-[#737373]">{t.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="more-articles" className="mt-14">
              <h2 id="more-articles" className={`${HEAD} text-2xl font-bold tracking-[-0.01em] text-[#111111]`}>More articles to read</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-10">
                {getRelatedPosts(post, 4).map((article) => <ArticleCard key={article.id} article={article} />)}
              </div>
            </section>
          </div>

          {/* Beside the article on wide screens */}
          <div className="max-lg:hidden">
            <div className="sticky top-28 flex max-h-[calc(100dvh-8.5rem)] flex-col">
              <p className={`${LABEL} mb-3`}>On this page</p>
              <nav ref={sideNav} aria-label="On this page" className="relative min-h-0 overflow-y-auto [scrollbar-width:thin]">{contentsList}</nav>
              <div className="mt-7 shrink-0">
                <p className={`${BODY} text-[15px] font-medium leading-[1.45] text-[#111111]`}>{offer.title}</p>
                <a href={SIGNUP_URL} data-ml-goal="signup_click" data-ml-goal-location="blog_sidebar" data-ml-goal-topic={offer.topic}
                  className={`${BODY} mt-4 flex h-11 items-center justify-center rounded-full bg-[#111111] text-sm font-semibold text-white transition-colors hover:bg-[#333333]`}>
                  Start with Loraloop
                </a>
                <Link to="/pricing" className={`${BODY} mt-2 flex h-11 items-center justify-center rounded-full bg-[#f5f5f5] text-sm font-medium text-[#111111] transition-colors hover:bg-[#e5e5e5]`}>See pricing</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Phones and tablets: takes over from the "Read it in" pill later in the article and stops above the
            footer. Sticky, because the page-enter animation on a parent stops position: fixed from following the screen. */}
        <div className={`sticky bottom-4 z-40 mt-10 flex items-center justify-between gap-5 rounded-2xl bg-[rgba(0,0,0,0.88)] py-2.5 pl-5 pr-2.5 shadow-xl backdrop-blur-[10px] transition-[opacity,visibility] duration-300 md:mx-auto md:w-max md:rounded-full lg:hidden ${late ? "" : "invisible opacity-0"}`}>
          <p className={`${BODY} text-sm font-medium leading-[1.35] text-white md:text-[15px]`}>{offer.title}</p>
          <a href={SIGNUP_URL} data-ml-goal="signup_click" data-ml-goal-location="blog_bar" data-ml-goal-topic={offer.topic}
            className={`${HEAD} inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-full bg-white px-5 text-sm font-bold text-black transition-colors hover:bg-[#e5e5e5]`}>
            Start now
          </a>
        </div>
      </div>
    </div>
  );
}

export default function BlogDetail({ post }: { post: BlogPost | undefined }) {
  if (post) return <Article key={post.slug} post={post} />;
  return (
    <div className="bg-white px-4 pb-20 pt-32 text-center sm:px-6">
      <h1 className={`${HEAD} text-4xl font-bold text-[#111111]`}>Blog post not found</h1>
      <Link to="/blog" className={`${BODY} mt-4 inline-block text-xl text-[#111111] underline underline-offset-4`}>All articles</Link>
    </div>
  );
}
