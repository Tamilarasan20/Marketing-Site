import { useEffect, type CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { translate } from "../../i18n/site/text";
import { SEGMENT_ICONS } from "../components/Header";
import { CtaBand, FaqSection, SignupActions } from "../components/site/sections";
import { Heading, Mascot, Section } from "../components/site/ui";
import { AEO_EXAMPLE } from "../data/growthPages";
import { segments } from "../data/segments";
import { SOLUTIONS, SOLUTIONS_PAGE as page, type Solution } from "../data/solutions";
import "../../styles/solutions.css";

const toned = (tone: string) => ({ "--tone": tone }) as CSSProperties;

/** Example: the question, the teammate who takes it and what comes back. */
function Stage({ job }: { job: Solution }) {
  return (
    <div className="sol-stage" aria-hidden="true">
      <p className="sol-ask">{job.ask}</p>
      <i className="sol-line" />
      <div className="sol-who">
        {job.logos.map((logo) => <span key={logo} className="sol-logo"><img src={`/home-2/logos/${logo}`} alt="" width={22} height={22} loading="lazy" /></span>)}
        <Mascot name={job.who} />
      </div>
      {job.result
        ? <p className="sol-result"><Check className="size-4" strokeWidth={2.4} />{job.result}</p>
        : (
          <ul className="sol-ais">
            {AEO_EXAMPLE.ais.map((ai) => (
              <li key={ai.name}>
                <span className="sol-logo"><img src={ai.logo} alt="" width={22} height={22} loading="lazy" /></span>
                <span>{ai.name}</span>
                <b>{ai.named} <small>of {AEO_EXAMPLE.of}</small></b>
              </li>
            ))}
          </ul>
        )}
    </div>
  );
}

const Job = ({ job, wide }: { job: Solution; wide?: boolean }) => (
  <li id={job.id} className={wide ? "sol-job sol-wide" : "sol-job"} style={toned(job.tone)}>
    <Link to={job.to} data-ml-goal="solution_click" data-ml-goal-solution={job.id}>
      <Stage job={job} />
      <div className="sol-text">
        {job.early && <p className="sol-early">Early access</p>}
        <h3>{job.title}</h3>
        <p>{job.body}</p>
        <ul className="sol-tags">{job.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        <span className="sol-more">{job.link}<ArrowUpRight className="size-[18px]" aria-hidden="true" /></span>
      </div>
    </Link>
  </li>
);

export default function Solutions() {
  useEffect(() => {
    document.title = `${translate(page.title)} | Loraloop`;
  }, []);
  return (
    <div className="lx lx-green">
      <Section aria-labelledby="solutions-title">
        <div className="mx-auto max-w-[940px] text-center max-md:pt-8">
          <p className="lx-kicker justify-center">Solutions</p>
          <Heading as="h1" id="solutions-title" display className="mt-4" lead={page.h1Lead} rest={page.h1Rest} />
          <p className="lx-lead mx-auto mt-6 max-w-[620px]">{page.lead}</p>
          <div className="mt-8"><SignupActions location="solutions_hero" /></div>
        </div>
        <nav aria-label="Marketing jobs">
          <ul className="sol-crew">
            {SOLUTIONS.map((job) => (
              <li key={job.id} style={toned(job.tone)}>
                <a href={`#${job.id}`} className="text-center"><Mascot name={job.who} />{job.short}</a>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      <Section aria-labelledby="solutions-jobs">
        <Heading id="solutions-jobs" lead={page.jobs.lead} />
        <p className="lx-lead mt-4">{page.jobs.rest}</p>
        <ul className="sol-grid">
          {SOLUTIONS.map((job, i) => <Job key={job.id} job={job} wide={i === 0} />)}
          <li className="sol-job sol-other">
            <Link to="/contact" data-ml-goal="solution_click" data-ml-goal-solution="other">
              <div>
                <h3>Something else?</h3>
                <p>If your team repeats the same marketing task every week, tell us about it. We will show you which part an AI teammate can take over.</p>
                <span className="sol-more">Tell us the task<ArrowUpRight className="size-[18px]" aria-hidden="true" /></span>
              </div>
              <Mascot name="lora" />
            </Link>
          </li>
        </ul>
        <p className="mt-6 text-center text-[14px] text-[var(--lx-slate)]">The questions, results and numbers on the cards are examples.</p>
      </Section>

      <Section aria-labelledby="solutions-teams">
        <Heading id="solutions-teams" lead={page.teams.lead} rest={page.teams.rest} />
        <ul className="sol-teams">
          {segments.map((s) => {
            const Icon = SEGMENT_ICONS[s.slug];
            return (
              <li key={s.slug}>
                <Link to={s.slug}>
                  {Icon && <span className="sol-icon"><Icon className="size-5" strokeWidth={1.7} aria-hidden="true" /></span>}
                  <span className="min-w-0 flex-1"><b>{s.menuLabel}</b><small>{s.menuNote}</small></span>
                  <ArrowRight className="size-[18px] shrink-0" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <FaqSection items={page.faq} />
      <CtaBand lead={page.closing.lead} rest={page.closing.rest} location="solutions_closing" />
    </div>
  );
}
