import { use } from 'react';
import { useParams } from 'react-router';
import loaders from 'virtual:blog-posts';
import type { BlogPost } from '../data/blogData';
import { blogList } from '../data/blogList';
import BlogDetail from './BlogDetail';

const NOT_FOUND = Promise.resolve(undefined);
const asked = new Map<string, Promise<BlogPost | undefined>>();

/** One article's text, downloaded the first time it is opened. Old links use the article's number. */
function loadPost(slug = ''): Promise<BlogPost | undefined> {
  const name = loaders[slug] ? slug : (blogList.find((p) => p.id === Number(slug))?.slug ?? '');
  const load = loaders[name];
  if (!load) return NOT_FOUND;
  let post = asked.get(name);
  if (!post) {
    post = load().then((m) => m.default);
    post.catch(() => asked.delete(name));
    asked.set(name, post);
  }
  return post;
}

/** Layout.tsx shows its empty page until the article is here. */
export default function BlogDetailWithAdditional() {
  const { slug } = useParams();
  return <BlogDetail post={use(loadPost(slug))} />;
}
