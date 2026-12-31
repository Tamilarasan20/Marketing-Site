import { Mascot, type MascotName } from "../components/site/ui";
import { Link } from "react-router";

/** Only teammates with a page of their own are links. */
const TEAM: { name: MascotName; title: string; role: string; does: string; to?: string }[] = [
  { name: "lora", title: "Lora", role: "Marketing lead", does: "Plans your week and gives each job to the right teammate.", to: "/lora" },
  { name: "sophie", title: "Sophie", role: "AI answers and SEO", does: "Helps ChatGPT and Google find you.", to: "/ai-seo-geo-strategist" },
  { name: "buzz", title: "Buzz", role: "Social media", does: "Writes and schedules posts for each network.", to: "/organic-marketing" },
  { name: "sam", title: "Sam", role: "Ads", does: "Finds wasted spend on Meta and Google.", to: "/ai-ads-manager" },
  { name: "elliot", title: "Elliot", role: "Email", does: "Brings back people who left a cart.", to: "/ai-email-marketer" },
  { name: "remy", title: "Remy", role: "Creators", does: "Finds creators and checks who follows them.", to: "/creators" },
  { name: "mia", title: "Mia", role: "Video and ideas", does: "Turns your product into hooks and scripts." },
  { name: "leo", title: "Leo", role: "Design", does: "Makes pictures that match your brand." },
  { name: "nora", title: "Nora", role: "Reports", does: "Tells you what changed and why." },
];

export default function About() {
  return (
    <div className="pt-20 md:pt-32 pb-20">
      <div className="max-w-[860px] px-8 mx-auto">
        <div className="flex flex-col gap-20">
          <div className="flex flex-col gap-8">
            <div>
                <Mascot name="lora" className="mb-4 -ml-2" />
                <h1 className="text-[#111111] font-semibold text-[44px] md:text-[64px] leading-[1.03] tracking-[-0.052em]">About Loraloop</h1>
              </div>
            <div className="flex flex-col gap-4 font-['General_Sans',sans-serif] leading-[1.6] text-[#4b5563] text-[18px] md:text-[20px]">
              <p>Loraloop does the marketing work for anyone, from one person to a large team: creators, founders, marketers, sales teams, brands, startups, agencies and local businesses.</p>
              <p>We built it for a situation most people know. There are posts, articles and emails to ship, ads to keep healthy, competitors to watch and results to report, and only one or two people to do it all. Sometimes that is a marketing team. Often it is a founder or a creator on their own.</p>
              <p>The usual answers are a $3k to $10k a month agency retainer that churns account managers every six months, or ten disconnected tools and ten dashboards that nobody has time to read.</p>
              <p>Loraloop replaces both with a team of AI employees that plan, produce, publish and optimise around the clock. You set the direction and approve the work. You get one daily briefing instead of ten logins. Nothing publishes and no extra ad money is spent without a human signing off.</p>
              <p>Our aim is simple: give a marketing team of one the output of a team of ten, without the retainer, the turnover or the headcount.</p>
            </div>
          </div>

          <div className="flex flex-col gap-10">
            <h2 className="font-semibold leading-[1.1] text-[#111111] text-3xl md:text-[44px] tracking-[-0.045em]">What Makes Loraloop Different</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-[24px] bg-[#f4f4f4] p-6">
                <p className="font-['Satoshi',sans-serif] font-semibold leading-[1.25] text-[#111827] text-[22px] tracking-[-0.015em]">Execution, not advice</p>
                <p className="font-['General_Sans',sans-serif] leading-[1.6] text-[#4b5563] text-[16px]">Loraloop writes the article, builds the campaign and proposes the budget move. It does the work an agency would bill for, then waits for your approval.</p>
              </div>
              <div className="rounded-[24px] bg-[#f4f4f4] p-6">
                <p className="font-['Satoshi',sans-serif] font-semibold leading-[1.25] text-[#111827] text-[22px] tracking-[-0.015em]">Nothing leaks overnight</p>
                <p className="font-['General_Sans',sans-serif] leading-[1.6] text-[#4b5563] text-[16px]">Meta and Google spend is watched around the clock. Underperforming campaigns are caught and budget moves are queued before your team logs in.</p>
              </div>
              <div className="rounded-[24px] bg-[#f4f4f4] p-6">
                <p className="font-['Satoshi',sans-serif] font-semibold leading-[1.25] text-[#111827] text-[22px] tracking-[-0.015em]">One briefing, not ten dashboards</p>
                <p className="font-['General_Sans',sans-serif] leading-[1.6] text-[#4b5563] text-[16px]">Ads, organic, SEO and email performance land in a single daily report, so leadership sees what is working without logging into anything.</p>
              </div>
              <div className="rounded-[24px] bg-[#f4f4f4] p-6">
                <p className="font-['Satoshi',sans-serif] font-semibold leading-[1.25] text-[#111827] text-[22px] tracking-[-0.015em]">Human approval before it goes live</p>
                <p className="font-['General_Sans',sans-serif] leading-[1.6] text-[#4b5563] text-[16px]">Every post, article, email and campaign goes through an approval queue. You set the guardrails once and Loraloop works inside them.</p>
              </div>
            </div>
          </div>

            <div className="flex flex-col gap-10">
              <h2 className="font-semibold leading-[1.1] text-[#111111] text-3xl md:text-[44px] tracking-[-0.045em]">Meet your AI marketing team</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {TEAM.map(({ name, title, role, does, to }) => {
                  const card = (
                    <>
                      <Mascot name={name} className="!size-20 -ml-1" />
                      <span className="mt-3 block font-semibold leading-[1.25] text-[#111827] text-[22px] tracking-[-0.015em]">{title}</span>
                      <span className="block text-[#4b5563] text-[15px]">{role}</span>
                      <span className="mt-3 block leading-[1.5] text-[#4b5563] text-[16px]">{does}</span>
                    </>
                  );
                  const box = "block h-full rounded-[24px] bg-[#f4f4f4] p-6";
                  return <li key={name}>{to ? <Link to={to} className={`${box} hover:bg-[#ececec]`}>{card}</Link> : <div className={box}>{card}</div>}</li>;
                })}
              </ul>
            </div>

          <div className="rounded-[28px] border border-[#e5e5e5] bg-[#f4f4f4] px-8 py-10">
            <div className="flex flex-col gap-2">
              <p className="font-['Satoshi',sans-serif] font-bold leading-[1.1] text-3xl md:text-[40px] text-[#111111] tracking-[-0.04em]">Our Vision</p>
              <p className="font-['Inter',sans-serif] font-normal leading-[1.6] text-[#525252] text-[18px] md:text-[20px]">The best marketing teams of the next decade will be small, senior and backed by AI that does the production.</p>
              <p className="font-['General_Sans',sans-serif] font-medium leading-[1.6] text-[18px] md:text-[20px] text-[#111111]">Loraloop is that team: it keeps your headcount flat and your output growing, while your people keep the strategy.</p>
              <p className="pt-4">
                <Link to="/pricing" data-ml-goal="pricing_view" className="font-['Satoshi',sans-serif] font-bold text-[16px] text-[#111111] underline underline-offset-4">See pricing →</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
