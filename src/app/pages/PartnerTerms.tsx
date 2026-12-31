import { PARTNER_EMAIL, PARTNER_TERMS, PARTNER_TERMS_META } from "../data/partnerProgram";

export default function PartnerTerms() {
  return (
    <div className="pt-20 md:pt-32 pb-20 px-4">
      <div className="max-w-[780px] px-4 md:px-8 mx-auto flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h1 className="text-[#111111] font-semibold text-[44px] md:text-[64px] leading-[1.03] tracking-[-0.052em]">{PARTNER_TERMS_META.h1}</h1>
          <p className="font-medium text-[#6b7280] text-base">Last updated: {PARTNER_TERMS.updated}</p>
          <p className="font-medium text-[#374151] text-base leading-7">{PARTNER_TERMS.intro}</p>
        </div>
        {PARTNER_TERMS.sections.map((section, i) => (
          <section key={section.title} className="flex flex-col gap-4">
            <h2 className="font-bold text-[#101828] text-2xl leading-8">{i + 1}. {section.title}</h2>
            <ul className="list-disc pl-6 flex flex-col gap-2 font-medium text-[#374151] text-base leading-7">
              {section.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ))}
        <p className="font-medium text-[#374151] text-base leading-7">
          Questions? Email <a href={`mailto:${PARTNER_EMAIL}`} className="text-[#111111] underline underline-offset-4">{PARTNER_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
