import { findText, hasWords, localNumbers, type Dictionary } from "./dictionary";
import { localHref, type SiteLanguage } from "./languages";

/** Gives the translation of an English text, or undefined to keep the English. */
type Find = (text: string) => string | undefined;

type Node = { raw: string; kind: "text" } | { raw: string; kind: "atom" } | { raw: string; kind: "element"; close: string; children: Node[] };

const TOKEN = /<!--[\s\S]*?-->|<(script|style|svg)\b[\s\S]*?<\/\1>|<\/?[a-zA-Z](?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+/g;
const VOID = /^<(area|br|col|hr|img|input|link|meta|source|track|wbr)\b|\/>$/;
const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", middot: "·", rarr: "→", hellip: "…", times: "×", rsquo: "’" };

const decode = (html: string) =>
  html.replace(/&(?:#(\d+)|(\w+));/g, (raw, code, name) => {
    const text = code ? String.fromCodePoint(Number(code)) : ENTITIES[name];
    if (text === undefined) throw new Error(`site text: unknown HTML entity ${raw}`);
    return text;
  });
const encode = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function parse(html: string): Node[] {
  const root: Node[] = [];
  const open: { name: string; node: Extract<Node, { kind: "element" }> }[] = [];
  const add = (node: Node) => (open[open.length - 1]?.node.children ?? root).push(node);
  for (const [raw] of html.matchAll(TOKEN)) {
    const name = /^<\/?([a-zA-Z][\w-]*)/.exec(raw)?.[1]?.toLowerCase();
    if (!name) add({ raw, kind: raw.startsWith("<") ? "atom" : "text" });
    else if (raw.startsWith("</")) {
      const last = open.pop();
      if (last?.name !== name) throw new Error(`site text: </${name}> closes <${last?.name}> in home-2/index.html`);
      last.node.close = raw;
    } else if (VOID.test(raw) || /^(script|style|svg)$/.test(name)) add({ raw, kind: "atom" });
    else {
      const node = { raw, kind: "element" as const, close: "", children: [] };
      add(node);
      open.push({ name, node });
    }
  }
  if (open.length) throw new Error(`site text: <${open[open.length - 1]?.name}> is not closed in home-2/index.html`);
  return root;
}

const isKept = (node: Node) => /^<[^>]*\stranslate="no"/.test(node.raw);
const says = (node: Node): boolean => (node.kind === "text" ? hasWords(decode(node.raw)) : node.kind === "element" && !isKept(node) && node.children.some(says));

/**
 * Translates an HTML page that is not built with React (home-2/index.html). A text and the inline tags
 * in it are one entry, written as in jsx-runtime.ts: `Add <0>three</0> posts`.
 */
export function translateHtml(html: string, language: SiteLanguage, find: Find): string {
  const tag = (raw: string) =>
    raw
      .replace(/(\s(?:alt|title|aria-label|placeholder)=")([^"]+)"/g, (all, name, value) => {
        const text = decode(value);
        const found = hasWords(text) ? find(text) : undefined;
        return found === undefined ? all : `${name}${encode(found).replace(/"/g, "&quot;")}"`;
      })
      .replace(/(\shref=")([^"]+)"/, (all, name, href) => (/\shreflang=/.test(raw) ? all : `${name}${encode(localHref(decode(href), language))}"`));

  const render = (node: Node): string => {
    if (node.kind === "text") return localNumbers(node.raw, language);
    if (isKept(node)) return node.raw + (node.kind === "element" ? node.children.map(render).join("") + node.close : "");
    if (node.kind === "atom") return /^<script>/.test(node.raw) ? translateScript(node.raw, find) : /^<(script|style|svg|!)/.test(node.raw) ? node.raw : tag(node.raw);
    return tag(node.raw) + content(node.children) + node.close;
  };

  const content = (nodes: Node[]): string => {
    if (!nodes.some((n) => n.kind === "text" && says(n))) return nodes.map(render).join("");
    const tags: [open: string, close: string][] = [];
    const write = (list: Node[]): string =>
      list
        .map((n) => {
          if (n.kind === "text") return decode(n.raw);
          const at = tags.length;
          if (n.kind === "element" && says(n)) {
            tags.push([tag(n.raw), n.close]);
            return `<${at}>${write(n.children)}</${at}>`;
          }
          tags.push([render(n), ""]);
          return `<${at}/>`;
        })
        .join("");
    const text = write(nodes);
    const found = find(text);
    if (found === undefined) return nodes.map(render).join("");
    return found
      .split(/(<\/?\d+\/?>)/)
      .map((part, i) => (i % 2 ? (tags[Number(/\d+/.exec(part))]?.[part.startsWith("</") ? 1 : 0] ?? "") : encode(part)))
      .join("");
  };

  return content(parse(html));
}

const STRING = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|'((?:\\.|[^'\\\n])*)'|"((?:\\.|[^"\\\n])*)"/g;
/** Strings in the page's script that visitors never see but that look like words, and one they see that does not. */
const NOT_SHOWN = new Set(["Escape"]);
const SHOWN = new Set(["free"]);

function isShown(text: string) {
  if (NOT_SHOWN.has(text)) return false;
  if (SHOWN.has(text) || text.includes("\n")) return true;
  return /^[\p{L} ][\p{L}\d ,.:;'’?!()&+-]*$/u.test(text) && /\p{L}{2}/u.test(text) && (/\s/.test(text) || /^\p{Lu}/u.test(text));
}

/** The home page's script writes a few texts itself (the demo, the setup steps, the buttons). */
function translateScript(script: string, find: Find): string {
  return script.replace(STRING, (raw, single, double) => {
    const body: string | undefined = single?.replace(/\\'/g, "'").replace(/"/g, '\\"') ?? double;
    if (!body) return raw;
    const text: string = JSON.parse(`"${body}"`);
    if (!isShown(text)) return raw;
    const lines = text.split("\n");
    const found = lines.map((line) => (hasWords(line) ? find(line) : undefined));
    if (found.every((line) => line === undefined)) return raw;
    return JSON.stringify(found.map((line, i) => line ?? lines[i]).join("\n")).replace(/</g, "\\u003c");
  });
}

/** `find` for a language's own texts. */
export const finder = (dictionary: Dictionary, language: SiteLanguage): Find => (text) => findText(text, dictionary, language);
