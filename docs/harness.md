# Engineering Harness & Quality Gates

[English](./harness.md) | [日本語](./harness.ja.md)

This repository uses a multi-layered engineering harness to keep code quality, architecture, accessibility, performance, and AI-assisted development verifiable.

Rather than relying solely on prose guidelines, checks are automated using dedicated tools wired into `package.json`, Git hooks, and GitHub Actions. For exact rules, thresholds, and targets, refer to each tool's configuration file.

## Overview

```mermaid
flowchart LR
  Local["Local Git Hooks (Lefthook)"] --> Static["Static Analysis & ArchGate"]
  Static --> Unit["Unit & Mutation Tests"]
  Unit --> Build["Next.js & Storybook Build"]
  Build --> E2E["Playwright E2E / Visual / A11y"]
  Build --> LHCI["Lighthouse CI"]
```

---

## Tools & Responsibilities

| Layer                   | Tools                         | Purpose                                                                 | Config / Location                                                  |
| :---------------------- | :---------------------------- | :---------------------------------------------------------------------- | :----------------------------------------------------------------- |
| **Git Hooks**           | Lefthook                      | Run formatting, linting, typechecking, and unit tests on commit/push    | `lefthook.yml`                                                     |
| **Formatting**          | oxfmt                         | Consistent code and Markdown formatting                                 | `.oxfmtrc.json`                                                    |
| **Linting**             | oxlint, ESLint                | Fast static linting and custom project rules                            | `.oxlintrc.json`, `eslint.config.mjs`, `eslint/`                   |
| **Type Checking**       | TypeScript                    | Static type verification (`tsc --noEmit`)                               | `tsconfig.json`                                                    |
| **Unused Code**         | Knip                          | Detect unused files, exports, and dependencies                          | `knip.json`                                                        |
| **Architecture**        | ArchGate                      | Verify Architecture Decision Records (ADRs)                             | `.archgate/`                                                       |
| **Unit Testing**        | Vitest, React Testing Library | Component and unit behavior tests                                       | `vitest.config.mts`, `components/`                                 |
| **Mutation Testing**    | Stryker                       | Evaluate unit test suite effectiveness                                  | `stryker.config.mjs`                                               |
| **E2E / Visual / A11y** | Playwright, axe-core          | End-to-end flows, visual regression, and accessibility audits           | `playwright.config.ts`, `e2e/`                                     |
| **Performance & SEO**   | Lighthouse CI                 | Audit performance, accessibility, best practices, and SEO               | `lighthouserc.json`                                                |
| **UI Catalog**          | Storybook                     | Isolated component development and documentation                        | `.storybook/`, `*.stories.tsx`                                     |
| **CI/CD**               | GitHub Actions                | Automated quality gates, E2E, Lighthouse, and bilingual Issue/PR checks | `.github/workflows/`                                               |
| **AI Agent Workflow**   | AGENTS.md, Agent Skills       | Shared conventions and PR workflow for AI coding agents                 | `AGENTS.md`, `.agents/skills/`, `.github/pull_request_template.md` |
