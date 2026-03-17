import sanitizeHtml from "sanitize-html";

const allowedRelTokens = new Set([
  "noopener",
  "noreferrer",
  "nofollow",
  "sponsored",
]);

function normalizeAnchorRel(rel?: string) {
  const tokens = (rel ?? "")
    .split(/\s+/)
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean)
    .filter((token) => allowedRelTokens.has(token));

  return Array.from(new Set(tokens)).join(" ");
}

export function sanitizePostHtml(content: string) {
  return sanitizeHtml(content, {
    allowedTags: [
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
    ],
    allowedAttributes: {
      "*": ["class", "id"],
      a: ["href", "target", "rel"],
      svg: ["class", "fill", "viewBox"],
      path: ["d", "fill", "stroke", "stroke-linecap", "stroke-linejoin", "stroke-width"],
    },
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
