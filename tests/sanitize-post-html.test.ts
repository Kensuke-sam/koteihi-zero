import { describe, expect, it } from "vitest";
import {
  extractTableOfContents,
  injectHeadingIds,
  sanitizePostHtml,
} from "@/lib/sanitize-post-html";

describe("sanitizePostHtml", () => {
  it("removes unsupported tags and normalizes external rel attributes", () => {
    const html = `
      <p>safe</p>
      <script>alert(1)</script>
      <a href="https://example.com" target="_blank" rel=" sponsored custom-token ">
        外部リンク
      </a>
    `;

    const sanitized = sanitizePostHtml(html);

    expect(sanitized).toContain("<p>safe</p>");
    expect(sanitized).not.toContain("<script>");
    expect(sanitized).toContain('rel="sponsored noopener noreferrer"');
  });

  it("preserves svg stroke attributes used by inline article icons", () => {
    const html = `
      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
      </svg>
    `;

    const sanitized = sanitizePostHtml(html);

    expect(sanitized).toContain('stroke="currentColor"');
    expect(sanitized).toContain('stroke-width="2"');
  });
});

describe("table of contents helpers", () => {
  it("generates stable unique ids for repeated h2 headings", () => {
    const html = "<h2>見出し</h2><h2>見出し</h2>";
    const toc = extractTableOfContents(html);
    const contentWithIds = injectHeadingIds(html, toc);

    expect(toc).toEqual([
      { id: "見出し", text: "見出し" },
      { id: "見出し-2", text: "見出し" },
    ]);
    expect(contentWithIds).toContain('<h2 id="見出し">見出し</h2>');
    expect(contentWithIds).toContain('<h2 id="見出し-2">見出し</h2>');
  });
});
