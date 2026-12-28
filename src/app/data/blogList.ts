import list from 'virtual:blog-list';
import type { BlogPost } from './blogData';

/** What a list or card shows about an article. Built from the articles by blog-data.ts, without their text. */
export type BlogSummary = Pick<BlogPost, 'id' | 'slug' | 'title' | 'description' | 'category' | 'date' | 'author'> & {
  /** Minutes. */
  readTime: number;
  /** `card` is the smaller copy for cards. */
  hero?: { src: string; alt: string; card: string };
};

/** Every article, oldest first. */
export const blogList: BlogSummary[] = list;

export function getBlogSummary(slug: string): BlogSummary | undefined {
  return blogList.find((post) => post.slug === slug);
}

/**
 * Related posts for internal linking: hand-picked `relatedSlugs` first, then same-category
 * posts (newest first) to fill up to `count`. Never returns the post itself.
 */
export function getRelatedPosts(post: Pick<BlogPost, 'slug' | 'category' | 'relatedSlugs'>, count = 4): BlogSummary[] {
  const newestFirst = [...blogList].reverse();
  const candidates = [
    ...(post.relatedSlugs ?? []).map(getBlogSummary),
    ...newestFirst.filter((p) => p.category === post.category),
    ...newestFirst,
  ];
  const picked = new Set<BlogSummary>();
  for (const p of candidates) {
    if (picked.size >= count) break;
    if (p && p.slug !== post.slug) picked.add(p);
  }
  return [...picked];
}
