---
name: koteihi-funnel-review
description: Use when the user asks to review the site's content flow, find missing or isolated articles, strengthen internal links, or prioritize `入口記事 / 比較記事 / 申込前記事` coverage by topic. Triggers on `導線レビュー`, `内部リンクを見直す`, `孤立記事を探す`, and `カテゴリを整理する`.
---

# Koteihi Funnel Review

## Overview

Review this repo as a content system, not as isolated posts. The goal is to find where traffic stops, where articles overlap, and which next step will improve revenue fastest.

## Read First

- Read `../../README.md` for the priority topic order and publishing rules.
- Read `../../src/lib/editorial-policy.ts` for the intended lane design.
- Read `../../src/lib/posts.ts` to inventory existing posts by `moneyTopic` and `articleType`.
- Read `../../src/lib/site-content.ts` and `../../src/lib/categories.ts` when homepage or category positioning matters.

## Workflow

1. Inventory the current lanes.
   - Group posts by `moneyTopic`.
   - Within each topic, check whether `入口記事`, `比較記事`, and `申込前記事` exist.
2. Look for friction.
   - missing step in the lane
   - isolated article with no sensible next link
   - CTA that points sideways instead of forward
   - overlap between two articles that should have distinct roles
3. Prioritize fixes.
   - Start with `通信費` and `電力・ガス`, then `クレジットカード`, then `投資`.
   - Prefer one high-leverage fix over a long low-signal backlog.
4. Recommend concrete changes.
   - new article if a lane is broken
   - internal link if the content exists but is disconnected
   - CTA rewrite if intent is right but action is weak

## Review Standard

- Do not judge articles only by volume. Judge them by whether they move the reader to the next useful step.
- A good recommendation names the exact gap, the business reason, and the fastest correction.
- If a lane is healthy, say so and move on.

## Default Output

- topic-by-topic lane status
- top gaps in priority order
- missing article or link to add
- CTA or internal-link fix
- the single first change to make now
