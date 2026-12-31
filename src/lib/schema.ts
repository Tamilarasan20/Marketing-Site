/** Builds schema.org JSON-LD for the schema markup generator. Only fields people filled in are written. */

export type SchemaKind = 'faq' | 'product' | 'article';
export type Values = Record<string, string>;
export interface Question { q: string; a: string }

export interface SchemaField { id: string; label: string; required?: boolean; placeholder?: string; type?: 'date' | 'url' | 'number' | 'long'; options?: [value: string, label: string][] }

export const FIELDS: Record<Exclude<SchemaKind, 'faq'>, SchemaField[]> = {
  product: [
    { id: 'name', label: 'Product name', required: true, placeholder: 'Cold Brew Kit' },
    { id: 'description', label: 'Description', type: 'long', placeholder: 'Everything you need to make cold brew at home.' },
    { id: 'image', label: 'Image link', required: true, type: 'url', placeholder: 'https://yourstore.com/kit.jpg' },
    { id: 'price', label: 'Price', required: true, type: 'number', placeholder: '39.00' },
    { id: 'currency', label: 'Currency', required: true, options: ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'INR', 'JPY', 'BRL'].map((c) => [c, c]) },
    { id: 'availability', label: 'Availability', options: [['InStock', 'In stock'], ['OutOfStock', 'Out of stock'], ['PreOrder', 'Pre-order'], ['BackOrder', 'Back order']] },
    { id: 'brand', label: 'Brand', placeholder: 'Your brand' },
    { id: 'sku', label: 'SKU', placeholder: 'CBK-01' },
    { id: 'url', label: 'Website link', type: 'url', placeholder: 'https://yourstore.com/products/kit' },
  ],
  article: [
    { id: 'type', label: 'Kind of article', options: [['BlogPosting', 'Blog post'], ['Article', 'Article'], ['NewsArticle', 'News']] },
    { id: 'headline', label: 'Headline', required: true, placeholder: 'How to make cold brew at home' },
    { id: 'description', label: 'Description', type: 'long', placeholder: 'A simple guide with ratios and times.' },
    { id: 'image', label: 'Image link', type: 'url', placeholder: 'https://yoursite.com/cold-brew.jpg' },
    { id: 'author', label: 'Author', required: true, placeholder: 'Name of the writer' },
    { id: 'publisher', label: 'Publisher', placeholder: 'Your company' },
    { id: 'published', label: 'Published on', required: true, type: 'date' },
    { id: 'modified', label: 'Updated on', type: 'date' },
    { id: 'url', label: 'Website link', type: 'url', placeholder: 'https://yoursite.com/blog/cold-brew' },
  ],
};

export const START: Record<Exclude<SchemaKind, 'faq'>, Values> = {
  product: { currency: 'USD', availability: 'InStock' },
  article: { type: 'BlogPosting' },
};

/** Drops empty values, and objects that hold nothing but their @type. */
function filled(node: Record<string, unknown>): Record<string, unknown> | undefined {
  const entries = Object.entries(node)
    .map(([k, v]) => [k, v && typeof v === 'object' && !Array.isArray(v) ? filled(v as Record<string, unknown>) : v] as const)
    .filter(([, v]) => v !== undefined && v !== '' && !(Array.isArray(v) && !v.length));
  return entries.some(([k]) => !k.startsWith('@')) ? Object.fromEntries(entries) : undefined;
}

export function buildSchema(kind: SchemaKind, values: Values, questions: Question[]) {
  const v = Object.fromEntries(Object.entries(values).map(([k, x]) => [k, x.trim()])) as Values;
  if (kind === 'faq') {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: questions.filter((x) => x.q.trim() && x.a.trim()).map((x) => ({ '@type': 'Question', name: x.q.trim(), acceptedAnswer: { '@type': 'Answer', text: x.a.trim() } })),
    };
  }
  const node = kind === 'product'
    ? {
      '@type': 'Product', name: v.name, description: v.description, image: v.image, sku: v.sku,
      brand: { '@type': 'Brand', name: v.brand },
      // Without a price there is no offer, so the currency and stock alone are left out.
      offers: v.price ? { '@type': 'Offer', price: v.price, priceCurrency: v.currency, availability: v.availability && `https://schema.org/${v.availability}`, url: v.url } : undefined,
    }
    : {
      '@type': v.type || 'BlogPosting', headline: v.headline, description: v.description, image: v.image,
      author: { '@type': 'Person', name: v.author },
      publisher: { '@type': 'Organization', name: v.publisher },
      datePublished: v.published, dateModified: v.modified,
      mainEntityOfPage: v.url,
    };
  return { '@context': 'https://schema.org', ...(filled(node) ?? { '@type': node['@type'] }) };
}

/** What is still missing or looks wrong, in plain words. */
export function schemaProblems(kind: SchemaKind, values: Values, questions: Question[]): string[] {
  if (kind === 'faq') {
    const half = questions.filter((x) => Boolean(x.q.trim()) !== Boolean(x.a.trim())).length;
    if (half) return [`${half} question${half > 1 ? 's are' : ' is'} missing a question or an answer, so ${half > 1 ? 'they are' : 'it is'} left out.`];
    return questions.some((x) => x.q.trim()) ? [] : ['Add at least one question and answer.'];
  }
  const missing = FIELDS[kind].filter((f) => f.required && !values[f.id]?.trim()).map((f) => f.label.toLowerCase());
  const badLinks = FIELDS[kind].filter((f) => f.type === 'url' && values[f.id]?.trim() && !/^https?:\/\/\S+$/i.test(values[f.id].trim())).map((f) => f.label.toLowerCase());
  return [
    ...(missing.length ? [`Still needed: ${missing.join(', ')}.`] : []),
    ...(badLinks.length ? [`Use the full link, starting with https://, for: ${badLinks.join(', ')}.`] : []),
  ];
}

/** The tag to paste. "<" is escaped so text such as </script> cannot end the tag early. */
export const schemaTag = (schema: object) => `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2).replace(/</g, '\\u003c')}\n</script>`;
