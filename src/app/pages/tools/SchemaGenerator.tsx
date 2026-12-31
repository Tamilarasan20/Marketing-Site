import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';
import { Choices, Output, PLAIN_BUTTON, Problems, SelectField, TextField, ToolFrame } from '../../components/ToolParts';
import { buildSchema, FIELDS, schemaProblems, schemaTag, START, type Question, type SchemaKind } from '@/lib/schema';

const NOTES: Record<SchemaKind, string> = {
  faq: 'Only add questions that people can also read on the page. Google rarely shows FAQ boxes in results now, but the markup still tells search engines and AI what your answers are.',
  product: 'Use the same price and stock as the page. Shopify and WooCommerce often add product markup already, so check first to avoid having it twice.',
  article: 'Use the real author and dates. Change the updated date only when you change the article.',
};

export default function SchemaGenerator() {
  const [kind, setKind] = useState<SchemaKind>('faq');
  const [values, setValues] = useState(START);
  const [questions, setQuestions] = useState<Question[]>([
    { q: 'How long does delivery take?', a: 'Orders arrive in 3 to 5 working days.' },
    { q: 'Can I return my order?', a: 'Yes. You can return it within 30 days.' },
  ]);

  const own = kind === 'faq' ? {} : values[kind];
  const problems = schemaProblems(kind, own, questions);
  const edit = (at: number, change: Partial<Question>) => setQuestions((all) => all.map((x, i) => (i === at ? { ...x, ...change } : x)));

  return (
    <CalculatorLayout slug="schema-markup-generator">
      <div className="mb-5 flex justify-center">
        <Choices label="What is on the page?" value={kind} onChange={setKind} options={[['faq', 'Questions'], ['product', 'Product'], ['article', 'Article']]} />
      </div>
      <ToolFrame result={(
        <>
          <Output title="Your schema markup" text={schemaTag(buildSchema(kind, own, questions))} tool="schema-markup-generator" />
          <Problems items={problems} />
          <p className="mt-6 text-[15px] leading-[1.6] text-[var(--lx-slate)]">{NOTES[kind]}</p>
          <a href="https://search.google.com/test/rich-results" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block py-2 text-[15px] underline underline-offset-4">Test it with Google</a>
        </>
      )}>
        {kind === 'faq' ? (
          <>
            {questions.map((x, i) => (
              <fieldset key={i} className="grid min-w-0 gap-4 border-b border-[var(--lx-line)] pb-5">
                <legend className="sr-only">Question {i + 1}</legend>
                <TextField label={`Question ${i + 1}`} value={x.q} onChange={(q) => edit(i, { q })} />
                <TextField label="Answer" value={x.a} onChange={(a) => edit(i, { a })} rows={2} />
                {questions.length > 1 && <button type="button" className={`${PLAIN_BUTTON} justify-self-start`} onClick={() => setQuestions((all) => all.filter((_, at) => at !== i))}>Remove</button>}
              </fieldset>
            ))}
            <button type="button" className={`${PLAIN_BUTTON} justify-self-start`} onClick={() => setQuestions((all) => [...all, { q: '', a: '' }])}>Add a question</button>
          </>
        ) : FIELDS[kind].map((f) => {
          const input = { label: f.required || f.options ? f.label : `${f.label} (optional)`, value: own[f.id] ?? '', onChange: (v: string) => setValues((all) => ({ ...all, [kind]: { ...all[kind], [f.id]: v } })) };
          return f.options
            ? <SelectField key={`${kind}-${f.id}`} {...input} options={f.options} />
            : <TextField key={`${kind}-${f.id}`} {...input} placeholder={f.placeholder} type={f.type === 'long' ? undefined : f.type} rows={f.type === 'long' ? 3 : undefined} />;
        })}
      </ToolFrame>
    </CalculatorLayout>
  );
}
