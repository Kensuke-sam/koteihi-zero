---
name: koteihi-change-review
description: Use when the user asks to review changes in this repository before commit or push, with emphasis on bugs, regressions, CTA and internal-link breakage, and violations of 固定費ゼロ editorial rules. Triggers on `差分レビュー`, `コミット前確認`, `push前確認`, and `この変更大丈夫か見て`.
---

# Koteihi Change Review

## Overview

Review code and content changes with both engineering and editorial rules in mind. This skill is for "is this safe to merge, commit, or push?" decisions inside this repo.

## Read First

- Read `../../README.md` for content and offer rules.
- Read `../../src/lib/editorial-policy.ts` when the diff touches article copy, CTA text, or post structure.
- Inspect `git status --short` and `git diff --stat` before opening large diffs.
- If content files changed, compare against `../../src/lib/posts.ts`, `../../src/lib/site-content.ts`, and affected page components.

## Review Workflow

1. Check scope.
   - Are the changed files expected for the task?
   - Is any generated or accidental file included?
2. Check product risk.
   - rendering or routing breakage
   - broken imports, types, or metadata
   - CTA or internal-link regressions
   - content that violates repo rules
3. Check editorial fit.
   - approved offers only
   - no self-back leakage
   - article still has a clear next step
   - claims are not overhyped or misleading
4. Validate when warranted.
   - Prefer `npm run lint` for general code or content edits.
   - Use `npm run build` when routing, metadata generation, or page assembly changed materially.

## Reporting Standard

- Findings come first, ordered by severity.
- Include exact file and line references when possible.
- If there are no findings, say so explicitly and note any validation you could not run.
- For commit or push requests, only proceed after the diff is clean enough for that action.
