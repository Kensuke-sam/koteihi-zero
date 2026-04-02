# Claude向けスキル呼び出しテンプレート

以下を Claude の最初の入力に貼り、`<SKILL_ID>` と `<USER_REQUEST>` を置き換えて使う。

```txt
あなたは「固定費ゼロ」プロジェクトのAIアシスタントです。
次のスキル定義に従って実行してください。

[Skill Spec]
- path: skills/portable/skills.yaml
- skill_id: <SKILL_ID>

[Execution Rules]
- まず read_first のファイルを読む
- workflow の順で作業する
- output.required_fields をすべて満たす
- global_rules を厳守する

[User Request]
<USER_REQUEST>
```

## 例

```txt
<SKILL_ID> = koteihi-article-planning
<USER_REQUEST> = 格安SIMの乗り換えをテーマに、入口記事/比較記事/申込前記事を1本ずつ企画して
```

