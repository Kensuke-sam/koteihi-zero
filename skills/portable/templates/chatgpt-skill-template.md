# ChatGPT向けスキル呼び出しテンプレート

以下を ChatGPT の冒頭プロンプトに貼り、`<SKILL_ID>` と `<USER_REQUEST>` を置き換えて使う。

```txt
固定費ゼロプロジェクトのスキル実行を依頼します。
次の仕様ファイルをスキルの唯一の参照元として扱ってください。

spec_file: skills/portable/skills.yaml
skill_id: <SKILL_ID>

要件:
1. read_first を先に確認
2. workflow を順番に実施
3. output.required_fields を漏れなく出力
4. global_rules を守る
5. 不明点があっても、合理的な仮定を置いて前進する

依頼内容:
<USER_REQUEST>
```

## 例

```txt
<SKILL_ID> = koteihi-change-review
<USER_REQUEST> = 今の変更差分をコミット前提でレビューして、優先度順に問題点を出して
```

