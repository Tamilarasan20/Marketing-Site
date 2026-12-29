import { existsSync } from 'fs'
import path from 'path'
import { build } from 'esbuild'
import type { Plugin } from 'vite'
import type { BlogPost, ContentSection } from './src/app/data/blogData'
import type { blogCovers as Covers } from './src/app/data/blogCovers'
import type { BlogSummary } from './src/app/data/blogList'

// The articles are about 2 MB of text. Pages that only show titles and pictures get `virtual:blog-list`;
// an article's text is its own small file, reached through `virtual:blog-posts`.
const DATA = path.resolve(__dirname, 'src/app/data')
const LIST = 'virtual:blog-list'
const POSTS = 'virtual:blog-posts'
const POST = 'virtual:blog-post/'

/** Same rule as getReadTime() in prerender.mjs. */
function readTime(content: ContentSection[]): number {
  const count = (text: string) => text.split(' ').length
  let words = 0
  for (const section of content) {
    if ('text' in section) words += count(section.text)
    else if ('items' in section && section.type !== 'sources') {
      if (typeof section.items[0] === 'string') words += count(section.items.join(' '))
      else for (const item of section.items as { q: string; a: string }[]) words += count(item.q) + count(item.a)
    }
  }
  return Math.max(1, Math.ceil(words / 230))
}

/**
 * Cards show a 640px copy of the cover. A new cover works without one, but loads slower. To make it, in public/blog/covers:
 * ffmpeg -i NAME.jpg -vf scale=640:-2 -q:v 5 small/NAME.jpg
 */
function cardPicture(src: string): string {
  const small = src.replace('/blog/covers/', '/blog/covers/small/')
  return existsSync(path.join(__dirname, 'public', small)) ? small : src
}

async function readPosts(): Promise<{ posts: BlogPost[]; list: BlogSummary[] }> {
  const { outputFiles } = await build({
    stdin: { contents: `export { blogPosts } from './allBlogData'\nexport { blogCovers } from './blogCovers'`, resolveDir: DATA, loader: 'ts' },
    bundle: true, format: 'esm', platform: 'node', write: false, logLevel: 'silent',
  })
  const code = Buffer.from(outputFiles[0]!.contents).toString('base64')
  const { blogPosts: posts, blogCovers } = (await import(`data:text/javascript;base64,${code}`)) as { blogPosts: BlogPost[]; blogCovers: typeof Covers }
  const list = posts.map((post): BlogSummary => {
    // The cover photo, else the article's first picture.
    const picture = blogCovers[post.slug] ?? post.content.find((s) => s.type === 'image')
    return {
      id: post.id, slug: post.slug, title: post.title, description: post.description, category: post.category, date: post.date,
      ...(post.author ? { author: post.author } : {}),
      readTime: readTime(post.content),
      ...(picture ? { hero: { src: picture.src, alt: picture.alt, card: cardPicture(picture.src) } } : {}),
    }
  })
  return { posts, list }
}

export function blogData(): Plugin {
  let data: ReturnType<typeof readPosts> | undefined
  const json = (value: unknown) => `export default JSON.parse(${JSON.stringify(JSON.stringify(value))})`
  return {
    name: 'blog-data',
    buildStart() { data = undefined },
    resolveId: (id) => (id === LIST || id === POSTS || id.startsWith(POST) ? '\0' + id : undefined),
    async load(id) {
      if (!id.startsWith('\0virtual:blog-')) return
      const { posts, list } = await (data ??= readPosts())
      const name = id.slice(1)
      if (name === LIST) return json(list)
      if (name === POSTS) return `export default {${posts.map((p) => `${JSON.stringify(p.slug)}:()=>import(${JSON.stringify(POST + p.slug)})`).join(',')}}`
      return json(posts.find((p) => p.slug === name.slice(POST.length)))
    },
    // Editing an article in development reloads the page with the new text.
    handleHotUpdate({ file, server }) {
      if (!file.startsWith(DATA) || !/blog|batch/i.test(path.basename(file))) return
      data = undefined
      for (const [id, module] of server.moduleGraph.idToModuleMap) if (id.startsWith('\0virtual:blog-')) server.moduleGraph.invalidateModule(module)
      server.ws.send({ type: 'full-reload' })
      return []
    },
  }
}
