# Portfolio

Personal portfolio website for Jun Yamada, built with Next.js (Pages Router), React, TypeScript, and Tailwind CSS.

## Commands

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create an optimized production build (`next build`)
- `npm test` — Run Vitest unit tests
- `npm run test:e2e` — Run Playwright E2E and visual regression tests
- `npm run test:e2e:update` — Update Playwright baseline screenshots
- `npm run lint` — Run `oxlint` and ESLint (`eslint .`)
- `npm run typecheck` — Run TypeScript type check (`tsc --noEmit`)
- `npm run check:unused` — Detect unused files, exports, and dependencies (`knip`)
- `npm run check` — Run all quality gates (`format:check`, `lint`, `typecheck`, `check:unused`, `test`)
- `npm run format` — Format files with `oxfmt`
- `npm run format:check` — Check formatting with `oxfmt`
- `npm run storybook` — Start Storybook on port 6006
- `npm run build-storybook` — Build static Storybook

## Project Structure

- `pages/` — Next.js Pages Router (`index.tsx`, `_app.tsx`, `_document.tsx`, `404.tsx`)
- `components/` — UI components (`Header`, `Hero`, `About`, `Footer`, `Layout`, `shared/`) with colocated `*.test.tsx` and `*.stories.tsx`
- `constants/` — Static site metadata (`info.ts`) and skills (`skills.ts`)
- `styles/` — Global styles (`globals.css`, Tailwind CSS v4) and fonts (`fonts.css`)
- `public/` — Static images and assets

## Conventions

- Styling uses Tailwind CSS v4 (`@tailwindcss/postcss` in `postcss.config.mjs` and `styles/globals.css`).
- Linting and formatting use `oxlint` (`.oxlintrc.json`), ESLint flat config (`eslint.config.mjs`), and `oxfmt` (`.oxfmtrc.json`), with `lefthook` (`lefthook.yml`) running pre-commit checks.
- Keep changes minimal and verify with `npm run check`, `npm run check:arch`, `npm run test:e2e`, and `npm run build`.
- Create an Issue before starting work, and write all Issues and PRs in bilingual format (`English / 日本語` in titles; `## English` before `## 日本語` in bodies).
- Write and update ArchGate ADRs (`.archgate/adrs/*.md`) in bilingual format within a single file (`## English` before `## 日本語`), keeping the YAML frontmatter in English.
- Follow `.github/pull_request_template.md` and `.agents/skills/pr/SKILL.md` when creating PRs.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
