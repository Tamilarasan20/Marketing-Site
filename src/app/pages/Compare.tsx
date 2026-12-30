import { Mascot } from "../components/site/ui";
import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { Check, ChevronRight } from 'lucide-react';
import { getBlogSummary } from '../data/blogList';
import { COMPARE_HUB } from '../data/compareHub';
import { getComparison, otherComparisons } from '../data/comparisons';
import { pageTitle } from '../data/pageTitle';

const h2 = "font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-2xl md:text-3xl mt-12 mb-4 tracking-[-0.5px]";
const p = "font-['General_Sans',sans-serif] font-medium text-[#374151] text-lg leading-[1.8]";

const cardClass = "block h-full rounded-3xl border border-[#e2e8f0] p-6 hover:border-[#94a3b8] hover:shadow-md transition-all";

function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((item) => (
        <details key={item.q} className="border border-[#e2e8f0] rounded-2xl overflow-hidden group">
          <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none bg-[#f8fafc] hover:bg-[#f0f0f0]"><span className="font-['Satoshi',sans-serif] font-bold text-[#0f172a]">{item.q}</span><span className="text-[#111827] text-xl font-bold group-open:rotate-45 transition-transform">+</span></summary>
          <p className="px-6 py-5 border-t border-[#e2e8f0] font-['General_Sans',sans-serif] text-[#475569] leading-[1.8]">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CompareIndex() {
  useEffect(() => { document.title = pageTitle(COMPARE_HUB.title); }, []);
  return (
    <div className="bg-white pt-24 md:pt-32 pb-24 px-4 sm:px-6 md:px-20">
      <div className="max-w-[960px] mx-auto">
        <Mascot name="nora" className="mb-4 -ml-1" />
        <h1 className="text-[#111111] font-semibold text-[44px] md:text-[64px] leading-[1.03] tracking-[-0.052em] mb-4">{COMPARE_HUB.h1}</h1>
        <p className={p}>{COMPARE_HUB.lead}</p>
        <nav aria-label="Comparisons by job" className="mt-6 flex flex-wrap gap-2">
          {COMPARE_HUB.groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="inline-flex min-h-11 items-center rounded-full border border-[#e2e8f0] px-4 text-sm font-bold text-[#0f172a] hover:border-[#94a3b8]">{g.title}</a>
          ))}
        </nav>

        <h2 className={h2}>{COMPARE_HUB.quickTitle}</h2>
        <p className={p}>{COMPARE_HUB.quick}</p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#e2e8f0]">
          <table className="w-full border-collapse md:min-w-[640px] text-left font-['General_Sans',sans-serif]">
            <thead className="bg-[#f8fafc] max-md:hidden"><tr>{COMPARE_HUB.tableHeaders.map((h) => <th key={h} className="px-4 py-3 font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-sm border-b border-[#e2e8f0]">{h}</th>)}</tr></thead>
            <tbody>{COMPARE_HUB.tableRows.map((r) => <tr key={r[0]} className="border-b border-[#f1f5f9] last:border-b-0 max-md:block max-md:py-3">{r.map((cell, j) => <td key={cell} className={`px-4 py-3 text-[15px] leading-[1.6] align-top max-md:block max-md:py-1 ${j === 0 ? 'font-bold text-[#0f172a]' : 'font-medium text-[#374151]'}`}>{j > 0 && <span className="md:hidden text-[#64748b]">{COMPARE_HUB.tableHeaders[j]}: </span>}{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>

        {COMPARE_HUB.groups.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-24">
            <h2 className={h2}>{g.title}</h2>
            <p className={p}>{g.note}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ...g.compare.flatMap((slug) => { const c = getComparison(slug); return c ? [{ to: `/compare/${slug}`, title: c.title, text: c.description }] : []; }),
                ...g.posts.flatMap((slug) => { const post = getBlogSummary(slug); return post ? [{ to: `/blog/${slug}`, title: post.title, text: post.description }] : []; }),
              ].map((x) => (
                <li key={x.to}>
                  <Link to={x.to} className={cardClass}>
                    <h3 className="font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-xl leading-snug mb-2">{x.title}</h3>
                    <p className="font-['General_Sans',sans-serif] text-[#64748b] text-sm leading-relaxed line-clamp-3">{x.text}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <h2 className={h2}>Frequently asked questions</h2>
        <Faq items={COMPARE_HUB.faq} />
      </div>
    </div>
  );
}

export default function Compare() {
  const { slug } = useParams();
  const c = slug ? getComparison(slug) : undefined;
  useEffect(() => { if (c) document.title = pageTitle(c.seoTitle); }, [c]);
  if (!c) {
    return (
      <div className="bg-white pt-32 pb-20 px-4 text-center">
        <h1 className="font-['Satoshi',sans-serif] font-bold text-4xl text-[#1f2937]">Comparison not found</h1>
        <Link to="/compare" className="text-[#111827] hover:underline mt-4 inline-block text-xl">← All comparisons</Link>
      </div>
    );
  }
  const post = getBlogSummary(c.blogSlug);

  return (
    <div className="bg-white pt-24 md:pt-32 pb-24 px-4 sm:px-6 md:px-20">
      <article className="max-w-[960px] mx-auto">
        <nav className="flex gap-2 items-center text-sm font-['General_Sans',sans-serif] text-[#64748b] mb-6">
          <Link to="/compare" className="hover:text-[#4b5563]">Compare</Link><ChevronRight size={14} className="text-[#cbd5e1]" /><span>{c.title}</span>
        </nav>
        <h1 className="font-semibold text-[#111111] text-4xl md:text-[56px] tracking-[-0.05em] mb-5 leading-[1.05]">{c.title}: which fits your team in 2026?</h1>
        <p className={p}>{c.intro}</p>
        <p className="font-['General_Sans',sans-serif] text-[#64748b] text-sm mt-3">Updated {c.updated}. Competitor details are general descriptions; see <a href={c.competitorUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline">{c.competitor}</a> for current features and pricing.</p>

        <div className="rounded-[24px] border border-[#e5e5e5] bg-[#f4f4f4] px-6 py-5 mt-8">
          <p className="font-['Satoshi',sans-serif] font-bold text-[#111111] text-lg leading-[1.7]">Verdict: {c.verdict}</p>
        </div>

        <h2 className={h2}>{c.title} at a glance</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#e2e8f0]">
          <table className="w-full border-collapse md:min-w-[640px] text-left font-['General_Sans',sans-serif]">
            <thead className="bg-[#f8fafc]"><tr className="max-md:grid max-md:grid-cols-2">{c.table.headers.map((h, i) => <th key={i} className="px-4 py-3 max-md:first:hidden font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-sm border-b border-[#e2e8f0]">{h}</th>)}</tr></thead>
            <tbody>{c.table.rows.map((r, i) => <tr key={i} className="border-b border-[#f1f5f9] last:border-b-0 max-md:grid max-md:grid-cols-2">{r.map((cell, j) => <td key={j} className={`px-4 py-3 text-[15px] leading-[1.6] align-top ${j === 0 ? 'font-bold text-[#0f172a] max-md:col-span-2 max-md:pb-0' : 'font-medium text-[#374151]'}`}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <div className="rounded-2xl border border-[#e2e8f0] p-6">
            <h2 className="font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-xl mb-4">Choose {c.competitor} if</h2>
            <ul className="space-y-3">{c.chooseCompetitor.map((t, i) => <li key={i} className="flex gap-3 text-[#374151] font-['General_Sans',sans-serif] leading-relaxed"><Check size={18} className="text-[#64748b] shrink-0 mt-1" />{t}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-[#94a3b8] bg-[#fafafa] p-6">
            <h2 className="font-['Satoshi',sans-serif] font-bold text-[#0f172a] text-xl mb-4">Choose Loraloop if</h2>
            <ul className="space-y-3">{c.chooseLoraloop.map((t, i) => <li key={i} className="flex gap-3 text-[#374151] font-['General_Sans',sans-serif] leading-relaxed"><Check size={18} className="text-[#111827] shrink-0 mt-1" />{t}</li>)}</ul>
          </div>
        </div>

        <h2 className={h2}>Frequently asked questions</h2>
        <Faq items={c.faq} />

        {post && (
          <p className={`${p} mt-10`}>Want the long version? Read <Link to={`/blog/${post.slug}`} className="text-[#111827] font-bold hover:underline">{post.title}</Link>{/[.?!]$/.test(post.title) ? '' : '.'}</p>
        )}

        <h2 className={h2}>More comparisons</h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-1">
          {otherComparisons(c).map((o) => <li key={o.slug}><Link to={`/compare/${o.slug}`} className="inline-flex min-h-11 items-center text-[#374151] underline underline-offset-4 hover:text-[#111111]">{o.title}</Link></li>)}
          <li><Link to="/compare" className="inline-flex min-h-11 items-center text-[#374151] underline underline-offset-4 hover:text-[#111111]">All comparisons</Link></li>
        </ul>

        <div className="border border-white/10 bg-[#111111] rounded-3xl p-8 md:p-10 mt-12 text-white">
          <p className="font-['Satoshi',sans-serif] font-bold text-xl md:text-2xl mb-6">{c.cta ?? 'Review Meta ads before launch. Paid ads start on Pro at $99 a month.'}</p>
          <a href="https://app.loraloop.com/signup" data-ml-goal="signup_click" data-ml-goal-location="compare_cta" className="inline-block bg-white text-[#111827] font-['Satoshi',sans-serif] font-bold px-8 py-4 rounded-full hover:bg-[#e5e5e5] transition-colors">Get started →</a>
          <Link to="/pricing#pro" className="inline-block py-3 sm:px-5 underline underline-offset-4">See Pro pricing</Link>
        </div>
      </article>
    </div>
  );
}
