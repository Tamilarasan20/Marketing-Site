import { cloneElement, isValidElement, type ElementType, type Key, type ReactElement, type ReactNode } from "react";
import * as React from "react/jsx-runtime";
import { findText, hasWords, keyOf, maskNumbers } from "./dictionary";
import { ENGLISH, isTranslatedPath, localHref } from "./languages";
import { active, collect, dictionary, language, translate } from "./text";

/**
 * Every JSX element of the site is created here (`jsxImportSource` in vite.config.ts). On an English
 * page this is React's own runtime. On a translated page it swaps the texts for their translation
 * and points links at the translated pages, so components keep plain English text.
 */
type Props = Record<string, unknown>;
type Create = (type: ElementType, props: Props, key?: Key) => ReactElement;

const TEXT_PROPS = ["aria-label", "title", "alt", "placeholder"];

/** The English text of elements that hold only text, for sentences with a tag inside. */
const englishText = new WeakMap<object, string>();

const isText = (node: unknown): node is string | number => typeof node === "string" || typeof node === "number";
const isEmpty = (node: unknown) => node === null || node === undefined || typeof node === "boolean";

function plainText(node: unknown): string | undefined {
  if (!isValidElement<{ children?: unknown }>(node)) return undefined;
  return englishText.get(node) ?? (typeof node.props.children === "string" ? node.props.children : undefined);
}

/** `Pricing for every stage of <0>growth</0>`: one text, so the translation can use its own word order. */
function translateSentence(nodes: unknown[]): ReactNode[] | undefined {
  const elements = nodes.filter((n) => !isText(n) && !isEmpty(n));
  const inner = elements.map(plainText);
  if (!inner.some((t) => t && hasWords(t)) || !nodes.some((n) => typeof n === "string" && hasWords(n))) return undefined;
  let at = 0;
  const key = keyOf(
    nodes
      .map((n) => {
        if (isEmpty(n)) return "";
        if (isText(n)) return String(n);
        const text = inner[at];
        return text ? `<${at}>${text}</${at++}>` : `<${at++}/>`;
      })
      .join(""),
  );
  if (collect) {
    collect(key, 1);
    for (const text of inner) if (text && hasWords(text)) collect(keyOf(text), -1);
    return nodes as ReactNode[];
  }
  const found = dictionary && findText(key, dictionary, language);
  if (!found) return undefined;
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of found.matchAll(/<(\d+)>(.*?)<\/\1>|<(\d+)\/>/g)) {
    const element = elements[Number(m[1] ?? m[3])];
    out.push(found.slice(last, m.index), m[2] !== undefined && isValidElement(element) ? cloneElement(element, undefined, m[2]) : (element as ReactNode));
    last = m.index + m[0].length;
  }
  out.push(found.slice(last));
  return out;
}

/** `{12} {"credits"}` is several children but one text, "12 credits". */
function translateRun(run: (string | number)[]): ReactNode[] {
  const text = run.join("");
  if (!hasWords(text)) return run.map((part) => translate(String(part)));
  if (collect) {
    collect(run.some((part) => typeof part === "number") ? maskNumbers(keyOf(text)).key : keyOf(text), 1);
    return run;
  }
  const whole = dictionary && findText(text, dictionary, language);
  return whole === undefined ? run.map((part) => translate(String(part))) : [whole];
}

function translateChildren(children: unknown): unknown {
  if (typeof children === "string") return translate(children);
  if (!Array.isArray(children)) return children;
  const sentence = translateSentence(children);
  if (sentence) return sentence;
  const out: unknown[] = [];
  let run: (string | number)[] = [];
  const flush = () => {
    if (run.length) out.push(...translateRun(run));
    run = [];
  };
  for (const child of children) {
    if (isText(child)) run.push(child);
    else {
      flush();
      out.push(Array.isArray(child) ? translateChildren(child) : child);
    }
  }
  flush();
  return out;
}

/** English-only pages (blog, tools…) are outside the language's part of the site, so they get a full address. */
const routerTarget = (to: string) => (language !== ENGLISH && to.startsWith("/") && !isTranslatedPath(to) ? window.location.origin + to : to);

function translateProps(props: Props, type: unknown): Props {
  const next: Props = { ...props };
  for (const name of TEXT_PROPS) if (typeof props[name] === "string") next[name] = translate(props[name]);
  if (typeof props.to === "string") next.to = routerTarget(props.to);
  if (type === "a" && typeof props.href === "string" && !props.hrefLang) next.href = localHref(props.href, language);
  if ("children" in props) next.children = translateChildren(props.children);
  return next;
}

/** Text reaches the page through tags, fragments and library components; the site's own components only pass it on. */
export function translating(create: Create): Create {
  if (!active) return create;
  return (type, props, key) => {
    if (typeof type === "function" || props.translate === "no") return create(type, props, key);
    const element = create(type, translateProps(props, type), key);
    const { children } = props;
    if (typeof children === "string") englishText.set(element, children);
    else if (Array.isArray(children) && children.every((c) => isText(c) || isEmpty(c))) englishText.set(element, children.filter(isText).join(""));
    return element;
  };
}

export const Fragment = React.Fragment;
export const jsx = translating(React.jsx as Create);
export const jsxs = translating(React.jsxs as Create);
