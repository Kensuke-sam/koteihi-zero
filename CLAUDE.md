# CLAUDE.md — 固定費ゼロ プロジェクト

## プロジェクト概要

- サイト名: 固定費ゼロ
- URL: https://koteihi-zero.com/
- コンセプト: 固定費を減らして人生を軽くする
- ターゲット: 20代 / 大学生 / 若手社会人
- 目標: 月5万円のアフィリエイト収益

## 技術スタック

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## ディレクトリ構成

```
.claude/
  settings.local.json
  skills/          ← AIワークフロー（スキル）
docs/
  architecture.md  ← アーキテクチャ設計
  decisions/       ← 意思決定記録
  runbooks/        ← 運用手順
tools/
  scripts/         ← スクリプト類
  prompts/         ← プロンプト素材
src/
  app/             ← Next.js App Router
  components/      ← UIコンポーネント
  lib/             ← ビジネスロジック・データ
```

## スキル一覧

| スキル | 役割 |
|--------|------|
| koteihi-article-planning | 記事企画 |
| koteihi-article-writing  | 記事執筆 |
| koteihi-article-rewrite  | 記事リライト |
| koteihi-change-review    | 変更レビュー |
| koteihi-funnel-review    | ファネルレビュー |

## 作業ルール

- 記事はSEOとアフィリエイトCVRを両立させる
- 内部リンクで回遊率を高める
- 変更前に必ず対象ファイルを読む
- 最小限の変更のみ行う
