# 固定費ゼロ研究所 X運用キット

## 実行順 1-10

1. 入口は必ず `/start` に集約する。初動は記事直リンクを混ぜない。
2. 投稿URLは `npm run x:links` で出す。`utm_campaign` と `utm_content` を必ず分ける。
3. 最初の48時間は `電気・ガス` `自宅ネット` `スマホ代` `支払いカード` の4軸だけ回す。
4. 朝は行動訴求、昼は比較訴求、夜は悩み共感で分ける。同じ切り口を連投しない。
5. 固定ポストは `x_fast_start / pinned01` に統一する。プロフィール導線をブレさせない。
6. 単発ポストは1本1メッセージに絞る。固定費の話を1投稿に詰め込まない。
7. CTRが出たテーマだけ、同テーマで `post02` `post03` を追加する。弱いテーマは深追いしない。
8. クリックが出たテーマは `/start` で先頭表示されるので、投稿文と着地内容を合わせて連投する。
9. 記事直リンクへ切り替えるのは、テーマ勝ちが見えた後だけにする。初動は `/start` 優先。
10. 毎日最後に、クリックが出た `utm_content` を確認して翌日の文面を差し替える。

## CLI

全体URLを出す:

```bash
npm run x:links
```

スマホ代ポストのURLを1本だけ出す:

```bash
npm run x:links -- --preset phone --content post03
```

任意のキャンペーン名で出す:

```bash
npm run x:links -- --campaign x_phone_reset --content post05
```

## 投下URL

- 固定ポスト: `https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_fast_start&utm_content=pinned01`
- 電気・ガス: `https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_utilities_reset&utm_content=post01`
- 自宅ネット: `https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_internet_move&utm_content=post01`
- スマホ代: `https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_phone_reset&utm_content=post01`
- 支払いカード: `https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_card_setup&utm_content=post01`
- 投資導線: `https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_invest_after_cut&utm_content=post01`

## 初動48時間

### Day 1

- 07:30 固定ポスト公開
- 12:15 電気・ガス `x_utilities_reset / post01`
- 20:30 スマホ代 `x_phone_reset / post01`

### Day 2

- 07:30 自宅ネット `x_internet_move / post01`
- 12:15 支払いカード `x_card_setup / post01`
- 20:30 反応が出たテーマの `post02`

## 固定ポスト案

`PR`

節約を頑張る前に、
固定費の順番だけ決めた方が早いです。

電気・ガス
自宅ネット
スマホ代
支払いカード

この4本を、迷わず触れる入口にまとめました。
最初の1本はここからどうぞ。

https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_fast_start&utm_content=pinned01

## 単発ポスト案

### 1. 電気・ガス

`PR`

一人暮らしで光熱費が重いなら、
電気とガスを同じやり方で見直さない方が早いです。

電気は生活導線で、
ガスは比較窓口で見る。

その順番だけ整理しました。

https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_utilities_reset&utm_content=post01

### 2. 自宅ネット

`PR`

ネット代で消耗する人って、
料金より先に
「光回線か、工事なしか」
を決めてないことが多いです。

最初の分岐だけまとめました。

https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_internet_move&utm_content=post01

### 3. スマホ代

`PR`

スマホ代を下げたいなら、
最初から細かい格安SIMを見なくていいです。

まずは
楽天モバイル
Y!mobile
UQ mobile

この3社だけで十分です。

https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_phone_reset&utm_content=post01

### 4. 支払いカード

`PR`

固定費の見直しって、
何を削るかより先に
支払い先を1枚に寄せた方が進みます。

明細がまとまると、
残す固定費と切る固定費が見えやすいです。

https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_card_setup&utm_content=post01

### 5. 共感訴求

`PR`

サブスクを1個やめるより、
放置してる固定費を1個見直す方が
長く効くことが多いです。

我慢より先に、
一度変えたら効き続ける項目から触る。

https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_fast_start&utm_content=post02

### 6. 比較訴求

`PR`

節約の情報は多いけど、
結局ほしいのって
「今の自分は何から触るべきか」
だけだったりします。

優先順位を1本にまとめました。

https://koteihi-zero.com/start?utm_source=x&utm_medium=social&utm_campaign=x_fast_start&utm_content=post03

## 見る数字

- まず見るのはクリック数とCTRだけ
- クリックが出た `utm_campaign` を翌日も回す
- `utm_content` 単位で文面を残すか差し替えるか決める
- 反応が弱いテーマは止めて、勝ち筋に寄せる
