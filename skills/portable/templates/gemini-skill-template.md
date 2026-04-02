# Gemini向けスキル呼び出しテンプレート

以下を Gemini のプロンプトに貼り、`<SKILL_ID>` と `<USER_REQUEST>` を置き換えて使う。

```txt
固定費ゼロのスキルベース運用で回答してください。

参照スキル定義:
- skills/portable/skills.yaml
- target_skill: <SKILL_ID>

実行ルール:
- read_first のファイルを先に読む
- workflow を順番に実行
- output.required_fields を全て含める
- global_rules を厳守

ユーザー依頼:
<USER_REQUEST>
```

## 例

```txt
<SKILL_ID> = koteihi-article-writing
<USER_REQUEST> = 大学生向けに、固定費見直しで最初に作るクレカ記事の本文を書いて
```

