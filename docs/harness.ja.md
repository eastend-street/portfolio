# エンジニアリングハーネス & 品質ゲート

[English](./harness.md) | [日本語](./harness.ja.md)

このリポジトリでは、コード品質・アーキテクチャ・アクセシビリティ・パフォーマンス・AIエージェントによる開発を高い再現性で維持するため、多層的なエンジニアリングハーネスを導入しています。

## 全体像

```mermaid
flowchart LR
  Local["ローカル Git フック (Lefthook)"] --> Static["静的解析 & ArchGate"]
  Static --> Unit["単体テスト & ミューテーションテスト"]
  Unit --> Build["Next.js & Storybook ビルド"]
  Build --> E2E["Playwright E2E / Visual / A11y"]
  Build --> LHCI["Lighthouse CI"]
```

文章によるルールだけに頼るのではなく、検証可能なルールを `package.json` のスクリプト、ESLint 設定、ArchGate ADR、Git フック、GitHub Actions ワークフローとしてコード化しています。

---

## 1. ローカル Git フック (`lefthook.yml`)

- **`pre-commit`**（ステージされたファイルを対象に並列実行し、修正を自動ステージ）:
  - `oxfmt`: `.js` / `.jsx` / `.ts` / `.tsx` / `.mjs` / `.json` / `.css` / `.md` を自動整形します。
  - `oxlint --fix` + `eslint --fix`: `.js` / `.jsx` / `.ts` / `.tsx` / `.mjs` に対して高速な Lint と自動修正を実行します。
- **`pre-push`**（並列実行）:
  - `npm run typecheck`: TypeScript の型チェック（`tsc --noEmit`）。
  - `npm test`: Vitest による単体テスト（`vitest run`）。

---

## 2. 静的解析 & アーキテクチャ境界

### フォーマット & Lint

- **フォーマッタ**: `oxfmt`（`.oxfmtrc.json`）
- **リンター**: `oxlint`（`.oxlintrc.json`）+ ESLint（`eslint.config.mjs`）
- **エスケープ防止ゲート（`eslint/anti-escape.mjs`）**:
  - TypeScript の抑制コメント（`@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `@ts-check`）を禁止。
  - 明示的な `any`（`@typescript-eslint/no-explicit-any`）を禁止。
  - インラインの `eslint-disable` コメントを禁止し、根本原因の修正を強制します。
- **アーキテクチャ境界ルール（`eslint/boundaries.mjs`）**:
  - `components/` 配下では named export を必須化（`*.stories.*` の Storybook CSF meta を除く）。
  - コンポーネント間の import は各ディレクトリの `index.ts`（barrel）経由に統一。
  - `components/shared/` から `pages/` やトップレベルコンポーネント（`Header`, `Hero`, `About`, `Footer`, `Layout`）への依存を禁止。
  - `constants/` は React・Next.js・UI への依存を持たない純粋な静的データに限定。

### 未使用コード検出 & Architecture Decision Records (ADRs)

- **`knip`（`npm run check:unused`, `knip.json`）**: 未使用のファイル・エクスポート・依存関係を検出します。
- **`archgate`（`npm run check:arch`, `.archgate/adrs/`）**:
  - `ARCH-001`: `components/<Name>/` および `components/shared/<Name>/` の `PascalCase` 命名と、`index.ts`・`<Name>.tsx` のコロケーション構造を検証します。
  - `ARCH-002`: 決定論的な品質ゲートスクリプトが `package.json` と CI に維持されていることを検証します。

---

## 3. テスト・ビジュアルリグレッション・A11y・パフォーマンス

- **単体テスト（`npm test`）**: Vitest + React Testing Library（`components/*/*.test.tsx`）。
- **ミューテーションテスト（`npm run test:mutation`, `stryker.config.mjs`）**: Stryker（`@stryker-mutator/vitest-runner`）を `components/**/*.tsx` に適用し、テストの検出力を計測します。
- **E2E・ビジュアルリグレッション・アクセシビリティ（`npm run test:e2e`, `playwright.config.ts`）**:
  - `desktop`（`1280x800`）と `mobile`（`375x812`）の 2 つのビューポートで実行。
  - スクリーンショット差分比較（`toHaveScreenshot`、`maxDiffPixelRatio: 0.03`）。
  - `@axe-core/playwright` によるアクセシビリティ自動検査。
- **Lighthouse CI（`npm run check:lhci`, `lighthouserc.json`）**:
  - `performance >= 0.85`（warn）、`accessibility >= 0.9`、`best-practices >= 0.9`、`seo >= 0.9`（error）を検証します。
- **Storybook（`npm run storybook` / `npm run build-storybook`）**:
  - 各コンポーネントに `*.stories.tsx` をコロケーション配置。

---

## 4. CI/CD ワークフロー (`.github/workflows/`)

- **`ci.yml`**（`main` ブランチへの `push` / `pull_request` で実行）:
  1. `check` ジョブ: `format:check`, `lint`, `typecheck`, `check:unused`, `check:arch`, `test`, `test:mutation`, `build`, `build-storybook`。
  2. `e2e` ジョブ（`check` 完了後に実行）: ビルド後に `npm run test:e2e` を実行し、`playwright-report/` の保存および PR へのテスト結果サマリー投稿を実施。
  3. `lighthouse` ジョブ（`check` 完了後に実行）: ビルド後に `npm run check:lhci` を実行し、`.lighthouseci/` レポートを保存。
- **`bilingual-check.yml`**:
  - Issue / PR タイトルが `"English title / 日本語タイトル"` 形式（PR は `feat(branch):` 等のプレフィックス付き）であることを検証。
  - Issue / PR 本文に `## English` が `## 日本語` より前に含まれていることを検証。

---

## 5. AI エージェント連携

- **`AGENTS.md`**: AI コーディングエージェント向けのプロジェクト構造・コマンド・開発規約を定義しています。
- **`.agents/skills/pr/` & `.github/pull_request_template.md`**: テスト結果の証跡を含むバイリンガル PR 作成フローを標準化しています。
