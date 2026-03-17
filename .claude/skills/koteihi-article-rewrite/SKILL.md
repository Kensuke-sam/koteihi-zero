---
name: koteihi-article-rewrite
description: Use when the user asks to improve an existing 固定費ゼロ article, review a file or URL for search intent, readability, CTA strength, or affiliate fit, or rewrite sections while preserving the site's funnel logic. Triggers on `リライト`, `既存記事を改善`, `検索意図を直す`, and `CTAを強くする`.
---

# Koteihi Article Rewrite

## Overview

Strengthen an existing article without losing the useful parts that already work. Focus first on search intent, monetization fit, and the next action the reader should take.

## Read First

- Read `../../README.md` for article rules and offer constraints.
- Read `../../src/lib/editorial-policy.ts` for the site's lane logic.
- Read the target file in `../../src/lib/posts.ts` or the rendered page that maps to it.
- Read neighboring posts in the same topic when the rewrite needs better internal links.

## Workflow

1. Diagnose the current role.
   - Identify whether the article is acting as `入口記事`, `比較記事`, or `申込前記事`.
   - Check whether the actual content matches that role.
2. Find the weak points.
   - search intent mismatch
   - vague intro or weak conclusion
   - too much feature listing without reader fit
   - wrong or missing CTA
   - isolated article with no next step
3. Rewrite only what is necessary.
   - Preserve sections that already do useful work.
   - Replace intros, comparisons, CTAs, and transition blocks first.
4. Tighten the route.
   - Point the article to one next internal link.
   - Make the CTA match the article stage and approved offer list.

## Guardrails

- Do not turn every article into a hard sell.
- Keep the article's promises aligned with the actual offer and topic.
- If the article is already good but stale, prefer a focused refresh over a full rewrite.
- When editing repo files, keep the existing HTML conventions used in `src/lib/posts.ts`.

## Default Output

- current problems
- rewrite strategy
- revised headings if needed
- replacement copy for the weak sections
- updated CTA
- internal link to add next
