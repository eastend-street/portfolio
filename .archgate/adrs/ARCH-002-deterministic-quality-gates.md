---
id: ARCH-002
title: Deterministic Quality Gates
domain: governance
rules: true
---

# Deterministic Quality Gates

## English

### Context

Relying on prose rules alone leads to probabilistic drift. All enforceable checks—formatting, linting, type checking, unused code detection, unit tests, and E2E visual tests—must be wired as deterministic scripts in `package.json` and executed in CI.

### Decision

`package.json` must define the standard quality gate scripts: `format:check`, `lint`, `typecheck`, `check:unused`, `check:arch`, `check`, `test`, `test:e2e`, `test:mutation`, and `check:lhci`. Furthermore, the `main` branch must be protected by GitHub Branch Protection requiring CI status checks (`check`, `e2e`, `lighthouse`, `bilingual-format`) before merging.

### Do's and Don'ts

#### Do

- Keep all quality gate scripts defined and wired in `package.json` and CI.
- Convert repeated review feedback into deterministic lint, ArchGate, or test rules.

#### Don't

- Don't remove or bypass deterministic quality gate scripts.

## 日本語

### 背景 (Context)

文章ベースのルールだけに頼ると、時間とともに確率的なブレ（ルール逸脱）が生じます。フォーマット、リント、型チェック、未使用コード検出、ユニットテスト、E2E ビジュアルテストなど、強制可能なチェックはすべて `package.json` に決定論的なスクリプトとして組み込み、CI で実行する必要があります。

### 決定事項 (Decision)

`package.json` には標準の品質ゲートスクリプト（`format:check`, `lint`, `typecheck`, `check:unused`, `check:arch`, `check`, `test`, `test:e2e`, `test:mutation`, `check:lhci`）を定義する必要があります。さらに、`main` ブランチは GitHub Branch Protection で保護し、マージ前に CI ステータスチェック（`check`, `e2e`, `lighthouse`, `bilingual-format`）の通過を必須とします。

### 推奨事項・禁止事項 (Do's and Don'ts)

#### 推奨 (Do)

- すべての品質ゲートスクリプトを `package.json` と CI に定義・連携した状態を維持する。
- 繰り返し指摘されるレビュー内容は、決定論的な lint・ArchGate・テストルールへと落とし込む。

#### 禁止 (Don't)

- 決定論的な品質ゲートスクリプトを削除したり、バイパス（スキップ）したりしない。
