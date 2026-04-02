# リポジトリ条件付きオーバーライドテンプレート（他AIツール用）

Claude / ChatGPT / Gemini のシステム指示 or 冒頭プロンプトに貼り、必要なら `repository_path` を置き換えて使う。

```txt
次のポリシーを適用してください。

policy_file: skills/portable/policies/personal-overrides.yaml
repository_path: <CURRENT_REPO_PATH>

適用ルール:
1. applies_when に一致する場合のみ rules を有効化
2. 一致しない場合は outside_scope_policy を適用
3. coding 開始前に preload-private-context の target_path が存在するか確認
4. 存在する場合は内容を参照してから実装方針を決める
```

## 例

```txt
<CURRENT_REPO_PATH> = /Users/hanesoubukensuke/Documents/recup-scout-frontend-v3
```

