// Translates the landing pages (src/i18n/site). Run it after changing a text on one of them:
//
//   pnpm build && pnpm translate          every language, only the texts that have no translation yet
//   pnpm translate de fr --jobs 4         some languages
//   pnpm translate --list                 only write the texts to node_modules/.cache/site-texts-all.json
//
// It lists the texts by rendering every landing page, adds the ones that show later (tabs, menus,
// messages) from the source of the same files, and has the local Claude CLI translate what is missing.
// The results are committed like code. A text without a translation shows in English.
import { execFile } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { Writable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import ts from 'typescript';
import { createServer } from 'vite';

// The source files that the landing pages load.
const loaded = new Set();
const pages = {
  name: 'landing-pages',
  transform: (_code, id) => void loaded.add(id),
  // The copy of the router that Vite gives the pages; Node would load a second one.
  resolveId: (id) => (id === 'pages-router' ? '\0pages-router' : undefined),
  load: (id) => (id === '\0pages-router' ? "export { createMemoryRouter, RouterProvider } from 'react-router'" : undefined),
};

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, 'node_modules/.cache');
const BUILD_LIST = join(CACHE, 'site-texts.json');
const localeFile = (code) => join(ROOT, 'src/i18n/site/locales', `${code}.json`);

const TERMS = {
  es: `Spanish that reads naturally in both Latin America and Spain: informal tú (never usted, vos or vosotros), buttons in the infinitive, sentence case, no exclamation marks, no em dashes. AI is "IA". Loraloop and Lora take no article. brand "marca", post "publicación", draft "borrador", approve "aprobar", approval queue "cola de aprobación", credits "créditos", plan "plan", ad "anuncio", ads "anuncios", campaign "campaña", ad spend "inversión publicitaria", reach "alcance", audience "público", flow "flujo", workflow "flujo de trabajo", subject line "asunto", team "equipo", website "sitio web", email "correo" (the channel: "email"), briefing "resumen", report "informe", agency "agencia", media buyer "media buyer", ecommerce "ecommerce", log in "iniciar sesión", get started "empezar", pricing "precios", month "mes", seat "usuario", skill "habilidad", AI search "búsqueda con IA", market intelligence "inteligencia de mercado".`,
  'pt-br': `Brazilian Portuguese: você, buttons in the infinitive, sentence case, no exclamation marks, no em dashes. AI is "IA". Loraloop is feminine ("a Loraloop"); Lora, Angie, Sophie and Clara are names without an article. brand "marca", post "post", draft "rascunho", approve "aprovar", approval queue "fila de aprovação", credits "créditos", plan "plano", ad "anúncio", campaign "campanha", ad spend "investimento em anúncios", reach "alcance", audience "público", flow "fluxo", workflow "fluxo de trabalho", subject line "assunto", team "equipe", website "site", email "e-mail", briefing "resumo", report "relatório", agency "agência", media buyer "gestor de tráfego", ecommerce "e-commerce", log in "entrar", get started "começar", pricing "preços", month "mês", seat "usuário", skill "habilidade", AI search "busca com IA", market intelligence "inteligência de mercado".`,
  fr: `French: vous (never tu), buttons in the infinitive, sentence case, no exclamation marks, no em dashes, quotation marks « », and a no-break space (U+00A0) before : ; ? % and inside « ». AI is "IA". Loraloop, Lora, Angie, Sophie and Clara take no article. brand "marque", post "publication", draft "brouillon", approve "approuver", approval queue "file d'approbation", credits "crédits", plan "forfait" (a marketing plan is "plan"), ad "publicité", campaign "campagne", ad spend "budget publicitaire", reach "portée", audience "audience", flow "flux", workflow "workflow", subject line "objet", team "équipe", website "site web", email "e-mail", briefing "briefing", report "rapport", agency "agence", media buyer "media buyer", ecommerce "e-commerce", log in "se connecter", get started "commencer", pricing "tarifs", month "mois", seat "utilisateur", skill "compétence", AI search "recherche par IA", market intelligence "veille de marché".`,
  de: `German: informal du (never Sie; du, dein in lower case), buttons in the infinitive ("Plan ansehen"), quotation marks „“, no exclamation marks, no em dashes. AI is "KI". Loraloop, Lora, Angie, Sophie and Clara take no article. Prefer short words and hyphenated compounds over very long ones. brand "Marke", post "Post", draft "Entwurf", approve "freigeben", approval "Freigabe", approval queue "Freigabeliste", credits "Credits", plan "Tarif" (a marketing plan is "Plan"), ad "Anzeige", campaign "Kampagne", ad spend "Werbebudget", reach "Reichweite", audience "Zielgruppe", flow "Flow", workflow "Workflow", subject line "Betreff", team "Team", website "Website", email "E-Mail", briefing "Briefing", report "Bericht", agency "Agentur", media buyer "Media Buyer", ecommerce "E-Commerce", log in "einloggen", get started "loslegen", pricing "Preise", month "Monat", seat "Nutzer", skill "Skill", AI search "KI-Suche", market intelligence "Marktanalyse".`,
};

const NAMES = [
  'Loraloop', 'Lora', 'Angie', 'Sophie', 'Clara', 'Claude', 'ChatGPT', 'Grok', 'Manus', 'Perplexity', 'Gemini', 'Google', 'Meta', 'Instagram', 'Facebook',
  'TikTok', 'LinkedIn', 'YouTube', 'Shopify', 'Klaviyo', 'Mailchimp', 'Slack', 'HubSpot', 'Notion', 'Stripe', 'Zapier', 'MCP', 'SEO', 'GEO', 'AEO', 'ROAS', 'CPA',
];

const args = process.argv.slice(2);
const jobs = Number(args.includes('--jobs') ? args.splice(args.indexOf('--jobs'), 2)[1] : 6);
const listOnly = args.includes('--list');
const wanted = args.filter((a) => !a.startsWith('--'));

/** Every text of the landing pages, in page order. */
async function listTexts() {
  if (!existsSync(BUILD_LIST)) throw new Error('Run `pnpm build` first: it lists the texts of the home page and of the search results.');
  const counts = new Map();
  globalThis.__SITE_COLLECT__ = (text, count) => counts.set(text, (counts.get(text) ?? 0) + count);
  const server = await createServer({ root: ROOT, plugins: [pages], server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
  try {
    const { TRANSLATED_PATHS, TRANSLATIONS } = await server.ssrLoadModule('/src/i18n/site/languages.ts');
    const { hasWords, keyOf, localNumbers, maskNumbers } = await server.ssrLoadModule('/src/i18n/site/dictionary.ts');
    const { routes } = await server.ssrLoadModule('/src/app/routes.tsx');
    const { createMemoryRouter, RouterProvider } = await server.ssrLoadModule('pages-router');
    // "/" is home-2/index.html; the build lists its texts.
    for (const path of TRANSLATED_PATHS.slice(1)) await render(createElement(RouterProvider, { router: createMemoryRouter(routes, { initialEntries: [path] }) }), path);
    const files = [...loaded].filter((file) => file.startsWith(join(ROOT, 'src/app')) && /\.tsx?$/.test(file));
    const later = files.flatMap((file) => sourceTexts(file)).map(keyOf).filter(hasWords);
    const built = JSON.parse(readFileSync(BUILD_LIST, 'utf8'));
    const rendered = [...counts].filter(([, count]) => count > 0).map(([text]) => text);
    const all = new Set([...built, ...rendered, ...later]);
    // One entry for every amount: "Billed ${0} yearly" covers "Billed $891 yearly".
    const texts = [...all].filter((text) => {
      const { key, numbers } = maskNumbers(text);
      return !numbers.length || key === text || !all.has(key);
    });
    return { languages: TRANSLATIONS, localNumbers, texts, later: later.filter((text) => !counts.has(text) && !built.includes(text)) };
  } finally {
    await server.close();
  }
}

function render(page, path) {
  return new Promise((done, fail) => {
    const sink = new Writable({ write: (_chunk, _encoding, next) => next() });
    sink.on('finish', done);
    const { pipe } = renderToPipeableStream(page, { onAllReady: () => pipe(sink), onError: (error) => fail(new Error(`${path}: ${error.message}`, { cause: error })) });
  });
}

const NOT_TEXT_PROPS = /^(className|class|style|fontFamily|d|viewBox|href|to|src|srcSet|id|key|type|name|rel|target|role|slug|path|icon|logo|color|tint|accent|location|autoComplete|transform|poster|ease|variant|tone|size|kind|family|background|boxShadow)$|^data-|^aria-(labelledby|describedby|controls|live|current)$/;
const TEXT_PROPS = /^(children|title|alt|placeholder|aria-label|label|text|body|lead|rest|q|a|description|summary|heading|subhead|tagline|note|cta|kicker)$/;

/** The texts in a source file, as the JSX runtime will see them. */
function sourceTexts(file) {
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), { fileName: file, compilerOptions: { jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext } });
  const out = [];
  const isElement = (node) => ts.isCallExpression(node) && ts.isIdentifier(node.expression) && /^_jsxs?$/.test(node.expression.text);
  const childrenOf = (node) => node.arguments[1]?.properties?.find((p) => p.name?.text === 'children')?.initializer;
  const plain = (node) => {
    if (!isElement(node)) return undefined;
    const children = childrenOf(node);
    if (children && ts.isStringLiteralLike(children)) return children.text;
    return children && ts.isArrayLiteralExpression(children) && children.elements.every(ts.isStringLiteralLike) ? children.elements.map((e) => e.text).join('') : undefined;
  };
  const visit = (node, prop) => {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) return;
    if (ts.isBinaryExpression(node) && /^[!=]==?$/.test(node.operatorToken.getText())) return;
    if (ts.isElementAccessExpression(node)) return visit(node.expression, prop);
    if (ts.isCallExpression(node) && /^(cn|clsx|require|URL|goal|track\w*|getElementById|querySelector\w*|addEventListener|matchMedia|setAttribute|getAttribute|removeItem|getItem|setItem)$/.test(node.expression.name?.text ?? node.expression.text ?? '')) return;
    if (ts.isPropertyAssignment(node)) {
      const name = node.name.text ?? '';
      if (NOT_TEXT_PROPS.test(name)) return isShownName(name, node.initializer) ? visit(node.initializer, name) : undefined;
      return visit(node.initializer, name);
    }
    if (ts.isStringLiteralLike(node)) {
      if (looksLikeText(node.text, prop)) out.push(node.text);
      return;
    }
    if (ts.isArrayLiteralExpression(node) && prop === 'children') {
      const parts = node.elements;
      const inner = parts.map(plain);
      if (parts.some((p, i) => inner[i]) && parts.some((p) => ts.isStringLiteralLike(p) && /\p{L}/u.test(p.text)) && parts.every((p) => ts.isStringLiteralLike(p) || isElement(p))) {
        let at = 0;
        out.push(parts.map((p, i) => (ts.isStringLiteralLike(p) ? p.text : inner[i] ? `<${at}>${inner[i]}</${at++}>` : `<${at++}/>`)).join(''));
        parts.forEach((p, i) => { if (isElement(p) && inner[i] === undefined) visit(p); });
        return;
      }
    }
    if (isElement(node)) return visit(node.arguments[1]);
    ts.forEachChild(node, (child) => visit(child, ts.isObjectLiteralExpression(node) ? undefined : prop));
  };
  // `name` and `type` hold texts in some data files ("Growth", "Product launch").
  const isShownName = (name, value) => (name === 'name' || name === 'type') && ts.isStringLiteralLike(value) && /^[A-Z]/.test(value.text);
  visit(ts.createSourceFile(file, outputText, ts.ScriptTarget.ESNext, true));
  return out;
}

function looksLikeText(text, prop) {
  if (!/\p{L}{2}/u.test(text) || /^(https?:|\/|#|\.|use |--|@)/.test(text) || /[{}[\]_=]|::|^\S*[a-z][A-Z]\S*$|^[\w-]+(\.[\w-]+)+$/.test(text)) return false;
  if (/(^|\s)(flex|grid|block|inline|absolute|relative|hidden|sr-only|size-\d|[a-z]+-\[|(?:sm|md|lg|hover|group):|(?:text|bg|px|py|mt|mb|p|m|w|h|gap|rounded|border|shadow|min|max)-[\w[])/.test(text)) return false;
  if (/sans-serif|monospace|^\d+(px|ms|s|rem|%)|^M\d+ |cubic-bezier|rgba?\(|var\(/.test(text)) return false;
  if (TEXT_PROPS.test(prop ?? '')) return true;
  return /^[\p{Lu}\d$“"'(+]/u.test(text) && !/^[A-Z][A-Z_]+$/.test(text) && !/^(Enter|Escape|Tab|Arrow\w+|Content-Type|POST|GET|Space)$/.test(text);
}

/** Number format and French spacing, the same everywhere. */
function tidy(english, text, language, localNumbers) {
  let out = text;
  for (const number of new Set(english.match(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+\.\d+/g))) out = out.replace(new RegExp(`(?<![\\d.,])${number.replace('.', '\\.')}(?![\\d]|[.,]\\d)`, 'g'), () => localNumbers(number, language));
  if (language.code !== 'fr') return out;
  return out.replace(/(\p{L})'(?=\p{L})/gu, '$1’').replace(/ (?=[:;?!%»](?:[\s<).,]|$))/g, '\u00a0').replace(/« /g, '«\u00a0');
}

const placeholders = (text) => [...text.matchAll(/\{\d+\}|<\/?\d+\/?>/g)].map(([m]) => m).sort().join(' ');

function problemsOf(source, answer) {
  return Object.entries(source).flatMap(([id, english]) => {
    const text = answer[id];
    if (typeof text !== 'string' || !text.trim()) return [`${id}: the translation is missing`];
    const problems = [];
    if (placeholders(text) !== placeholders(english)) problems.push(`${id}: keep exactly these marks: ${placeholders(english) || 'none'}`);
    if (/[—]/.test(text) && !/[—]/.test(english)) problems.push(`${id}: no em dashes`);
    for (const name of NAMES) if (new RegExp(`\\b${name}\\b`).test(english) && !text.includes(name)) problems.push(`${id}: keep the name ${name}`);
    return problems;
  });
}

function askClaude(prompt) {
  return new Promise((done, fail) => {
    const child = execFile(
      'claude',
      ['-p', '--model', 'sonnet', '--output-format', 'text', '--safe-mode', '--restricted', '--strict-mcp-config', '--disable-slash-commands', '--tools', '', '--no-session-persistence'],
      { cwd: ROOT, timeout: 300_000, maxBuffer: 16 * 1024 * 1024 },
      (error, stdout) => (error ? fail(error) : done(stdout)),
    );
    child.stdin.end(prompt);
  });
}

async function translateBatch(language, texts, memory) {
  const source = Object.fromEntries(texts.map((text, i) => [String(i + 1), text]));
  let problems = [];
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const prompt = `Translate the texts of loraloop.com, the website of Loraloop, into ${language.label} (${language.tag}). Loraloop is an AI marketing team for small businesses: Lora (marketing lead), Angie (ads), Sophie (SEO and AI search) and Clara (email).

Write what a good native copywriter would put on the page: natural, plain and short, with the same meaning and the same claims. Do not translate word by word and do not add anything. Many texts are headings, buttons and labels in small boxes, so stay close to the length of the English.

${TERMS[language.code]}

Rules:
- The texts are in page order. A text that starts in lower case, or an unfinished one, continues the text next to it: translate them so that they read as one sentence in that order.
- Keep marks such as {0}, <0>…</0> and <0/> exactly once each. {0} is a number. Words between <0> and </0> are highlighted: put the marks around the words that carry the same meaning, in the place your sentence needs.
- Keep product, company and people names, web addresses, email addresses, @names and code as they are. Sample brands and sample people keep their names; sample posts, emails and ads are translated.
- Prices stay in US dollars, written like $39.
- If a text is only a name, a code or a class name, return it unchanged.
${memory.length ? `\nAlready used on this site, for the same words:\n${memory.map(([en, text]) => `- ${en} = ${text}`).join('\n')}\n` : ''}${problems.length ? `\nYour last answer had these problems, fix them:\n${problems.slice(0, 30).join('\n')}\n` : ''}
Answer with one JSON object only, no code fence: the same keys, each with its translation.

${JSON.stringify(source, null, 1)}`;
    try {
      const raw = await askClaude(prompt);
      const answer = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
      problems = problemsOf(source, answer);
      if (!problems.length || attempt === 3) {
        const bad = new Set(problems.map((p) => p.split(':')[0]));
        if (bad.size) console.warn(`${language.code}: left ${bad.size} in English: ${problems.slice(0, 3).join('; ')}`);
        return Object.entries(source).filter(([id]) => !bad.has(id)).map(([id, text]) => [text, answer[id].trim()]);
      }
    } catch (error) {
      problems = [`the answer was not one JSON object (${String(error.message).slice(0, 120)})`];
    }
  }
  console.warn(`${language.code}: a batch of ${texts.length} texts failed: ${problems[0]}`);
  return [];
}

function batchesOf(texts) {
  const batches = [];
  let size = 0;
  for (const text of texts) {
    if (!batches.length || batches.at(-1).length >= 50 || size + text.length > 4500) {
      batches.push([]);
      size = 0;
    }
    batches.at(-1).push(text);
    size += text.length;
  }
  return batches;
}

const { languages, localNumbers, texts, later } = await listTexts();
writeFileSync(join(CACHE, 'site-texts-all.json'), JSON.stringify({ texts, later }, null, 1));
console.log(`${texts.length} texts, ${later.length} of them only found in the source`);

if (!listOnly) {
  const work = [];
  for (const language of languages.filter(({ code }) => !wanted.length || wanted.includes(code))) {
    const known = JSON.parse(readFileSync(localeFile(language.code), 'utf8'));
    const save = () => writeFileSync(localeFile(language.code), `${JSON.stringify(Object.fromEntries(texts.filter((text) => known[text]).map((text) => [text, tidy(text, known[text], language, localNumbers)])), null, 2)}\n`);
    save();
    for (const batch of batchesOf(texts.filter((text) => !known[text]))) work.push({ language, batch, known, save });
  }
  console.log(`${work.length} batches`);
  let left = work.length;
  await Promise.all(Array.from({ length: jobs }, async () => {
    for (let item = work.shift(); item; item = work.shift()) {
      const { language, batch, known, save } = item;
      const memory = Object.entries(known).filter(([en]) => en.length <= 24 && batch.some((text) => text.toLowerCase().includes(en.toLowerCase()))).slice(0, 60);
      Object.assign(known, Object.fromEntries(await translateBatch(language, batch, memory)));
      save();
      console.log(`${language.code} done, ${--left} batches left`);
    }
  }));
}
