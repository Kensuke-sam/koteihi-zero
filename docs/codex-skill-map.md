# Codexスキル図

`固定費ゼロ` で繰り返し使う依頼を、repo ローカル skill として再利用できる形に整理した運用図です。

- 置き場所: `skills/`
- 参照元ルール: [README](../README.md), [src/lib/editorial-policy.ts](../src/lib/editorial-policy.ts)
- 目的: 毎回ゼロから依頼文を書かず、記事制作とレビューの品質を安定させる

## 全体図

```mermaid
flowchart TD
  A["やりたいことを決める"] --> B["新しい記事や導線を作る"]
  A --> C["既存記事を強くする"]
  A --> D["サイト全体の流れを見直す"]
  A --> E["差分を安全に確認する"]

  B --> B1["$koteihi-article-planning"]
  B --> B2["$koteihi-article-writing"]

  C --> C1["$koteihi-article-rewrite"]

  D --> D1["$koteihi-funnel-review"]

  E --> E1["$koteihi-change-review"]
```

## Skill 一覧

| やりたいこと | 使う skill | 主な出力 |
| --- | --- | --- |
| 新しい記事テーマを決めたい | `$koteihi-article-planning` | 3本構成の企画、検索意図、案件、内部リンク、CTA |
| 1本分の本文を作りたい | `$koteihi-article-writing` | タイトル案、最適タイトル、本文、末尾 CTA |
| 既存記事を強くしたい | `$koteihi-article-rewrite` | 問題点、修正方針、差し替え本文、CTA |
| 記事群のつながりを直したい | `$koteihi-funnel-review` | 導線の穴、孤立記事、優先修正案 |
| 差分を commit/push 前に確認したい | `$koteihi-change-review` | バグ、回帰、運用ルール違反、必要な検証 |

## 実体ファイル

- [skills/koteihi-article-planning/SKILL.md](/Users/hanesoubukensuke/Documents/koteihi-zero/skills/koteihi-article-planning/SKILL.md)
- [skills/koteihi-article-writing/SKILL.md](/Users/hanesoubukensuke/Documents/koteihi-zero/skills/koteihi-article-writing/SKILL.md)
- [skills/koteihi-article-rewrite/SKILL.md](/Users/hanesoubukensuke/Documents/koteihi-zero/skills/koteihi-article-rewrite/SKILL.md)
- [skills/koteihi-funnel-review/SKILL.md](/Users/hanesoubukensuke/Documents/koteihi-zero/skills/koteihi-funnel-review/SKILL.md)
- [skills/koteihi-change-review/SKILL.md](/Users/hanesoubukensuke/Documents/koteihi-zero/skills/koteihi-change-review/SKILL.md)

## 他ツール向け共通定義

- [skills/portable/skills.yaml](/Users/hanesoubukensuke/Documents/koteihi-zero/skills/portable/skills.yaml)
- [skills/portable/policies/personal-overrides.yaml](/Users/hanesoubukensuke/Documents/koteihi-zero/skills/portable/policies/personal-overrides.yaml)
- [docs/portable-skill-pack.md](/Users/hanesoubukensuke/Documents/koteihi-zero/docs/portable-skill-pack.md)
- [skills/portable/templates/claude-skill-template.md](/Users/hanesoubukensuke/Documents/koteihi-zero/skills/portable/templates/claude-skill-template.md)
- [skills/portable/templates/chatgpt-skill-template.md](/Users/hanesoubukensuke/Documents/koteihi-zero/skills/portable/templates/chatgpt-skill-template.md)
- [skills/portable/templates/gemini-skill-template.md](/Users/hanesoubukensuke/Documents/koteihi-zero/skills/portable/templates/gemini-skill-template.md)
- [skills/portable/templates/repo-override-template.md](/Users/hanesoubukensuke/Documents/koteihi-zero/skills/portable/templates/repo-override-template.md)

## すぐ使える呼び方

### 記事企画

```txt
$koteihi-article-planning を使って、格安SIMの見直しで
入口記事 / 比較記事 / 申込前記事 を1本ずつ企画してください。
狙う案件、内部リンク、末尾CTAまで出してください。
```

### 記事本文

```txt
$koteihi-article-writing を使って、
大学生向けの固定費見直しクレカ記事を作ってください。
タイトル案3つ、最適タイトル、本文、末尾CTAをお願いします。
```

### 既存記事リライト

```txt
$koteihi-article-rewrite を使って、
src/lib/posts.ts の対象記事を検索意図とCTAの観点で改善してください。
```

### 導線レビュー

```txt
$koteihi-funnel-review を使って、
この repo の 通信費 と 電力・ガス の導線で足りない記事を優先順に出してください。
```

### 差分レビュー

```txt
$koteihi-change-review を使って、
今の差分を commit 前提でレビューしてください。
CTA崩れと運用ルール違反も確認してください。
```

## この repo 向けの共通ルール

- 記事は単発で終わらせず、できるだけ `入口記事 → 比較記事 → 申込前記事` で設計する
- 案件は README の承認済み広告を優先する
- セルフバック案件は外部向けコンテンツに出さない
- スペック比較だけで終わらせず、どんな人に向くかまで書く
- 記事末尾には次導線か案件 CTA を必ず置く

## 更新方針

- 新しい頻出依頼が増えたら、対応 skill を追加する
- repo の記事ルールや案件優先順が変わったら、まず README と editorial policy を更新してから skill を直す
