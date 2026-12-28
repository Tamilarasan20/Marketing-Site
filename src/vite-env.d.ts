/// <reference types="vite/client" />

/* Made by blog-data.ts. */
declare module 'virtual:blog-list' {
  const list: import('./app/data/blogList').BlogSummary[];
  export default list;
}
declare module 'virtual:blog-posts' {
  const posts: Record<string, (() => Promise<{ default: import('./app/data/blogData').BlogPost }>) | undefined>;
  export default posts;
}
