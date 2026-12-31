import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';
import { CheckField, Output, PLAIN_BUTTON, Problems, TextField, ToolFrame } from '../../components/ToolParts';
import { buildUtm, type Utm } from '@/lib/utm';

/** Mediums Google Analytics sorts into the right channel. */
const PRESETS: [label: string, source: string, medium: string][] = [
  ['Meta ads', 'facebook', 'paid_social'],
  ['TikTok ads', 'tiktok', 'paid_social'],
  ['Google Ads', 'google', 'cpc'],
  ['Newsletter', 'newsletter', 'email'],
  ['Instagram post', 'instagram', 'social'],
  ['LinkedIn post', 'linkedin', 'social'],
];

export default function UtmBuilder() {
  const [address, setAddress] = useState('https://yourstore.com/sale');
  const [utm, setUtm] = useState<Utm>({ source: 'facebook', medium: 'paid_social', campaign: 'Black Friday', term: '', content: '' });
  const [clean, setClean] = useState(true);
  const set = (key: keyof Utm) => (value: string) => setUtm((u) => ({ ...u, [key]: value }));
  const { link, problem } = buildUtm(address, utm, clean);

  return (
    <CalculatorLayout slug="utm-builder">
      <ToolFrame result={(
        <>
          <Output title="Your link" text={link ?? 'Your link shows here.'} tool="utm-builder" ready={Boolean(link)} />
          <Problems items={problem ? [problem] : []} />
          <dl className="mt-6 border-t border-[var(--lx-line)]">
            {[['Source', 'Where the click comes from'], ['Medium', 'What kind of traffic it is'], ['Campaign', 'The sale or launch it belongs to'], ['Content', 'Which ad or button was clicked']].map(([name, text]) => (
              <div key={name} className="flex items-baseline justify-between gap-4 border-b border-[var(--lx-line)] py-3 text-[15px]">
                <dt className="font-medium">{name}</dt><dd className="text-right text-[var(--lx-slate)]">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[15px] leading-[1.6] text-[var(--lx-slate)]">Use these links in ads, emails and posts, not on links between your own pages.</p>
        </>
      )}>
        <TextField label="Website link" type="url" value={address} onChange={setAddress} />
        <div>
          <p className="mb-2 text-[15px] font-medium">Start with</p>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map(([label, source, medium]) => (
              <button key={label} type="button" className={PLAIN_BUTTON} onClick={() => setUtm((u) => ({ ...u, source, medium }))}>{label}</button>
            ))}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Source" value={utm.source} onChange={set('source')} placeholder="facebook" />
          <TextField label="Medium" value={utm.medium} onChange={set('medium')} placeholder="paid_social" />
        </div>
        <TextField label="Campaign" value={utm.campaign} onChange={set('campaign')} placeholder="black-friday" />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Content (optional)" value={utm.content} onChange={set('content')} placeholder="video-ad-1" />
          <TextField label="Term (optional)" value={utm.term} onChange={set('term')} placeholder="running-shoes" />
        </div>
        <CheckField label="Keep names tidy" hint="Uses small letters and dashes, so one campaign does not show up twice in your reports." checked={clean} onChange={setClean} />
      </ToolFrame>
    </CalculatorLayout>
  );
}
