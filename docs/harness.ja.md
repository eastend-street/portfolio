# エンジニアリングハーネス & 品質ゲート

[English](./harness.md) | [日本語](./harness.ja.md)

このリポジトリでは、コード品質・アーキテクチャ・アクセシビリティ・パフォーマンス・AIエージェントによる開発を継続的に検証するため、多層的なエンジニアリングハーネスを導入しています。

文章によるルールだけに頼らず、`package.json` のスクリプト・Git フック・GitHub Actions に各ツールを組み込んで自動検証しています。具体的なチェック内容や閾値などの詳細は、それぞれの設定ファイルを参照してください。

## 全体像

```mermaid
flowchart LR
  Local["ローカル Git フック (Lefthook)"] --> Static["静的解析 & ArchGate"]
  Static --> Unit["単体テスト & ミューテーションテスト"]
  Unit --> Build["Next.js & Storybook ビルド"]
  Build --> E2E["Playwright E2E / Visual / A11y"]
  Build --> LHCI["Lighthouse CI"]
```

---

## 採用ツールと役割

| レイヤー                   | ツール                        | 役割                                                                      | 設定ファイル / 配置場所                                            |
| :------------------------- | :---------------------------- | :------------------------------------------------------------------------ | :----------------------------------------------------------------- |
| **Git フック**             | Lefthook                      | コミット / プッシュ時の自動整形・Lint・型チェック・単体テスト実行         | `lefthook.yml`                                                     |
| **フォーマッタ**           | oxfmt                         | コードおよび Markdown のフォーマット統一                                  | `.oxfmtrc.json`                                                    |
| **リンター**               | oxlint, ESLint                | 高速な静的解析およびプロジェクト固有のカスタムルール適用                  | `.oxlintrc.json`, `eslint.config.mjs`, `eslint/`                   |
| **型チェック**             | TypeScript                    | 静的型検証（`tsc --noEmit`）                                              | `tsconfig.json`                                                    |
| **未使用コード検出**       | Knip                          | 未使用ファイル・エクスポート・依存関係の検出                              | `knip.json`                                                        |
| **アーキテクチャ検査**     | ArchGate                      | Architecture Decision Records (ADR) に基づく構造チェック                  | `.archgate/`                                                       |
| **単体テスト**             | Vitest, React Testing Library | コンポーネントおよびロジックの単体テスト                                  | `vitest.config.mts`, `components/`                                 |
| **ミューテーションテスト** | Stryker                       | 単体テストの検出力評価                                                    | `stryker.config.mjs`                                               |
| **E2E / Visual / A11y**    | Playwright, axe-core          | E2E テスト・ビジュアルリグレッション・アクセシビリティ検査                | `playwright.config.ts`, `e2e/`                                     |
| **パフォーマンス & SEO**   | Lighthouse CI                 | パフォーマンス・アクセシビリティ・Best Practices・SEO の計測              | `lighthouserc.json`                                                |
| **UI カタログ**            | Storybook                     | コンポーネント単体の開発・確認環境                                        | `.storybook/`, `*.stories.tsx`                                     |
| **CI/CD**                  | GitHub Actions                | 各種品質ゲート・E2E・Lighthouse・バイリンガル Issue/PR チェックの自動実行 | `.github/workflows/`                                               |
| **AI エージェント運用**    | AGENTS.md, Agent Skills       | AI コーディングエージェント向けの規約および PR 作成フロー                 | `AGENTS.md`, `.agents/skills/`, `.github/pull_request_template.md` |
