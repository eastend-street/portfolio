# Engineering Harness & Quality Gates

[English](./harness.md) | [日本語](./harness.ja.md)

This repository uses a multi-layered engineering harness to keep code quality, architecture, accessibility, performance, and AI-assisted development deterministic and verifiable.

## Overview

```mermaid
flowchart LR
  Local["Local Git Hooks (Lefthook)"] --> Static["Static Analysis & ArchGate"]
  Static --> Unit["Unit & Mutation Tests"]
  Unit --> Build["Next.js & Storybook Build"]
  Build --> E2E["Playwright E2E / Visual / A11y"]
  Build --> LHCI["Lighthouse CI"]
```

Rather than relying solely on prose guidelines, enforceable rules are codified as scripts in `package.json`, ESLint configs, ArchGate ADRs, Git hooks, and GitHub Actions workflows.

---

## 1. Local Git Hooks (`lefthook.yml`)

- **`pre-commit`** (runs in parallel on staged files and re-stages fixes):
  - `oxfmt`: Formats `.js`, `.jsx`, `.ts`, `.tsx`, `.mjs`, `.json`, `.css`, and `.md` files.
  - `oxlint --fix` + `eslint --fix`: Runs fast linting and ESLint autofixes on `.js`, `.jsx`, `.ts`, `.tsx`, `.mjs` files.
- **`pre-push`** (runs in parallel):
  - `npm run typecheck`: TypeScript check (`tsc --noEmit`).
  - `npm test`: Vitest unit tests (`vitest run`).

---

## 2. Static Analysis & Architectural Boundaries

### Formatting & Linting

- **Formatter**: `oxfmt` (`.oxfmtrc.json`)
- **Linters**: `oxlint` (`.oxlintrc.json`) followed by ESLint (`eslint.config.mjs`)
- **Anti-Escape Gate (`eslint/anti-escape.mjs`)**:
  - Bans TypeScript suppression comments (`@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `@ts-check`).
  - Bans explicit `any` (`@typescript-eslint/no-explicit-any`).
  - Bans inline `eslint-disable` comments so issues are resolved at the root cause.
- **Architectural Boundaries (`eslint/boundaries.mjs`)**:
  - Requires named exports in `components/` (except Storybook CSF meta in `*.stories.*`).
  - Enforces barrel imports through each component directory's `index.ts`.
  - Prevents `components/shared/` from importing `pages/` or top-level section/layout components (`Header`, `Hero`, `About`, `Footer`, `Layout`).
  - Keeps `constants/` as pure static data without React, Next.js, or UI imports.

### Unused Code & Architecture Decision Records (ADRs)

- **`knip` (`npm run check:unused`, `knip.json`)**: Detects unused files, exports, and dependencies.
- **`archgate` (`npm run check:arch`, `.archgate/adrs/`)**:
  - `ARCH-001`: Enforces `PascalCase` component directories under `components/<Name>/` and `components/shared/<Name>/` with `index.ts` and `<Name>.tsx` colocation.
  - `ARCH-002`: Ensures all deterministic quality gate scripts remain wired in `package.json` and CI.

---

## 3. Testing, Visual Regression, Accessibility & Performance

- **Unit Testing (`npm test`)**: Vitest + React Testing Library (`components/*/*.test.tsx`).
- **Mutation Testing (`npm run test:mutation`, `stryker.config.mjs`)**: Stryker (`@stryker-mutator/vitest-runner`) targeting `components/**/*.tsx` to evaluate test suite effectiveness.
- **E2E, Visual Regression & Accessibility (`npm run test:e2e`, `playwright.config.ts`)**:
  - Runs against `desktop` (`1280x800`) and `mobile` (`375x812`) viewports.
  - Visual snapshot comparison (`toHaveScreenshot` with `maxDiffPixelRatio: 0.03`).
  - Automated accessibility checks via `@axe-core/playwright`.
- **Lighthouse CI (`npm run check:lhci`, `lighthouserc.json`)**:
  - Asserts minimum scores: `performance >= 0.85` (warn), `accessibility >= 0.9`, `best-practices >= 0.9`, and `seo >= 0.9` (error).
- **Storybook (`npm run storybook` / `npm run build-storybook`)**:
  - Component catalog colocated as `*.stories.tsx`.

---

## 4. CI/CD Workflows (`.github/workflows/`)

- **`ci.yml`** (runs on `push` and `pull_request` to `main`):
  1. `check` job: `format:check`, `lint`, `typecheck`, `check:unused`, `check:arch`, `test`, `test:mutation`, `build`, `build-storybook`.
  2. `e2e` job (after `check`): Builds the app, runs `npm run test:e2e`, uploads `playwright-report/`, and posts PR test summaries.
  3. `lighthouse` job (after `check`): Builds the app, runs `npm run check:lhci`, and uploads `.lighthouseci/` artifacts.
- **`bilingual-check.yml`**:
  - Validates that Issue and PR titles follow `"English title / 日本語タイトル"` (with standard PR prefixes such as `feat(branch):`, `fix(branch):`, `docs(branch):`, etc.).
  - Validates that Issue and PR bodies include `## English` before `## 日本語`.

---

## 5. AI Agent Workflow

- **`AGENTS.md`**: Defines project structure, commands, and conventions for AI coding agents.
- **`.agents/skills/pr/` & `.github/pull_request_template.md`**: Standardizes bilingual PR creation with verification evidence.
