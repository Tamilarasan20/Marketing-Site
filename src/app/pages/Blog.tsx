import { Mascot } from "../components/site/ui";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Clock } from "lucide-react";
import { blogList as allBlogPosts } from "../data/blogList";
import { BlogThumbnail } from "../components/BlogThumbnail";

const POSTS_PER_PAGE = 15;

// Newest posts first (highest ID = most recent)
const newestFirst = [...allBlogPosts].reverse();

// Category filters are derived from the data so new categories (e.g. Advertising) appear automatically.
const categories = ["All", ...Array.from(new Set(allBlogPosts.map((post) => post.category)))];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 whenever filter or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  const filteredPosts = newestFirst.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pageStart = (safePage - 1) * POSTS_PER_PAGE;
  const pagePosts = filteredPosts.slice(pageStart, pageStart + POSTS_PER_PAGE);

  // Featured = newest post overall (shown above the grid, not duplicated in it)
  const featuredPost = newestFirst[0];
  const { hero: featuredHero, readTime: featuredReadTime } = featuredPost;

  const goTo = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pageNumbers = (() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | "…")[] = [1];
    if (safePage > 3) pages.push("…");
    for (let p = Math.max(2, safePage - 1); p <= Math.min(totalPages - 1, safePage + 1); p++) pages.push(p);
    if (safePage < totalPages - 2) pages.push("…");
    pages.push(totalPages);
    return pages;
  })();

  return (
    <div className="bg-white">
      <div className="pt-20 md:pt-32 pb-10">

        <div className="px-4 sm:px-6 md:px-20">
          <div className="max-w-[1280px] mx-auto">
            <Mascot name="sophie" className="mb-4 -ml-1" />
            <h1 className="font-semibold text-[#0f172a] text-[44px] sm:text-6xl lg:text-[76px] leading-[1.02] tracking-[-0.052em]">Blog</h1>
            <p className="mt-4 max-w-[560px] text-[17px] sm:text-[20px] leading-[1.5] text-[#4b5563]">Practical guides to ads, search, social and email for stores and agencies.</p>
          </div>
        </div>

        {/* Featured post — always the newest */}
        <div className="px-4 sm:px-6 md:px-20 pt-8 pb-10 sm:py-12">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-6 sm:gap-10 md:gap-14 items-start md:items-center">
            <Link to={`/blog/${featuredPost.slug}`} className="h-[200px] sm:h-[320px] md:h-[400px] w-full md:w-[560px] rounded-3xl overflow-hidden shrink-0 hover:scale-[1.01] transition-transform duration-300">
              <BlogThumbnail src={featuredHero?.src} alt={featuredHero?.alt} category={featuredPost.category} />
            </Link>
            <div className="flex flex-col gap-5 w-full">
              <div className="flex items-center gap-3">
                <span className="font-['Satoshi',sans-serif] font-bold text-xs text-[#111827] bg-[#f1f5f9] px-3 py-1 rounded-full">{featuredPost.category}</span>
                <span className="flex items-center gap-1.5 font-['General_Sans',sans-serif] font-medium text-[#64748b] text-xs"><Clock size={12} />{featuredReadTime} min read</span>
                <span className="font-['Satoshi',sans-serif] font-bold text-xs text-white bg-[#111111] px-3 py-1 rounded-full">Latest</span>
              </div>
              <Link to={`/blog/${featuredPost.slug}`}>
                <h2 className="font-['Satoshi',sans-serif] font-bold leading-[1.08] text-[#0f172a] text-[28px] sm:text-4xl lg:text-[46px] tracking-[-0.04em] text-balance hover:text-[#4b5563] transition-colors">
                  {featuredPost.title}
                </h2>
              </Link>
              <p className="font-['General_Sans',sans-serif] leading-[1.6] text-[#4b5563] text-[16px] sm:text-[18px] md:text-[20px] max-sm:line-clamp-3">
                {featuredPost.description}
              </p>
              <div className="flex items-center gap-3">
                <span className="font-['General_Sans',sans-serif] font-medium text-[#6b7280] text-[14px]">{featuredPost.date}</span>
                <span className="w-1 h-1 rounded-full bg-[#cbd5e1]" />
                <span className="font-['General_Sans',sans-serif] font-medium text-[#6b7280] text-[14px]">Loraloop Team</span>
              </div>
              <Link to={`/blog/${featuredPost.slug}`} className="inline-flex items-center gap-2 text-[#111827] font-['Satoshi',sans-serif] font-bold text-base hover:gap-3 transition-all">
                Read article →
              </Link>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="px-4 sm:px-6 md:px-20 py-12">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-10">

            {/* Filters + search */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button key={category} onClick={() => setSelectedCategory(category)}
                    className={`px-5 py-2.5 rounded-full font-['Satoshi',sans-serif] font-bold text-sm transition-colors ${
                      selectedCategory === category
                        ? "bg-[#111111] text-white shadow-sm"
                        : "bg-white text-[#374151] border border-[#e2e8f0] hover:border-[#94a3b8] hover:text-[#4b5563]"
                    }`}>
                    {category}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 w-full md:w-[360px]">
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  className="flex-1 h-10 px-4 rounded-full border border-[#e2e8f0] bg-white font-['General_Sans',sans-serif] font-medium text-[#64748b] text-sm focus:outline-none focus:border-[#94a3b8] focus:ring-2 focus:ring-[#94a3b8]/10"
                />
              </div>
            </div>

            {/* Result count */}
            <p className="font-['General_Sans',sans-serif] font-medium text-[#6b7280] text-[14px] -mt-4">
              {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
              {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
              {searchQuery ? ` matching "${searchQuery}"` : ""}
              {totalPages > 1 ? ` — page ${safePage} of ${totalPages}` : ""}
            </p>

            {/* Cards */}
            {pagePosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {pagePosts.map((post) => {
                  const { hero, readTime: rt } = post;
                  return (
                    <Link key={post.id} to={`/blog/${post.slug}`}
                      className="group flex flex-col max-sm:flex-row rounded-2xl bg-white border border-[#e2e8f0] hover:border-[#94a3b8] hover:shadow-lg transition-all duration-200 overflow-hidden">
                      {/* On phones a card is a short row: small picture, title and date. */}
                      <div className="h-[220px] max-sm:h-auto max-sm:w-[112px] max-sm:shrink-0 overflow-hidden">
                        <div className="w-full h-full group-hover:scale-105 transition-transform duration-300">
                          <BlogThumbnail src={hero?.card} alt={hero?.alt} category={post.category} />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5 sm:gap-3 p-3.5 sm:p-5 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-['Satoshi',sans-serif] font-bold text-xs text-[#111827] bg-[#f1f5f9] px-2.5 py-0.5 rounded-full">{post.category}</span>
                          <span className="flex items-center gap-1 text-xs text-[#94a3b8] font-['General_Sans',sans-serif] font-medium"><Clock size={11} />{rt} min</span>
                        </div>
                        <h3 className="font-['Satoshi',sans-serif] font-semibold leading-[1.25] text-[#111827] text-[16px] sm:text-[22px] tracking-[-0.015em] group-hover:text-[#4b5563] transition-colors line-clamp-3 sm:line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="font-['General_Sans',sans-serif] leading-[1.6] text-[#4b5563] text-[16px] line-clamp-3 max-sm:hidden">
                          {post.description}
                        </p>
                        <div className="flex items-center justify-between pt-1">
                          <span className="font-['General_Sans',sans-serif] font-medium text-[#6b7280] text-[14px]">{post.date}</span>
                          <span className="text-[#111827] text-sm font-['Satoshi',sans-serif] font-bold opacity-0 group-hover:opacity-100 transition-opacity">Read →</span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="py-24 flex flex-col items-center text-center gap-5 max-w-[400px] mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-[#f1f5f9] flex items-center justify-center text-3xl select-none" aria-hidden="true">
                  🔍
                </div>
                <div className="flex flex-col gap-2">
                  <p className="font-['Satoshi',sans-serif] font-semibold leading-[1.25] tracking-[-0.015em] text-[#111827] text-[22px]">No articles found</p>
                  <p className="font-['General_Sans',sans-serif] text-[#4b5563] text-[16px] leading-[1.6]">
                    {searchQuery
                      ? `We couldn't find any articles matching "${searchQuery}". Try a different search term.`
                      : `There are no articles in the "${selectedCategory}" category yet. Check back soon.`}
                  </p>
                </div>
                <button
                  onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                  className="px-6 py-2.5 rounded-full bg-[#111111] text-white font-['Satoshi',sans-serif] font-bold text-sm hover:bg-[#2e2e2e] transition-colors duration-150"
                >
                  View all articles
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex gap-2 items-center justify-center flex-wrap">
                <button
                  onClick={() => goTo(safePage - 1)}
                  disabled={safePage === 1}
                  className="h-10 px-4 rounded-full font-['Satoshi',sans-serif] font-bold text-sm border border-[#e2e8f0] bg-white text-[#374151] hover:border-[#94a3b8] hover:text-[#4b5563] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  ← Prev
                </button>

                {pageNumbers.map((p, i) =>
                  p === "…" ? (
                    <span key={`ellipsis-${i}`} className="h-10 w-10 flex items-center justify-center text-[#94a3b8] font-['General_Sans',sans-serif] font-medium text-sm">…</span>
                  ) : (
                    <button
                      key={p}
                      onClick={() => goTo(p as number)}
                      className={`h-10 w-10 rounded-full font-['Satoshi',sans-serif] font-bold text-sm transition-colors ${
                        safePage === p
                          ? "bg-[#111111] text-white shadow-sm"
                          : "bg-white text-[#374151] border border-[#e2e8f0] hover:border-[#94a3b8] hover:text-[#4b5563]"
                      }`}
                    >
                      {p}
                    </button>
                  )
                )}

                <button
                  onClick={() => goTo(safePage + 1)}
                  disabled={safePage === totalPages}
                  className="h-10 px-4 rounded-full font-['Satoshi',sans-serif] font-bold text-sm border border-[#e2e8f0] bg-white text-[#374151] hover:border-[#94a3b8] hover:text-[#4b5563] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
