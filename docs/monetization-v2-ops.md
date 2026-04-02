# Monetization v2 運用メモ

## 週次ルーティン（毎週1回）

1. 解除プログラム確認
2. 低確定率案件（確定率55%未満）の主訴求外しを確認
3. 面ごとの CTR と離脱率を確認して導線差し替え
4. PR表記と外部送信規律の記載崩れチェック

## 実行コマンド

```bash
npm run report:offers
```

## 目安

- `paused_or_ended > 0`: 掲載リンクを優先的に差し替え
- `low_approval > 0`: 記事内の主訴求から外す
- `score上位`: `home ranking / sprint / sticky` に優先配置（投資案件は除く）
- `CTR (click/impression)` が低い面: 訴求文と言い回しを更新
- `離脱率 (affiliate_exit かつ clickedAnyAffiliate=0)` が高い記事: 記事中盤の CTA 位置を前倒し

## メモ

- 主要案件データは `src/lib/offers.ts` の `offerPerformanceById` を更新する。
- `lastCheckedAt` は更新日を必ず入れる。
- クリック/表示/離脱は `eventType=click|impression|exit` で送信する。
- 離脱イベントは `maxScrollDepth` / `clickedAnyAffiliate` / `timeOnPageSec` を必須で送る。
