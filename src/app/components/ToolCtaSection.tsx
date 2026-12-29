import { Link } from 'react-router';
import { SIGNUP_URL } from './site/ui';

export default function ToolCtaSection() {
  return (
    <div className="mt-16 mb-4 rounded-2xl border border-white/10 bg-[#111111] px-6 py-12 sm:px-14 sm:py-16 text-center">
      <h2 className="font-['Satoshi',sans-serif] font-bold text-2xl sm:text-4xl text-white leading-tight mb-4 max-w-2xl mx-auto">
        Want AI that does more than generate text?
      </h2>
      <p className="text-[#cbd5e1] text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-8">
        Loraloop plans, makes, schedules and publishes your marketing in your brand voice. You approve everything first. Plans from $39 a month.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {/* Not "Get Started": Layout.tsx takes over every button with exactly that name. */}
        <a
          href={SIGNUP_URL}
          data-ml-goal="signup_click"
          data-ml-goal-location="tool_footer"
          className="inline-flex min-h-12 items-center justify-center bg-white text-black font-['Satoshi',sans-serif] font-bold px-7 rounded-full hover:bg-[#e5e5e5] transition-colors text-[15px]"
        >
          Start with Loraloop
        </a>
        <Link
          to="/tools"
          className="inline-flex min-h-12 items-center justify-center border border-white/20 text-white font-['Satoshi',sans-serif] font-bold px-7 rounded-full hover:bg-white/10 transition-colors text-[15px]"
        >
          Browse all free tools
        </Link>
      </div>
    </div>
  );
}
