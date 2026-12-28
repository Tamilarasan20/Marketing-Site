import { useState, type MouseEvent } from "react";
import { useParams, Link } from "react-router";
import { ChevronRight, Link as LinkIcon, Clock, Check, X } from "lucide-react";
import imgCallToActionSection from "../../imports/BlogL2-1/226049655f3871f3dac264b316138eae1882ff2f.png";
import imgFeatureImageSmall from "../../imports/BlogL2-1/18110a4df5acac34f23ec4990a55463713d90bef.png";
import imgLogos from "../../imports/BlogL2-1/808cf4a87ce2d856a11af393004688f1a9052950.png";
import imgLogos1 from "../../imports/BlogL2-1/6f9e851061034196060606283f0f5c6f664e7d42.png";
import imgLogos2 from "../../imports/BlogL2-1/72ee0c7d47bda910cca59fa484d03b9bb78885a3.png";
import imgLogos3 from "../../imports/BlogL2-1/d1c6a905b8b39c18046fbb8588b05eca44cfbfd5.png";
import imgLogos4 from "../../imports/BlogL2-1/c19b58cb0cef79f0c6f9f6c2d6119a3abcab1737.png";
import imgLogos5 from "../../imports/BlogL2-1/215585c81b06ce6b25e4697e64c75a244401e297.png";
import imgLogos6 from "../../imports/BlogL2-1/c7fe7372891e9f00b719c9bfb401718a19a7515e.png";
import imgLogos7 from "../../imports/BlogL2-1/62fcac5886e5a57ef8f7cf8f439afb75ac5ab2c9.png";
import { getBlogPost, getBlogPostBySlug, getHeroImage, getRelatedPosts } from "../data/blogData";
import type { ContentSection } from "../data/blogData";
import { getAuthor } from "../data/authors";
import { getToolBySlug } from "../data/toolsData";
import { BlogThumbnail } from "../components/BlogThumbnail";
import { SIGNUP_URL } from "../components/site/ui";

const aiTools = [
  { name: "ChatGPT", icon: imgLogos },
  { name: "Perplexity", icon: imgLogos1 },
  { name: "Claude", icon: imgLogos2 },
  { name: "Grok", icon: imgLogos3 },
  { name: "Google AI", icon: imgLogos4 },
];

function getReadTime(content: ContentSection[]): number {
  const words = content.reduce((acc, section) => {
    if ('text' in section) return acc + section.text.split(' ').length;
    if ('items' in section) {
      if (Array.isArray(section.items)) {
        if (typeof section.items[0] === 'string') return acc + (section.items as string[]).join(' ').split(' ').length;
        return acc + (section.items as { q: string; a: string }[]).reduce((s, i) => s + i.q.split(' ').length + i.a.split(' ').length, 0);
      }
    }
    return acc;
  }, 0);
  return Math.max(1, Math.ceil(words / 230));
}

function getSummarizeUrl(llm: string, pageUrl: string): string {
  const prompt = encodeURIComponent(`Summarize this article for me: ${pageUrl}`);
  const urls: Record<string, string> = {
    "ChatGPT": `https://chatgpt.com/?q=${prompt}`,
    "Perplexity": `https://www.perplexity.ai/search?q=${prompt}`,
    "Claude": `https://claude.ai/new?q=${prompt}`,
    "Grok": `https://x.com/i/grok?text=${prompt}`,
    "Google AI": `https://gemini.google.com/app?q=${prompt}`,
  };
  return urls[llm] ?? `https://www.perplexity.ai/search?q=${prompt}`;
}

const FAQ_ID = "faq";

function headingId(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** "In this article", from the headings on the page, so every entry has a place to go. */
function getContents(content: ContentSection[]): { id: string; label: string }[] {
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

// Added to the page's scroll padding, which already clears the header.
const BELOW_BANNER = { scrollMarginTop: "var(--launch-banner-h, 0px)" };

const ICON_SIZE = 30;

function isMobile() {
  if (typeof window === "undefined") return false;
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
}

function buildShareUrl(platform: "facebook" | "linkedin" | "x", url: string, title: string) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  if (platform === "facebook") return `https://www.facebook.com/sharer/sharer.php?u=${u}`;
  if (platform === "linkedin") return `https://www.linkedin.com/sharing/share-offsite/?url=${u}`;
  return `https://x.com/intent/tweet?url=${u}&text=${t}`;
}

function FacebookIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="30" height="30" rx="8" fill="#1877F2" />
      <path d="M20.5 15H17V12.5C17 11.672 17.672 11 18.5 11H20V8H18.5C16.015 8 14 10.015 14 12.5V15H12V18H14V26H17V18H19.5L20.5 15Z" fill="white" />
    </svg>
  );
}

function LinkedInIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="30" height="30" rx="8" fill="#0A66C2" />
      <path d="M9 12H12V21H9V12ZM10.5 10.8C9.5 10.8 9 10.1 9 9.4C9 8.7 9.6 8 10.6 8C11.6 8 12 8.7 12 9.4C12 10.1 11.5 10.8 10.5 10.8ZM21 21H18V16.2C18 15 17.5 14.2 16.4 14.2C15.6 14.2 15.1 14.7 14.9 15.2C14.8 15.4 14.8 15.7 14.8 16V21H11.8V12H14.7V13.4C15.1 12.8 15.9 12 17.3 12C19 12 21 13 21 16V21Z" fill="white" />
    </svg>
  );
}

function XIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="30" height="30" rx="8" fill="#000000" />
      <path d="M17.27 13.85L22.6 8H21.3L16.7 13.04L13.07 8H8.5L14.1 16.22L8.5 22.4H9.8L14.67 17.07L18.53 22.4H23.1L17.27 13.85ZM15.3 16.3L14.73 15.5L10.27 8.9H12.43L15.8 13.8L16.37 14.6L21.3 21.55H19.14L15.3 16.3Z" fill="white" />
    </svg>
  );
}

function renderSection(section: ContentSection, index: number) {
  switch (section.type) {
    case "heading":
      return (
        <h2 key={index} id={headingId(section.text)} style={BELOW_BANNER} className="font-['Satoshi',sans-serif] font-bold leading-tight text-[#0f172a] text-3xl md:text-[32px] mt-14 mb-4 tracking-[-0.5px]">
          {section.text}
        </h2>
      );
    case "subheading":
      return (
        <h3 key={index} className="font-['Satoshi',sans-serif] font-bold leading-snug text-[#1e293b] text-2xl mt-8 mb-3">
          {section.text}
        </h3>
      );
    case "paragraph":
      return (
        <p key={index} className="font-['General_Sans',sans-serif] font-medium text-[#374151] text-lg md:text-[19px] leading-[1.85] tracking-[0.01em]">
          {section.text}
        </p>
      );
    case "callout":
      return (
        <div key={index} className="border-l-[5px] border-[#1877f2] bg-gradient-to-r from-[#eff6ff] to-[#f8faff] rounded-r-2xl px-6 py-5 my-2">
          <p className="font-['Satoshi',sans-serif] font-bold text-[#1e40af] text-lg md:text-xl leading-[1.7]">{section.text}</p>
        </div>
      );
    case "list":
      return (
        <ul key={index} className="space-y-3 font-['General_Sans',sans-serif] font-medium text-[#374151] text-lg md:text-[19px]">
          {section.items.map((item, i) => (
            <li key={i} className="flex gap-3 items-start leading-[1.8]">
              <span className="mt-[6px] w-2 h-2 rounded-full bg-[#1877f2] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "numbered-list":
      return (
        <ol key={index} className="space-y-3 font-['General_Sans',sans-serif] font-medium text-[#374151] text-lg md:text-[19px]">
          {section.items.map((item, i) => (
            <li key={i} className="flex gap-4 items-start leading-[1.8]">
              <span className="shrink-0 w-7 h-7 rounded-full bg-[#eef4ff] text-[#1877f2] font-['Satoshi',sans-serif] font-bold text-sm flex items-center justify-center mt-0.5">{i + 1}</span>
              <span className="pt-0.5">{item}</span>
            </li>
          ))}
        </ol>
      );
    case "faq":
      return (
        <div key={index} id={FAQ_ID} style={BELOW_BANNER} className="flex flex-col gap-4 mt-4">
          {section.items.map((item, i) => (
            <details key={i} className="border border-[#e2e8f0] rounded-2xl overflow-hidden group">
              <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none bg-[#f8fafc] hover:bg-[#f0f7ff] transition-colors">
                <p className="font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-base md:text-lg">{item.q}</p>
                <span className="text-[#1877f2] text-xl font-bold shrink-0 group-open:rotate-45 transition-transform duration-200">+</span>
              </summary>
              <div className="px-6 py-5 border-t border-[#e2e8f0]">
                <p className="font-['General_Sans',sans-serif] font-medium text-[#475569] text-base md:text-lg leading-[1.8]">{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      );
    case "cta":
      return (
        <div key={index} className="bg-gradient-to-br from-[#1877f2] to-[#0d5ed9] rounded-3xl p-8 md:p-10 mt-12 text-white">
          <p className="font-['Satoshi',sans-serif] font-bold leading-[1.4] text-xl md:text-2xl mb-6 text-white/95">{section.text}</p>
          <a
            href={SIGNUP_URL}
            data-ml-goal="signup_click"
            data-ml-goal-location="blog_article"
            className="inline-block bg-white text-[#1877f2] font-['Satoshi',sans-serif] font-bold px-8 py-4 rounded-full text-base hover:bg-blue-50 transition-colors shadow-sm"
          >
            Try Loraloop →
          </a>
        </div>
      );
    case "video":
      return (
        <figure key={index} className="my-4 flex flex-col gap-3">
          <div className="rounded-2xl overflow-hidden border border-[#e2e8f0] bg-[#0f172a] shadow-sm">
            <video
              src={section.src}
              poster={section.poster}
              title={section.title}
              controls
              playsInline
              muted
              preload="none"
              className="w-full h-auto block aspect-video"
            />
          </div>
          <figcaption className="font-['General_Sans',sans-serif] font-medium text-[#64748b] text-sm leading-[1.6]">
            {section.captionLink ? (
              <a href={section.captionLink} target="_blank" rel="noopener noreferrer" className="hover:text-[#1877f2] underline underline-offset-2">
                {section.caption}
              </a>
            ) : (
              section.caption
            )}
          </figcaption>
        </figure>
      );
    case "image":
      return (
        <figure key={index} className="my-4 flex flex-col gap-3">
          <div className="rounded-2xl overflow-hidden border border-[#e2e8f0] bg-[#f8fafc]">
            <img
              src={section.src}
              alt={section.alt}
              width={section.width ?? 1200}
              height={section.height ?? 800}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-auto block object-cover aspect-[3/2]"
            />
          </div>
          {section.caption && (
            <figcaption className="font-['General_Sans',sans-serif] font-medium text-[#64748b] text-sm leading-[1.6]">
              {section.captionLink ? (
                <a href={section.captionLink} target="_blank" rel="noopener noreferrer nofollow" className="hover:text-[#1877f2] underline underline-offset-2">
                  {section.caption}
                </a>
              ) : (
                section.caption
              )}
            </figcaption>
          )}
        </figure>
      );
    case "youtube":
      return (
        <figure key={index} className="my-4 flex flex-col gap-3">
          <div className="rounded-2xl overflow-hidden border border-[#e2e8f0] bg-[#0f172a] shadow-sm aspect-video">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${section.videoId}`}
              title={section.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-full block"
            />
          </div>
          <figcaption className="font-['General_Sans',sans-serif] font-medium text-[#64748b] text-sm leading-[1.6]">
            <a href={`https://www.youtube.com/watch?v=${section.videoId}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#1877f2] underline underline-offset-2">
              {section.caption ?? `Video: ${section.title} (YouTube)`}
            </a>
          </figcaption>
        </figure>
      );
    case "table":
      return (
        <div key={index} className="my-2 overflow-x-auto rounded-2xl border border-[#e2e8f0]">
          <table className="w-full min-w-[560px] border-collapse text-left font-['General_Sans',sans-serif]">
            <thead className="bg-[#f8fafc]">
              <tr>
                {section.headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-sm border-b border-[#e2e8f0] align-top">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, r) => (
                <tr key={r} className="border-b border-[#f1f5f9] last:border-b-0">
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-3 font-medium text-[#374151] text-[15px] leading-[1.6] align-top">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "stats":
      return (
        <dl key={index} className="my-2 grid grid-cols-2 md:grid-cols-3 gap-3">
          {section.stats.map((s, i) => (
            <div key={i} className={`flex flex-col-reverse rounded-2xl border p-4 ${i === 0 ? "border-[#1877f2] bg-[#eff6ff]" : "border-[#e2e8f0] bg-[#f8fafc]"}`}>
              <dt className="mt-1 font-['General_Sans',sans-serif] font-medium text-[#374151] text-sm leading-[1.5]">{s.label}</dt>
              <dd className="font-['Satoshi',sans-serif] font-bold text-[#1877f2] text-2xl leading-tight">{s.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "checklist":
      return (
        <div key={index} className="my-2 overflow-x-auto rounded-2xl border border-[#e2e8f0]">
          <table className="w-full min-w-[480px] border-collapse text-left font-['General_Sans',sans-serif]">
            <thead className="bg-[#f8fafc]">
              <tr>
                {section.headers.map((h, i) => (
                  <th key={i} className={`px-4 py-3 font-['Satoshi',sans-serif] font-bold text-sm border-b border-[#e2e8f0] align-top ${i === 1 ? "text-[#1877f2]" : "text-[#0f172a]"}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, r) => (
                <tr key={r} className="border-b border-[#f1f5f9] last:border-b-0">
                  {row.map((cell, c) => {
                    const v = cell.toLowerCase();
                    return (
                      <td key={c} className={`px-4 py-3 text-[15px] leading-[1.6] align-top ${c === 0 ? "font-medium text-[#0f172a]" : "text-[#374151]"} ${c === 1 ? "bg-[#f5f9ff]" : ""}`}>
                        {c > 0 && v === "yes" ? (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#059669]"><Check className="w-4 h-4" aria-hidden="true" />Yes</span>
                        ) : c > 0 && v === "no" ? (
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#94a3b8]"><X className="w-4 h-4" aria-hidden="true" />No</span>
                        ) : (
                          cell
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "bars": {
      const max = Math.max(...section.bars.map((b) => b.value), 1);
      return (
        <figure key={index} className="my-2 rounded-2xl border border-[#e2e8f0] p-5">
          <figcaption className="font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-base mb-4">{section.title}</figcaption>
          <div className="flex flex-col gap-3">
            {section.bars.map((b, i) => (
              <div key={i}>
                <div className="flex items-baseline justify-between gap-3 mb-1 font-['General_Sans',sans-serif] text-sm">
                  <span className={b.highlight ? "font-semibold text-[#0f172a]" : "font-medium text-[#374151]"}>{b.label}</span>
                  <span className={b.highlight ? "font-bold text-[#1877f2]" : "font-medium text-[#64748b]"}>{b.display}</span>
                </div>
                <div className="h-2.5 rounded-full bg-[#f1f5f9]">
                  <div className={`h-2.5 rounded-full ${b.highlight ? "bg-[#1877f2]" : "bg-[#cbd5e1]"}`} style={{ width: `${Math.max(4, (b.value / max) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
          {section.note && <p className="mt-4 font-['General_Sans',sans-serif] text-[#64748b] text-xs leading-[1.6]">{section.note}</p>}
        </figure>
      );
    }
    default:
      return null;
  }
}

export default function BlogDetail() {
  const { slug } = useParams();
  const post = slug ? (getBlogPostBySlug(slug) ?? getBlogPost(Number(slug))) : undefined;
  const currentUrl = typeof window !== "undefined" ? window.location.href : "";
  const [copied, setCopied] = useState(false);

  function handleShare(platform: "facebook" | "linkedin" | "x" | "copy") {
    if (platform === "copy") {
      // Last icon: native share sheet on mobile, copy URL on desktop
      if (isMobile() && navigator.share) {
        navigator.share({ title: post?.title ?? "Loraloop Blog", url: currentUrl }).catch(() => {});
      } else {
        navigator.clipboard?.writeText(currentUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } else {
      // FB / LinkedIn / X: always open the platform share URL
      window.open(buildShareUrl(platform, currentUrl, post?.title ?? ""), "_blank", "noopener,noreferrer");
    }
  }

  if (!post) {
    return (
      <div className="bg-white pt-32 pb-20 px-4 sm:px-6 md:px-20 text-center">
        <h1 className="font-['Satoshi',sans-serif] font-bold text-4xl text-[#1f2937]">Blog post not found</h1>
        <Link to="/blog" className="text-[#1877f2] hover:underline mt-4 inline-block text-xl">← Back to Blog</Link>
      </div>
    );
  }

  const hero = getHeroImage(post);
  const author = getAuthor(post.author);
  // Hand-picked related posts (relatedSlugs) first, then same-category posts: real internal links.
  const relatedReading = getRelatedPosts(post, 4);
  const displayRelated = relatedReading.slice(0, 3);
  const relatedTools = (post.relatedTools ?? []).map((slug) => getToolBySlug(slug)).filter((t): t is NonNullable<typeof t> => Boolean(t));
  const readTime = getReadTime(post.content);
  const contents = getContents(post.content);

  return (
    <div className="bg-white">
      <div className="pt-20 md:pt-28 pb-10">

        {/* Header */}
        <div className="px-4 sm:px-6 md:px-20 py-10 md:py-14 border-b border-[#f1f5f9]">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
              <div className="flex-1 flex flex-col gap-6">
                {/* Breadcrumb */}
                <div className="flex gap-2 items-center">
                  <Link to="/blog" className="font-['General_Sans',sans-serif] font-medium text-sm text-[#64748b] hover:text-[#1877f2] transition-colors">Blog</Link>
                  <ChevronRight size={14} className="text-[#cbd5e1]" />
                  <span className="font-['General_Sans',sans-serif] font-medium text-sm text-[#1877f2] bg-[#eff6ff] px-2.5 py-0.5 rounded-full">{post.category}</span>
                </div>

                {/* Title */}
                <h1 className="font-['Satoshi',sans-serif] font-bold leading-[1.12] text-[#0f172a] text-4xl md:text-5xl tracking-[-1.5px]">
                  {post.title}
                </h1>

                {/* Description */}
                <p className="font-['General_Sans',sans-serif] font-medium text-[#475569] text-lg md:text-xl leading-[1.7]">
                  {post.description}
                </p>

                {/* Meta row */}
                <div className="flex flex-wrap gap-4 items-center">
                  <span className="font-['General_Sans',sans-serif] font-medium text-[#64748b] text-sm">{post.date}</span>
                  {post.updated && post.updated !== post.date && (
                    <span className="font-['General_Sans',sans-serif] font-medium text-[#059669] text-sm">Updated {post.updated}</span>
                  )}
                  <span className="w-1 h-1 rounded-full bg-[#cbd5e1]" />
                  <span className="flex items-center gap-1.5 font-['General_Sans',sans-serif] font-medium text-[#64748b] text-sm">
                    <Clock size={13} />
                    {readTime} min read
                  </span>
                  <span className="w-1 h-1 rounded-full bg-[#cbd5e1]" />
                  <Link to={`/authors/${author.slug}`} rel="author" className="font-['General_Sans',sans-serif] font-medium text-[#64748b] text-sm hover:text-[#1877f2]">{author.name}</Link>
                </div>

                {/* Summarise */}
                <div className="flex flex-col gap-2.5">
                  <p className="font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-sm uppercase tracking-wider">Summarise with AI</p>
                  <div className="flex flex-wrap gap-2">
                    {aiTools.map((ai) => (
                      <a key={ai.name} href={getSummarizeUrl(ai.name, currentUrl)} target="_blank" rel="noopener noreferrer"
                        className="bg-white flex gap-2 items-center px-4 py-2 rounded-xl border border-[#e2e8f0] shadow-sm hover:border-[#1877f2] hover:bg-[#f8faff] transition-all">
                        <img loading="lazy" decoding="async" src={ai.icon} alt={ai.name} className="w-4 h-4" />
                        <span className="font-['General_Sans',sans-serif] font-medium text-[#334155] text-sm">{ai.name}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Share */}
                <div className="flex gap-3 items-center flex-wrap">
                  <p className="font-['General_Sans',sans-serif] font-medium text-[#64748b] text-sm">Share:</p>
                  <button onClick={() => handleShare("facebook")} title="Share on Facebook" className="rounded-xl hover:opacity-80 active:scale-95 transition-all">
                    <FacebookIcon size={ICON_SIZE} />
                  </button>
                  <button onClick={() => handleShare("linkedin")} title="Share on LinkedIn" className="rounded-xl hover:opacity-80 active:scale-95 transition-all">
                    <LinkedInIcon size={ICON_SIZE} />
                  </button>
                  <button onClick={() => handleShare("x")} title="Share on X" className="rounded-xl hover:opacity-80 active:scale-95 transition-all">
                    <XIcon size={ICON_SIZE} />
                  </button>
                  <button onClick={() => handleShare("copy")} title={copied ? "Copied!" : "Copy link"}
                    className={`w-[30px] h-[30px] rounded-xl flex items-center justify-center transition-all active:scale-95 ${copied ? "bg-green-500 text-white" : "bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]"}`}>
                    {copied ? <Check size={16} /> : <LinkIcon size={16} />}
                  </button>
                  {copied && <span className="text-sm text-green-600 font-['General_Sans',sans-serif] font-medium">Copied!</span>}
                </div>
              </div>

              {/* Thumbnail */}
              <div className="w-full lg:w-[460px] h-[260px] sm:h-[320px] md:h-[380px] rounded-3xl overflow-hidden shrink-0">
                <BlogThumbnail src={hero?.src} alt={hero?.alt} category={post.category} />
              </div>
            </div>
          </div>
        </div>

        {/* Content + Sidebar */}
        <div className="px-4 sm:px-6 md:px-20 py-12">
          <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-14 items-start">

            {/* Article body — max width for readability */}
            <div className="flex-1 min-w-0 w-full lg:w-auto">
              <div className="max-w-[740px] flex flex-col gap-6">
                {post.content.map((section, index) => renderSection(section, index))}

                {/* Meta ads posts bring most search visitors: offer the audit where the problem is fresh. */}
                {/meta|facebook|instagram|advantage|andromeda|creative|ugc|cpm|roas|hook-rate|media-buyer/.test(post.slug) && !/google/.test(post.slug) && (
                  <aside className="mt-6 rounded-2xl bg-[#0f172a] p-6 md:p-8 flex flex-col gap-4" aria-label="Meta ads audit">
                    <p className="font-['Satoshi',sans-serif] font-bold text-white text-xl md:text-2xl leading-[1.3]">Check your own account for this, free.</p>
                    <p className="font-['General_Sans',sans-serif] font-medium text-[#cbd5e1] text-base leading-[1.6]">
                      Connect your Meta ad account and get a score, the spend at stake each month and a ranked list of fixes: wasted spend, tracking, placements, budgets and creative fatigue.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <Link to="/free-meta-ads-audit" data-ml-goal="meta_audit_cta" data-ml-goal-location="blog_post"
                        className="inline-flex h-11 items-center rounded-full bg-[#1877f2] px-5 font-['Satoshi',sans-serif] font-bold text-white text-[15px] hover:bg-[#1466d8] transition-colors">
                        Get a Meta ads audit →
                      </Link>
                      <span className="font-['General_Sans',sans-serif] font-medium text-[#94a3b8] text-sm">4,000+ integrations · Live data from 1,000+ vendors like ad scrapers, Ahrefs, OpenSEO and more</span>
                    </div>
                  </aside>
                )}

                {/* Internal links: related reading + paired free tools */}
                {(relatedReading.length > 0 || relatedTools.length > 0) && (
                  <aside className="mt-6 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-6 flex flex-col gap-5" aria-label="Related reading">
                    {relatedReading.length > 0 && (
                      <div>
                        <h2 className="font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-lg mb-3">Related reading</h2>
                        <ul className="flex flex-col gap-2">
                          {relatedReading.map((p) => (
                            <li key={p.slug}>
                              <Link to={`/blog/${p.slug}`} className="font-['General_Sans',sans-serif] font-medium text-[#1877f2] hover:underline text-base leading-[1.6]">{p.title}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {relatedTools.length > 0 && (
                      <div>
                        <h2 className="font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-lg mb-3">Free tools for this topic</h2>
                        <div className="flex flex-wrap gap-2">
                          {relatedTools.map((t) => (
                            <Link key={t.slug} to={`/tools/${t.slug}`} className="inline-flex items-center gap-2 bg-white border border-[#e2e8f0] hover:border-[#1877f2] rounded-full px-4 py-2 text-sm font-['General_Sans',sans-serif] font-medium text-[#334155]">
                              <span>{t.icon}</span>{t.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </aside>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="w-full lg:w-[280px] flex flex-col gap-6 lg:sticky lg:top-24 shrink-0">
              <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-3xl p-6">
                <h3 className="font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-base mb-4">In this article</h3>
                <div className="h-px bg-[#e2e8f0] mb-4" />
                <div className="flex flex-col gap-1">
                  {contents.map((item, i) => (
                      <a key={item.id} href={`#${item.id}`} onClick={(e) => goToSection(e, item.id)} className="font-['General_Sans',sans-serif] font-medium text-[#1877f2] text-sm leading-[1.6] py-1 px-2 rounded-lg hover:bg-[#eff6ff] transition-colors block">
                        {i + 1}. {item.label}
                      </a>
                    ))}
                </div>
              </div>

              {/* Read time */}
              <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-2xl px-5 py-4 flex items-center gap-3">
                <Clock size={16} className="text-[#64748b] shrink-0" />
                <span className="font-['General_Sans',sans-serif] font-medium text-[#475569] text-sm">{readTime} min read</span>
              </div>

              {/* CTA card */}
              <div className="h-[280px] rounded-3xl relative overflow-hidden border border-[#08f]">
                <div className="absolute inset-0 bg-gradient-to-b from-[#0073ff] to-[#0da2ff]" />
                <div className="absolute inset-0 opacity-40 mix-blend-plus-lighter" style={{ backgroundImage: `url('${imgCallToActionSection}')`, backgroundSize: "307.2px 307.2px" }} />
                <div className="absolute inset-0 backdrop-blur-[2px]" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[150px] w-[170px]">
                  <img loading="lazy" decoding="async" alt="" className="w-full h-full object-cover" src={imgFeatureImageSmall} />
                </div>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 flex flex-col gap-3 items-center w-[220px]">
                  <p className="font-['Satoshi',sans-serif] font-bold leading-[1.4] text-base text-center text-white">Your AI marketing team that delivers results, never sleeps!</p>
                  <a href={SIGNUP_URL} data-ml-goal="signup_click" data-ml-goal-location="blog_sidebar" className="bg-white text-[#0073ff] px-5 py-2.5 rounded-full font-['Satoshi',sans-serif] font-bold text-sm hover:bg-blue-50 transition-colors">Try Loraloop</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related articles */}
        <div className="px-4 sm:px-6 md:px-20 py-10 border-t border-[#f1f5f9]">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-8">
            <div className="flex items-center justify-between">
              <h2 className="font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-2xl md:text-3xl">Keep reading</h2>
              <Link to="/blog" className="bg-[#1877f2] flex gap-2 h-10 items-center justify-center px-5 rounded-full hover:bg-[#1565d8] transition-colors">
                <span className="font-['Satoshi',sans-serif] font-bold text-sm text-white">View All</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayRelated.map((article) => {
                const relHero = getHeroImage(article);
                const rt = getReadTime(article.content);
                return (
                  <Link key={article.id} to={`/blog/${article.slug}`} className="group flex flex-col gap-4 rounded-2xl bg-white border border-[#e2e8f0] hover:border-[#1877f2] hover:shadow-md transition-all duration-200 overflow-hidden">
                    <div className="h-[180px] overflow-hidden">
                      <div className="w-full h-full group-hover:scale-105 transition-transform duration-300">
                        <BlogThumbnail src={relHero?.src} alt={relHero?.alt} category={article.category} />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 px-5 pb-5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-['Satoshi',sans-serif] font-bold text-[#1877f2] bg-[#eff6ff] px-2.5 py-0.5 rounded-full">{article.category}</span>
                        <span className="flex items-center gap-1 text-xs text-[#94a3b8] font-['General_Sans',sans-serif] font-medium"><Clock size={11} />{rt} min</span>
                      </div>
                      <h3 className="font-['Satoshi',sans-serif] font-bold leading-[1.35] text-[#0f172a] text-lg group-hover:text-[#1877f2] transition-colors line-clamp-2">{article.title}</h3>
                      <p className="font-['General_Sans',sans-serif] font-medium text-[#64748b] text-sm">{article.date}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stays in view while reading and stops above the footer. Sticky, because the page-enter animation
            on a parent stops position: fixed from following the screen. */}
        <div className="sticky bottom-4 mx-3 mt-10 md:mx-auto md:w-max z-40 backdrop-blur-[10px] bg-[rgba(0,0,0,0.88)] rounded-2xl md:rounded-full shadow-xl pl-5 pr-2.5 py-2.5 flex items-center justify-between gap-5">
          <p className="font-['General_Sans',sans-serif] font-medium text-white text-sm md:text-[15px] leading-[1.35]">Let AI do your marketing. You approve everything.</p>
          <a href={SIGNUP_URL} data-ml-goal="signup_click" data-ml-goal-location="blog_bar"
            className="shrink-0 inline-flex h-11 items-center rounded-full bg-[#1877f2] px-5 font-['Satoshi',sans-serif] font-bold text-white text-sm whitespace-nowrap hover:bg-[#1466d8] transition-colors">
            Try Loraloop
          </a>
        </div>

      </div>
    </div>
  );
}
