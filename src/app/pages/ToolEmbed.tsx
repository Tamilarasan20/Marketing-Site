import type { ComponentType } from 'react';
import { useParams } from 'react-router';
import BrandVoice from './tools/BrandVoice';
import SocialCalendar from './tools/SocialCalendar';
import ContentPillars from './tools/ContentPillars';
import HookGenerator from './tools/HookGenerator';
import AdCopy from './tools/AdCopy';
import MarketingStrategy from './tools/MarketingStrategy';
import LandingPageCopy from './tools/LandingPageCopy';
import ProductDescription from './tools/ProductDescription';
import CompetitorAudit from './tools/CompetitorAudit';
import BioGenerator from './tools/BioGenerator';
import BlogTitleGenerator from './tools/BlogTitleGenerator';
import InstagramCaption from './tools/InstagramCaption';
import GenericTool from './tools/GenericTool';
import HookRateCalculator from './tools/HookRateCalculator';
import CreativeTestingCalculator from './tools/CreativeTestingCalculator';
import BreakEvenRoasCalculator from './tools/BreakEvenRoasCalculator';
import GoogleAdsWastedSpendFinder from './tools/GoogleAdsWastedSpendFinder';
import GoogleAdsBudgetCalculator from './tools/GoogleAdsBudgetCalculator';
import MarketingRoiCalculator from './tools/MarketingRoiCalculator';
import LifetimeValueCalculator from './tools/LifetimeValueCalculator';
import BudgetAllocator from './tools/BudgetAllocator';
import PerformanceBenchmark from './tools/PerformanceBenchmark';
import { getToolBySlug } from '../data/toolsData';

const toolComponents: Record<string, ComponentType> = {
  'ai-roi-calculator': MarketingRoiCalculator,
  'customer-lifetime-value': LifetimeValueCalculator,
  'marketing-budget-allocator': BudgetAllocator,
  'performance-benchmark-tool': PerformanceBenchmark,
  'hook-rate-calculator': HookRateCalculator,
  'creative-testing-calculator': CreativeTestingCalculator,
  'break-even-roas-calculator': BreakEvenRoasCalculator,
  'google-ads-wasted-spend-finder': GoogleAdsWastedSpendFinder,
  'google-ads-budget-calculator': GoogleAdsBudgetCalculator,
  'brand-voice': BrandVoice,
  'social-calendar': SocialCalendar,
  'content-pillars': ContentPillars,
  'hook-generator': HookGenerator,
  'ad-copy': AdCopy,
  'marketing-strategy': MarketingStrategy,
  'landing-page-copy': LandingPageCopy,
  'product-description': ProductDescription,
  'competitor-audit': CompetitorAudit,
  'bio-generator': BioGenerator,
  'blog-title-generator': BlogTitleGenerator,
  'instagram-caption': InstagramCaption,
};

export default function ToolEmbed() {
  const { slug } = useParams<{ slug: string }>();
  const ToolComponent = toolComponents[slug ?? ''];

  if (ToolComponent) return <ToolComponent />;

  // For known tools not yet fully implemented, use GenericTool
  const knownTool = getToolBySlug(slug ?? '');
  if (knownTool) return <GenericTool />;

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 text-center">
      <p className="text-gray-500 text-lg mb-4">Tool not found.</p>
      <a href="/tools" className="text-gray-900 hover:underline text-sm">Browse all free tools →</a>
    </div>
  );
}
