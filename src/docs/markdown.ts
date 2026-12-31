/**
 * The small part of Markdown the docs use, read into blocks. The page (DocsArticle.tsx), the search and the
 * plain copies at /docs/<slug>.md all come from the same text.
 *
 * Extras on top of Markdown:
 *   ```ask Sam      a message to send to a teammate, with a copy button
 *   ```cards        one card a line: Title | text | /link | teammate (the teammate adds a face and a colour)
 *   ```chat Sam     a sample chat, one part a line: "you:", "doing:", "say:", "card:", "row: label | value | bar 0-100", "button:"
 *   > text          a note
 */
export type Block =
  | { type: "heading"; level: 2 | 3; id: string; text: string }
  | { type: "text"; text: string }
  | { type: "list"; ordered: boolean; start: number; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "code"; text: string }
  | { type: "ask"; who: string; text: string }
  | { type: "cards"; cards: { title: string; text: string; href: string; who?: string }[] }
  | { type: "chat"; who: string; lines: ChatLine[] }
  | { type: "note"; text: string }
  | { type: "image"; alt: string; src: string };

export interface ChatLine {
  kind: "you" | "doing" | "say" | "card" | "row" | "button";
  text: string;
  value?: string;
  /** Length of the bar under a row, 0 to 100. */
  bar?: number;
}
const CHAT_KINDS = ["you", "doing", "say", "card", "row", "button"];

function readChatLine(line: string): ChatLine {
  const at = line.indexOf(":"), kind = line.slice(0, at);
  if (!CHAT_KINDS.includes(kind)) throw new Error(`A sample chat line needs one of ${CHAT_KINDS.join(", ")}: "${line}"`);
  const [text = "", value, bar] = line.slice(at + 1).split("|").map((x) => x.trim());
  return { kind: kind as ChatLine["kind"], text, value, bar: bar ? Number(bar) : undefined };
}

export type Inline = { type: "text" | "bold" | "code"; text: string } | { type: "link"; text: string; href: string };

export const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const cells = (line: string) => line.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());
const STARTS = /^(#{2,3} |[-*] |\d+\. |\||>|```|!\[)/;

export function readBlocks(source: string): Block[] {
  const lines = source.split("\n");
  const blocks: Block[] = [];
  let i = 0;
  const take = (test: (line: string) => boolean) => {
    const taken: string[] = [];
    while (i < lines.length && test(lines[i]!)) taken.push(lines[i++]!);
    return taken;
  };
  while (i < lines.length) {
    const line = lines[i]!;
    const heading = /^(#{2,3}) (.+?)(?: \{#([\w-]+)\})?$/.exec(line);
    const image = /^!\[(.*)\]\((\S+)\)$/.exec(line);
    if (!line.trim()) i++;
    else if (heading) {
      blocks.push({ type: "heading", level: heading[1]!.length as 2 | 3, id: heading[3] ?? slugify(heading[2]!), text: heading[2]! });
      i++;
    } else if (image) {
      blocks.push({ type: "image", alt: image[1]!, src: image[2]! });
      i++;
    } else if (line.startsWith("```")) {
      const [kind = "", ...rest] = line.slice(3).trim().split(" ");
      i++;
      const body = take((l) => !l.startsWith("```"));
      i++;
      if (kind === "ask") blocks.push({ type: "ask", who: rest.join(" "), text: body.join("\n") });
      else if (kind === "cards") blocks.push({ type: "cards", cards: body.filter(Boolean).map((l) => { const [title = "", text = "", href = "", who] = l.split("|").map((x) => x.trim()); return { title, text, href, who }; }) });
      else if (kind === "chat") blocks.push({ type: "chat", who: rest.join(" "), lines: body.filter(Boolean).map(readChatLine) });
      else blocks.push({ type: "code", text: body.join("\n") });
    } else if (line.startsWith("|")) {
      const [head, , ...rows] = take((l) => l.startsWith("|")).map(cells);
      blocks.push({ type: "table", head: head!, rows });
    } else if (line.startsWith(">")) blocks.push({ type: "note", text: take((l) => l.startsWith(">")).map((l) => l.replace(/^> ?/, "")).join(" ") });
    else if (/^[-*] /.test(line)) blocks.push({ type: "list", ordered: false, start: 1, items: take((l) => /^[-*] /.test(l)).map((l) => l.slice(2)) });
    else if (/^\d+\. /.test(line)) blocks.push({ type: "list", ordered: true, start: Number.parseInt(line, 10), items: take((l) => /^\d+\. /.test(l)).map((l) => l.replace(/^\d+\. /, "")) });
    else {
      i++;
      blocks.push({ type: "text", text: [line, ...take((l) => Boolean(l.trim()) && !STARTS.test(l))].join(" ") });
    }
  }
  return blocks;
}

export function readInline(text: string): Inline[] {
  return text.split(/(\*\*.+?\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/).filter(Boolean).map((part): Inline => {
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (link) return { type: "link", text: link[1]!, href: link[2]! };
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return { type: "bold", text: part.slice(2, -2) };
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return { type: "code", text: part.slice(1, -1) };
    return { type: "text", text: part };
  });
}

export const plain = (text: string) => readInline(text).map((part) => part.text).join("");

/** The words of a block, for search. */
export function blockText(block: Block): string {
  switch (block.type) {
    case "list": return block.items.map(plain).join(" ");
    case "table": return [block.head, ...block.rows].flat().map(plain).join(" ");
    case "cards": return block.cards.map((c) => `${c.title} ${c.text}`).join(" ");
    case "chat": return block.lines.map((l) => `${l.text} ${l.value ?? ""}`).join(" ");
    case "image": return "";
    case "code": return block.text;
    default: return plain(block.text);
  }
}

/** Questions under a "Questions" heading, for FAQ data in search engines and AI apps. */
export function questions(blocks: Block[]): { q: string; a: string }[] {
  const start = blocks.findIndex((b) => b.type === "heading" && b.level === 2 && b.text === "Questions");
  if (start < 0) return [];
  const found: { q: string; a: string }[] = [];
  for (const block of blocks.slice(start + 1)) {
    const last = found[found.length - 1];
    if (block.type === "heading" && block.level === 2) break;
    if (block.type === "heading") found.push({ q: block.text, a: "" });
    else if (last) last.a = `${last.a} ${blockText(block)}`.trim();
  }
  return found;
}

/** Plain Markdown that any reader or AI app understands, with full addresses. */
export function toMarkdown(blocks: Block[], site: string): string {
  const full = (text: string) => text.replace(/\]\(\//g, `](${site}/`);
  return blocks.map((block) => {
    switch (block.type) {
      case "heading": return `${"#".repeat(block.level)} ${block.text}`;
      case "text": return full(block.text);
      case "list": return block.items.map((item, n) => `${block.ordered ? `${block.start + n}.` : "-"} ${full(item)}`).join("\n");
      case "table": return [block.head, block.head.map(() => "---"), ...block.rows].map((row) => `| ${row.map(full).join(" | ")} |`).join("\n");
      case "code": return `\`\`\`\n${block.text}\n\`\`\``;
      case "ask": return `Message to send to ${block.who}:\n\n> ${block.text.replace(/\n/g, "\n> ")}`;
      case "cards": return block.cards.map((c) => `- [${c.title}](${c.href.startsWith("/") ? site : ""}${c.href}): ${c.text}`).join("\n");
      case "chat": return `Sample chat with made-up numbers:\n\n${block.lines.filter((l) => l.kind !== "doing").map((l) => {
        if (l.kind === "you") return `> **You:** ${l.text}`;
        if (l.kind === "say") return `> **${block.who}:** ${l.text}`;
        if (l.kind === "card") return `> **${l.text}**`;
        return l.kind === "row" ? `> - ${l.text}${l.value ? `: ${l.value}` : ""}` : `> [${l.text}]`;
      }).join("\n>\n")}`;
      case "note": return `> ${full(block.text)}`;
      case "image": return `![${block.alt}](${site}${block.src})`;
    }
  }).join("\n\n");
}
