# Portable Skill Pack

`skills/` にある Codex 運用を、Claude / ChatGPT / Gemini でも再利用できるようにした共通定義です。

## 目的

- ツールごとに毎回プロンプトを書き直さない
- 5つの運用スキルを同じ品質基準で使う
- この repo の収益導線ルールを失わない

## 構成

- 共通仕様: `skills/portable/skills.yaml`
- 条件付き運用ポリシー: `skills/portable/policies/personal-overrides.yaml`
- Claude用テンプレ: `skills/portable/templates/claude-skill-template.md`
- ChatGPT用テンプレ: `skills/portable/templates/chatgpt-skill-template.md`
- Gemini用テンプレ: `skills/portable/templates/gemini-skill-template.md`
- オーバーライド適用テンプレ: `skills/portable/templates/repo-override-template.md`

## 使い方（3ステップ）

1. 実行したいスキルIDを選ぶ
2. 対応テンプレを開いて `<SKILL_ID>` と `<USER_REQUEST>` を埋める
3. 各AIツールに貼り付けて実行する

## スキルID一覧

- `koteihi-article-planning`
- `koteihi-article-writing`
- `koteihi-article-rewrite`
- `koteihi-funnel-review`
- `koteihi-change-review`

## 実務メモ

- どのツールでも最初に `skills/portable/skills.yaml` を参照させる
- 追加ルールを入れる場合は、まず `skills/portable/skills.yaml` を更新する
- 既存 Codex skill を更新したら、対応する portable 定義も同じタイミングで更新する
- リポジトリごとの言語/運用ルールを移植したい場合は `personal-overrides.yaml` を併用する
