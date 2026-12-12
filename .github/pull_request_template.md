## English

### Summary

<!-- Choose the clearest visual for this PR:
  - UI change: Before (As-Is) vs After (To-Be) screenshot comparison table using <img src="..." width="100%" />
  - Logic / Architecture / CI change: Mermaid diagram with emoji icons or SVG diagram
-->

| Before (As-Is)                                   | After (To-Be)                                   |
| :----------------------------------------------- | :---------------------------------------------- |
| <img src="" width="100%" alt="Before (As-Is)" /> | <img src="" width="100%" alt="After (To-Be)" /> |

### Changes

-

### Test Cases & Verification Results

| Test Case            | Scope                                           | Result |
| -------------------- | ----------------------------------------------- | ------ |
| `npm run check`      | Format, Oxlint, ESLint, Typecheck, Knip, Vitest |        |
| `npm run check:arch` | ArchGate ADR rules                              |        |
| `npm run test:e2e`   | Playwright E2E, visual snapshots, axe-core a11y |        |
| `npm run build`      | Production build                                |        |

### Merge Danger

- **Door:** <!-- two-way / one-way -->
- **Blast Radius:** <!-- low / medium / high -->

---

## 日本語

### 概要

<!-- このPRに最適な視覚表現を記載してください（英語側と同じ図・比較表を日本語ラベルで記載）：
  - UI 変更がある場合: <img src="..." width="100%" /> を使った Before (As-Is) / After (To-Be) 比較表
  - ロジック / 構成 / CI 変更の場合: 絵文字アイコン付き Mermaid 図 または SVG 図
-->

| 変更前（As-Is）                                   | 変更後（To-Be）                                   |
| :------------------------------------------------ | :------------------------------------------------ |
| <img src="" width="100%" alt="変更前（As-Is）" /> | <img src="" width="100%" alt="変更後（To-Be）" /> |

### 変更内容

-

### テストケースと検証結果

| テストケース         | 対象                                                  | 結果 |
| -------------------- | ----------------------------------------------------- | ---- |
| `npm run check`      | フォーマット・Oxlint・ESLint・型・Knip・Vitest        |      |
| `npm run check:arch` | ArchGate ADR ルール                                   |      |
| `npm run test:e2e`   | Playwright E2E・スクリーンショット比較・axe-core a11y |      |
| `npm run build`      | プロダクションビルド                                  |      |

### マージリスク

- **可逆性（Door）:** <!-- two-way / one-way -->
- **影響範囲（Blast Radius）:** <!-- low / medium / high -->
