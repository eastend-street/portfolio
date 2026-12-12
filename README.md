# Portfolio

Personal portfolio website for Jun Yamada, built with Next.js (Pages Router), React, TypeScript, and Tailwind CSS.

Website: https://junyamada.vercel.app/

## Tech Stack

- **Core**: Next.js 16 (Pages Router), React 19, TypeScript, Tailwind CSS v4, Node.js (`>=22.0.0`)
- **Testing & Verification**: Vitest, React Testing Library, Playwright (E2E, Visual Regression, `@axe-core/playwright`), Stryker (Mutation Testing), Storybook, Lighthouse CI
- **Linting & Architecture**: `oxlint`, ESLint, `oxfmt`, `knip`, `archgate`, `lefthook`
- **Hosting & CI**: Vercel, GitHub Actions

## Getting Started

```bash
# Install dependencies (also installs Lefthook Git hooks via `prepare`)
npm install

# Start the development server
npm run dev

# Start Storybook on port 6006
npm run storybook
```

## Scripts

| Command                 | Description                                                         |
| :---------------------- | :------------------------------------------------------------------ |
| `npm run dev`           | Start Next.js development server                                    |
| `npm run build`         | Create production build                                             |
| `npm run check`         | Run `format:check`, `lint`, `typecheck`, `check:unused`, and `test` |
| `npm run check:arch`    | Verify architectural ADRs with ArchGate                             |
| `npm run test`          | Run Vitest unit tests                                               |
| `npm run test:mutation` | Run Stryker mutation tests                                          |
| `npm run test:e2e`      | Run Playwright E2E, visual, and accessibility tests                 |
| `npm run check:lhci`    | Run Lighthouse CI audits                                            |
| `npm run format`        | Format files with `oxfmt`                                           |
| `npm run storybook`     | Start Storybook dev server                                          |

## Directory Structure

```text
.agents/     --- AI agent skills
.archgate/   --- Architecture Decision Records (ADRs) & automated rules
.github/     --- CI workflows, Issue/PR templates, and CODEOWNERS
components/  --- UI components with colocated tests, stories, and barrel exports
constants/   --- Pure static site metadata and skills data
docs/        --- Engineering documentation (English & Japanese)
e2e/         --- Playwright E2E, visual regression, and accessibility tests
eslint/      --- Custom ESLint configs (anti-escape & boundary rules)
pages/       --- Next.js Pages Router
public/      --- Static image assets
styles/      --- Global CSS (Tailwind CSS v4) and fonts
```

## Engineering Harness

This repository uses deterministic quality gates—including Git hooks (`lefthook`), anti-escape and boundary ESLint rules, ArchGate ADRs, Stryker mutation testing, Playwright visual/a11y tests, Lighthouse CI, and bilingual Issue/PR checks.

For full details, see:

- [Engineering Harness & Quality Gates (English)](./docs/harness.md)
- [エンジニアリングハーネス & 品質ゲート (日本語)](./docs/harness.ja.md)

## Author

[eastend-street](https://github.com/eastend-street)
