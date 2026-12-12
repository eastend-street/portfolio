---
id: ARCH-001
title: Component Colocation & Barrel Structure
domain: frontend
rules: true
---

# Component Colocation & Barrel Structure

## English

### Context

Component files, tests, stories, and barrel exports can drift when AI agents or developers create new UI folders without a consistent layout. ESLint checks import boundaries, but cannot verify folder-level colocation structure.

### Decision

Every component directory under `components/<Name>/` and `components/shared/<Name>/` must:

1. Use `PascalCase` for the directory name.
2. Contain an `index.ts` barrel export file.
3. Contain a primary `<Name>.tsx` component file matching the directory name.

### Do's and Don'ts

#### Do

- Colocate `index.ts`, `<Name>.tsx`, `<Name>.test.tsx`, and `<Name>.stories.tsx` inside `components/<Name>/`.
- Import components through their barrel `index.ts`.

#### Don't

- Don't create lowercase or kebab-case component directories.
- Don't omit `index.ts` or `<Name>.tsx` from a component directory.

## 日本語

### 背景 (Context)

AI エージェントや開発者が新しい UI フォルダを作成する際、一貫したレイアウトがないとコンポーネント本体・テスト・Story・バレルエクスポートの構成が崩れやすくなります。ESLint はインポート境界をチェックできますが、フォルダ単位のコロケーション構造までは検証できません。

### 決定事項 (Decision)

`components/<Name>/` および `components/shared/<Name>/` 配下のすべてのコンポーネントディレクトリは、以下を満たす必要があります：

1. ディレクトリ名に `PascalCase` を使用すること。
2. バレルエクスポート用の `index.ts` を含むこと。
3. ディレクトリ名と一致するメインのコンポーネントファイル `<Name>.tsx` を含むこと。

### 推奨事項・禁止事項 (Do's and Don'ts)

#### 推奨 (Do)

- `components/<Name>/` 内に `index.ts`、`<Name>.tsx`、`<Name>.test.tsx`、`<Name>.stories.tsx` をコロケーション（同居配置）する。
- コンポーネントはバレルファイルである `index.ts` 経由でインポートする。

#### 禁止 (Don't)

- 小文字やケバブケース（kebab-case）のコンポーネントディレクトリを作成しない。
- コンポーネントディレクトリから `index.ts` や `<Name>.tsx` を省略しない。
