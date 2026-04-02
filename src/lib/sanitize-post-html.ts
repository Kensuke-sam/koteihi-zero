import sanitizeHtml from "sanitize-html";

export const allowedAnchorRelTokens = [
  "noopener",
  "noreferrer",
  "nofollow",
  "sponsored",
] as const;

export const allowedPostHtmlTags = [
  "a",
  "br",
  "div",
  "h2",
  "h3",
  "li",
  "ol",
  "p",
  "path",
  "span",
  "strong",
  "svg",
  "table",
  "tbody",
  "td",
  "th",
  "thead",
  "tr",
  "ul",
] as const;

export const allowedPostHtmlAttributes: Record<string, string[]> = {
  "*": ["class", "id"],
  a: ["href", "target", "rel"],
  svg: ["class", "fill", "viewBox", "stroke"],
  path: ["d", "fill", "stroke", "stroke-linecap", "stroke-linejoin", "stroke-width"],
};

const allowedRelTokens = new Set<string>(allowedAnchorRelTokens);

function normalizeAnchorRel(rel?: string) {
  const tokens = (rel ?? "")
    .split(/\s+/)
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean)
    .filter((token) => allowedRelTokens.has(token));

  return Array.from(new Set(tokens)).join(" ");
}

export type TocItem = {
  id: string;
  text: string;
};

function getHeadingRegex() {
  return /<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi;
}

function stripHtmlTags(value: string) {
  return value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

function createHeadingSlug(text: string) {
  const slug = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

  return slug || "section";
}

function createUniqueHeadingId(baseId: string, usedIds: Set<string>) {
  let uniqueId = baseId;
  let suffix = 2;

  while (usedIds.has(uniqueId)) {
    uniqueId = `${baseId}-${suffix}`;
    suffix += 1;
  }

  usedIds.add(uniqueId);
  return uniqueId;
}

export function extractTableOfContents(html: string): TocItem[] {
  const items: TocItem[] = [];
  const usedIds = new Set<string>();
  const regex = getHeadingRegex();
  let match: RegExpExecArray | null;

  while ((match = regex.exec(html)) !== null) {
    const text = stripHtmlTags(match[2]);

    if (!text) {
      continue;
    }

    const existingId = match[1].match(/\sid=(["'])(.*?)\1/i)?.[2]?.trim();
    const id = createUniqueHeadingId(
      existingId || createHeadingSlug(text),
      usedIds,
    );

    items.push({ id, text });
  }

  return items;
}

export function injectHeadingIds(html: string, toc: TocItem[]): string {
  let index = 0;
  const regex = getHeadingRegex();

  return html.replace(regex, (fullMatch, attributes: string, innerHtml: string) => {
    const item = toc[index++];

    if (!item) {
      return fullMatch;
    }

    const normalizedAttributes = attributes
      .replace(/\sid=(["']).*?\1/i, "")
      .trim();
    const nextAttributes = normalizedAttributes ? ` ${normalizedAttributes}` : "";

    return `<h2 id="${item.id}"${nextAttributes}>${innerHtml}</h2>`;
  });
}

export function sanitizePostHtml(content: string) {
  return sanitizeHtml(content, {
    allowedTags: [...allowedPostHtmlTags],
    allowedAttributes: allowedPostHtmlAttributes,
    allowedSchemes: ["http", "https", "mailto"],
    allowProtocolRelative: false,
    parser: {
      lowerCaseTags: false,
      lowerCaseAttributeNames: false,
    },
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href?.trim();
        const target = attribs.target === "_blank" ? "_blank" : undefined;
        const rel = normalizeAnchorRel(attribs.rel);

        return {
          tagName,
          attribs: {
            ...(attribs.class ? { class: attribs.class } : {}),
            ...(attribs.id ? { id: attribs.id } : {}),
            ...(href ? { href } : {}),
            ...(target ? { target } : {}),
            ...(target
              ? {
                  rel: normalizeAnchorRel(`${rel} noopener noreferrer`) ||
                    "noopener noreferrer",
                }
              : rel
                ? { rel }
                : {}),
          },
        };
      },
    },
  });
}
