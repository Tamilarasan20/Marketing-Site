import { Link } from 'react-router';
import { getBlogSummary } from '../data/blogList';
import { TOOL_GUIDES } from '../data/toolGuides';
import { getNextTools, getToolBySlug } from '../data/toolsData';

interface Props {
  currentSlug: string;
  /** Off for the calculators, which have their own help. */
  guide?: boolean;
}

function ToolHelp({ slug }: { slug: string }) {
  const tool = getToolBySlug(slug);
  if (!tool) return null;
  const guide = TOOL_GUIDES[tool.category];
  const posts = guide.posts.flatMap((s) => getBlogSummary(s) ?? []);
  return (
    <div className="mt-16 grid gap-3 sm:grid-cols-2">
      {([['What to tell the tool', guide.give], ['Check before you use the result', guide.check]] as const).map(([title, items]) => (
        <div key={title} className="bg-white border border-gray-200 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3">{title}</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-gray-600">{items.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      ))}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:col-span-2">
        <h2 className="text-lg font-bold text-gray-900 mb-1">Guides for this job</h2>
        <ul>{posts.map((post) => <li key={post.slug}><Link to={`/blog/${post.slug}`} className="inline-flex min-h-11 items-center text-sm font-medium text-gray-900 underline underline-offset-4">{post.title}</Link></li>)}</ul>
      </div>
    </div>
  );
}

export default function NextToolsSection({ currentSlug, guide = true }: Props) {
  const nextTools = getNextTools(currentSlug, 10);

  return (
    <>
    {guide && <ToolHelp slug={currentSlug} />}
    <div className="mt-16">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl font-bold text-gray-900">10 More Free AI Tools</h3>
        <Link to="/tools" className="text-sm text-gray-900 hover:underline font-medium">
          View all {'→'}
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {nextTools.map((tool) => (
          <Link
            key={tool.slug}
            to={`/tools/${tool.slug}`}
            className="group bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-400 hover:shadow-sm transition-all flex items-center gap-3"
          >
            <span className="text-xl flex-shrink-0 mt-0.5">{tool.icon}</span>
            <div className="min-w-0">
              <p className="font-semibold text-gray-900 text-sm leading-snug group-hover:text-gray-900 transition-colors">
                {tool.name}
              </p>
              <p className="text-sm text-gray-500 mt-0.5 leading-relaxed line-clamp-1">
                {tool.description}
              </p>
              <span className="text-xs text-gray-500 font-medium mt-1 inline-block opacity-0 group-hover:opacity-100 transition-opacity">
                Try free →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
    </>
  );
}
