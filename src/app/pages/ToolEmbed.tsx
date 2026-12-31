import type { ComponentType } from 'react';
import { useParams } from 'react-router';
import AiToolPage from './tools/AiToolPage';
import HookRateCalculator from './tools/HookRateCalculator';
import CreativeTestingCalculator from './tools/CreativeTestingCalculator';
import BreakEvenRoasCalculator from './tools/BreakEvenRoasCalculator';
import GoogleAdsWastedSpendFinder from './tools/GoogleAdsWastedSpendFinder';
import GoogleAdsBudgetCalculator from './tools/GoogleAdsBudgetCalculator';
import MarketingRoiCalculator from './tools/MarketingRoiCalculator';
import LifetimeValueCalculator from './tools/LifetimeValueCalculator';
import BudgetAllocator from './tools/BudgetAllocator';
import PerformanceBenchmark from './tools/PerformanceBenchmark';
import AeoChecker from './tools/AeoChecker';
import RobotsTester from './tools/RobotsTester';
import SchemaGenerator from './tools/SchemaGenerator';
import UtmBuilder from './tools/UtmBuilder';
import { getToolBySlug } from '../data/toolsData';

const calculatorPages: Record<string, ComponentType> = {
  'ai-roi-calculator': MarketingRoiCalculator,
  'customer-lifetime-value': LifetimeValueCalculator,
  'marketing-budget-allocator': BudgetAllocator,
  'performance-benchmark-tool': PerformanceBenchmark,
  'hook-rate-calculator': HookRateCalculator,
  'creative-testing-calculator': CreativeTestingCalculator,
  'break-even-roas-calculator': BreakEvenRoasCalculator,
  'google-ads-wasted-spend-finder': GoogleAdsWastedSpendFinder,
  'google-ads-budget-calculator': GoogleAdsBudgetCalculator,
  'aeo-checker': AeoChecker,
  'schema-markup-generator': SchemaGenerator,
  'robots-txt-tester': RobotsTester,
  'utm-builder': UtmBuilder,
};

/** Free tools use no AI. Every other tool shares one page that leads to Loraloop. */
export default function ToolEmbed() {
  const { slug = '' } = useParams<{ slug: string }>();
  const Calculator = calculatorPages[slug];
  if (Calculator) return <Calculator />;

  const tool = getToolBySlug(slug);
  // The key clears what was typed when people move on to another tool.
  if (tool) return <AiToolPage key={slug} tool={tool} />;

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 text-center">
      <p className="text-gray-500 text-lg mb-4">Tool not found.</p>
      <a href="/tools" className="text-gray-900 hover:underline text-sm">See all tools →</a>
    </div>
  );
}
