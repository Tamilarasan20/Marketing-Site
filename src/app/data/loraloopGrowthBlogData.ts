import type { BlogPost } from './blogData';
import { loraloopAdsBatchA } from './loraloopAdsBatchA';
import { loraloopAdsBatchB } from './loraloopAdsBatchB';
import { loraloopWorkerBatchC } from './loraloopWorkerBatchC';
import { loraloopWorkerBatchD } from './loraloopWorkerBatchD';
import { loraloopCompareBatchE } from './loraloopCompareBatchE';
import { loraloopCompareBatchF } from './loraloopCompareBatchF';
import { loraloopCompareBatchG } from './loraloopCompareBatchG';
import { loraloopCompareBatchH } from './loraloopCompareBatchH';
import { blogRelations } from './blogRelations';

// 50 SEO/GEO posts (ids 122-171) for the two core audiences, plus batch F (ids 222-226):
//  A+B  Meta advertisers (DTC brands, agencies, media buyers, creative strategists)
//  C+D  Businesses delegating marketing to an AI marketing worker
//  E    Tool comparisons, "best of" lists and buyer-intent guides
//  F    Postiz comparisons (December 2026)
//  G    AI ads agents for online stores (December 2026)
//  H    AEO tools for online stores (December 2026)
// Internal links (related posts + paired free tools) come from blogRelations.ts.
export const loraloopGrowthBlogPosts: BlogPost[] = [
  ...loraloopAdsBatchA,
  ...loraloopAdsBatchB,
  ...loraloopWorkerBatchC,
  ...loraloopWorkerBatchD,
  ...loraloopCompareBatchE,
  ...loraloopCompareBatchF,
  ...loraloopCompareBatchG,
  ...loraloopCompareBatchH,
].map((post) => {
  const rel = blogRelations[post.slug];
  return rel ? { ...post, relatedSlugs: rel.related, relatedTools: rel.tools } : post;
});
