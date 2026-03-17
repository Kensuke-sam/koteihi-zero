---
name: koteihi-article-planning
description: Use when the user asks to plan new 固定費ゼロ content, select profitable themes, map keywords or search intent, or design an `入口記事 / 比較記事 / 申込前記事` set. Triggers on requests like `記事企画`, `3本導線を作る`, `テーマを決める`, `狙う案件を決める`, and `勝ち筋を出す`.
---

# Koteihi Article Planning

## Overview

Plan monetizable article ideas for this repository without breaking the site's editorial rules. Favor approved offers, keep article roles distinct, and always show how traffic moves to the next page or CTA.

## Read First

- Read `../../README.md` for affiliate priorities, article structure, and the rule against exposing self-back offers.
- Read `../../src/lib/editorial-policy.ts` for the site's lane priorities and publishing guardrails.
- Read `../../src/lib/categories.ts` when category naming or slug selection matters.
- Read `../../src/lib/site-content.ts` if the request depends on current site messaging or monthly priorities.

## Workflow

1. Lock the theme, reader, and money topic.
   - Default to one of `通信費`, `電力・ガス`, `クレジットカード`, `投資`, `サブスク`.
   - If the user gives a broad topic, narrow it to one concrete reader problem.
2. Choose the conversion route.
   - Prefer approved offers from `README.md`.
   - Never use self-back items in public-facing proposals.
3. Assign article roles.
   - `入口記事`: names the pain and reframes the problem.
   - `比較記事`: narrows choices and separates who each option fits.
   - `申込前記事`: removes final hesitation and pushes action.
4. Output a reusable plan.
   - For each article include: title, primary keyword, reader pain, winning angle, target offer, next internal link, CTA.
   - Call out overlap or missing intent if the three pieces are too similar.

## Quality Bar

- Do not propose isolated articles when a funnel is clearly stronger. If asked for one article, still state which funnel slot it belongs to and which article should come before or after it.
- Prefer practical `支払い設計` or `固定費改善` angles over generic savings talk.
- Tie each plan to a reader action, not only information gain.
- Keep the recommendation consistent with the repo's current priority order.

## Output Shapes

- Single article planning:
  - reader
  - search intent
  - article role
  - offer
  - winning angle
  - next link
  - CTA
- Three-article planning:
  - one block each for `入口記事`, `比較記事`, `申込前記事`
  - end with the internal-link chain from first touch to conversion
