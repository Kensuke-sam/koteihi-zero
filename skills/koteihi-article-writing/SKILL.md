---
name: koteihi-article-writing
description: Use when the user asks to write a new 固定費ゼロ article or outline, expand a topic into a 3000-5000 character post, or produce titles, HTML body copy, CTA, and internal-link suggestions. Triggers on `記事を書いて`, `本文作成`, `下書きして`, `タイトル案も出して`, and `HTMLで出して`.
---

# Koteihi Article Writing

## Overview

Draft new articles that match this repo's voice, HTML structure, and monetization rules. The output should be publishable or near-publishable, not just a loose outline.

## Read First

- Read `../../README.md` for required structure, length, and offer priorities.
- Read `../../src/lib/editorial-policy.ts` for tone and funnel guardrails.
- Read `../../src/lib/posts.ts` to match how article bodies, CTA blocks, and article metadata are represented.
- Read `../../src/lib/site-content.ts` if the article should align with the current homepage or lane messaging.

## Workflow

1. Identify the article role.
   - Decide whether the request is for `入口記事`, `比較記事`, or `申込前記事`.
   - If the user does not specify, choose the role that best fits the search intent and say so.
2. Choose the offer and next action.
   - Prefer approved offers from `README.md`.
   - Pick one primary CTA. Do not end with several competing actions.
3. Match the repo's content format.
   - Default structure: `結論 / 固定費の問題 / 解決方法 / おすすめサービス / まとめ`.
   - If writing directly into `src/lib/posts.ts`, produce ready-to-paste HTML blocks that fit the existing `copy-box`, `copy-table`, and `copy-cta` patterns.
4. Make the article actionable.
   - Explain who the recommendation fits and who it does not.
   - Tie the recommendation to lower fixed costs, better payment visibility, or the next money step.

## Guardrails

- Keep language readable for `20代 / 大学生 / 若手社会人`.
- Do not surface self-back offers in public content.
- Avoid finance hype and hard-sell phrasing.
- Do not stop at specs or fees. Always explain the lifestyle fit and decision path.
- End with either the next article link or the primary affiliate CTA.

## Default Output

- title ideas x3
- chosen title x1
- article role
- target keyword
- article body
- ending CTA block
- suggested next internal link
