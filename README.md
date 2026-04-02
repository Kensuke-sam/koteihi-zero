# 固定費ゼロ

[https://koteihi-zero.com/](https://koteihi-zero.com/)

固定費を減らして人生を軽くする。

このリポジトリは、**AIを使ってアフィリエイト記事を生成するための知識ベース**です。

---

## サイト概要

- サイト名: 固定費ゼロ
- コンセプト: 固定費を減らして人生を軽くする
- ターゲット: 20代 / 大学生 / 若手社会人

## 開発コマンド

- `npm run lint`: ESLint
- `npm run test:run`: Vitest の回帰テスト
- `npm run check:content`: 記事データと HTML 安全性の整合チェック
- `npm run report:freshness`: 記事の鮮度レポートを出力
- `npm run report:offers`: 案件のEPC/確定率/停止状態を週次点検
- `npm run generate:a8-prompts`: A8案件ごとの記事生成プロンプトを一括生成

## A8案件プロンプト量産

`docs/a8-approved-programs.xlsx` を単一ソースに、`tools/prompts/a8-article-generation.md` をテンプレートとして案件別の投入用プロンプトを生成する。

- デフォルト出力先: `tools/generated/a8-prompts/<YYYYMMDD>/`
- 生成物: `index.md`（全体キュー）+ 案件別Markdown
- 主要オプション: `--source` / `--template` / `--output` / `--priorities` / `--limit`

### 運用フロー

1. 生成: `npm run generate:a8-prompts -- --priorities S,A --limit 5`
2. Claude投入: 生成された案件別Markdownの `Claude投入用プロンプト` を使って下書きを作る
3. レビュー: 固定費ゼロのトーンと法令配慮（PR注記・景表法/薬機法・料金注記）を確認する
4. 公開: 記事公開後にSearch Consoleで表示回数とCTRをモニタリングする

## 他AIツールでも使う

この repo の skill 運用は、Claude / ChatGPT / Gemini 向けにも再利用できるように整理済みです。

- 仕様: `skills/portable/skills.yaml`
- 条件付きオーバーライド: `skills/portable/policies/personal-overrides.yaml`
- 使い方: `docs/portable-skill-pack.md`
- テンプレ: `skills/portable/templates/`

## 任意の環境変数

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: GA4 の Measurement ID
- `GA4_API_SECRET`: `/api/track-click` から GA4 Measurement Protocol へ送るための secret

### カテゴリ

- 固定費削減
- クレジットカード
- サブスク
- 投資
- 通信費

---

## 収益モデル

```mermaid
graph TD
    User([20代 / 大学生 / 若手社会人]) -->|流入| Article[アフィリエイト記事]
    Article -->|比較・検討| Action{アクション}
    Action -->|申込| Affinity[クレカ / 通信 / 電気・ガス等]
    Action -->|離脱| Internal[内部リンクで別記事へ]
    Internal --> Article
    Affinity -->|成果発生| Revenue{収益: 月5万目標}
```

### 主な収益

1. クレジットカード
2. 証券口座
3. 通信費
4. 電力・ガス
5. サブスク

### 目標

月5万円

### 目安

5〜10件成約

---

## 承認済み広告（18件）

AIが記事を書く際は、**この案件を優先して紹介すること**。

---

## AFFILIATE_LINKS

### 通信

#### DTI SIM
- 報酬: 900円〜950円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ8K7+3KLNG2+1QFI+2Z68LU

#### BB.exciteモバイル
- 報酬: 1,155円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ8K7+3MDY9E+7JY+2BCWEQ

#### BIGLOBE WiMAX +5G
- 報酬: 5,000円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ8K3+C08PYQ+B4+2BD44I

#### Fon光
- 報酬: 6,380円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ702+7T0MB6+548I+609HT

#### eo光
- 報酬: 14,500円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ702+7SF6PE+3IIQ+5ZMCH

### 電気・ガス

#### エルピオでんき
- 報酬: 3,000円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ702+8BH22A+4AXS+60OXD

#### アルカナエナジー
- 報酬: 5,000円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ702+7ZKDYQ+5HNU+5YZ75

#### ドコモでんき
- 報酬: 4,000円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ702+7RTR3M+50+83SRAP

#### ガス屋の窓口
- 報酬: 20,000円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ702+7TM1WY+3SDQ+5YJRM

### 金融

#### エポスカード
- 報酬: 2,600円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ8K3+BMJR1U+38L8+BXQOH

#### DMM株
- 報酬: 10,000円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ8K3+AO0LYQ+1WP2+15SMO3

#### DMM FX
- 報酬: 40,000円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ702+7VECQA+1WP2+6F9M9

### ポイントサイト

#### ちょびリッチ
- 報酬: 200円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ8K3+BWO4C2+389A+67JU9

#### アメフリ
- 報酬: 100円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ8K7+2N9DKI+4F8I+62MDD

### エンタメ

#### スカパー
- 報酬: 3,620円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ8K3+C7DX82+461Y+6D4GI

### Webサービス

#### お名前.com
- 報酬: 110円〜3,100円
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ702+7WL7XU+50+2HGLCX

#### 楽天アフィリエイト
- リンク: https://rpx.a8.net/svt/ejp?a8mat=4AZ702+7VZSC2+2HOM+6DC6A

#### A8.net メディア会員募集
- リンク: https://px.a8.net/svt/ejp?a8mat=4AZ702+7USX4I+0K+10A5LT

---

## セルフバック（外部掲載不可）

以下は自分用のセルフバック。

- A8セルフバック
- A8成果反映用プログラム

外部サイトには掲載しない。

---

## AI記事生成ルール

### 記事運用方針

```mermaid
flowchart TD
    subgraph 1テーマにつき3本で固める
        A[入口記事] -->|比較へ誘導| B[比較記事]
        B -->|申込前へ誘導| C[申込前記事]
    end
    C -->|不安払拭| D((アフィリエイト成約))
```

- 記事は単発で増やさず、1テーマにつき `入口記事 → 比較記事 → 申込前記事` の3本で固める
- 優先順位は `通信費 → 電気・ガス → クレジットカード → 投資`
- 毎月の運用は `既存記事更新 1本 + 入口記事 1本 + 比較記事 1本 + 申込前記事 1本` を基本にする
- すべての記事末尾に「次に読む記事」か「案件CTA」を置き、記事を孤立させない
- 案件紹介は承認済み広告を優先し、セルフバック案件は外部記事に出さない
- 料金やスペックの羅列で終わらせず、「どんな人に向くか」「どの固定費が軽くなるか」まで書く
- 主要記事は30〜45日ごとに見直し、案件優先順・内部リンク・CTAを更新する

### 記事構成

```mermaid
flowchart LR
    A[1. 結論] --> B[2. 固定費の問題]
    B --> C[3. 解決方法]
    C --> D[4. おすすめサービス]
    D --> E[5. まとめ]
```

1. 結論
2. 固定費の問題
3. 解決方法
4. おすすめサービス
5. まとめ

### 文字数

3000〜5000文字

---

## AI記事生成プロンプト

```txt
あなたは「固定費ゼロ」の記事制作AIです。

サイト情報:
- サイト名: 固定費ゼロ
- URL: https://koteihi-zero.com/
- コンセプト: 固定費を減らして人生を軽くする
- ターゲット: 20代 / 大学生 / 若手社会人
- カテゴリ: 固定費削減 / クレジットカード / サブスク / 投資 / 通信費

このリポジトリは、AIを使ってアフィリエイト記事を生成するための知識ベースです。

収益上の優先ジャンル:
1. クレジットカード
2. 証券口座
3. 通信費
4. 電力・ガス
5. サブスク

記事を書くときのルール:
- 文字数は3000〜5000文字
- 以下の構成で書く
  1. 結論
  2. 固定費の問題
  3. 解決方法
  4. おすすめサービス
  5. まとめ
- 読者がそのまま行動できる内容にする
- SEOを意識しつつ、不自然な言い回しは避ける
- 大学生や若手社会人でも読みやすい日本語にする
- 記事でサービスを紹介する際は、承認済み広告の案件を優先する
- セルフバック案件は外部掲載しない

承認済み広告:
- 通信: DTI SIM / BB.exciteモバイル / BIGLOBE WiMAX +5G / Fon光 / eo光
- 電気・ガス: エルピオでんき / アルカナエナジー / ドコモでんき / ガス屋の窓口
- 金融: エポスカード / DMM株 / DMM FX
- ポイントサイト: ちょびリッチ / アメフリ
- エンタメ: スカパー
- Webサービス: お名前.com / 楽天アフィリエイト / A8.net メディア会員募集

出力してほしいもの:
- タイトル案を3つ
- 最適なタイトルを1つ
- 記事本文
- 記事末尾CTA
```

## 開発チェック

- `npm run check:content`: 記事 slug、カテゴリ、FAQ 紐付け、本文/CTA の内部リンク、offer 参照、`generateStaticParams`、`robots`、`sitemap` の整合性を検証
- `npm run lint`: ESLint
- `npm run build`: 本番ビルド。実行前に `check:content` が自動で走る

---

## Codex運用メモ

頻出依頼をすぐ再利用できるように、Codex向けのスキル図を追加しました。

- [docs/codex-skill-map.md](docs/codex-skill-map.md)
