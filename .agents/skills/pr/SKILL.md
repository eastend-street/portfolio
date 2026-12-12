---
name: pr
description: Create clear, scannable, bilingual (English / 日本語) Pull Requests with visual diagrams, Playwright test evidence, and Merge Danger assessment.
---

# Pull Request Workflow

Follow this workflow whenever creating a Pull Request in this repository:

## 1. Branch & Title Format

- **Branch prefix**: Always use a standard prefix (`feat/`, `fix/`, `chore/`, `docs/`, `refactor/`, `ci/`), e.g. `feat/add-footer-linkedin`.
- **Title format**: `{type}({branch_name}): English title / 日本語タイトル`
  - Example: `feat(add-footer-linkedin): Add LinkedIn link to footer / フッターに LinkedIn リンクを追加`
- **Body format**: Always write the **English** section first, followed by the **日本語** section (`---` separator between them), following `.github/pull_request_template.md`.

## 2. Visual Summary in BOTH English and Japanese Sections

Include a visual summary in **both** `## English` (`### Summary`) and `## 日本語` (`### 概要`):

- **For UI changes**: Use a side-by-side **As-Is (Before) / To-Be (After)** screenshot comparison table with fixed-width `<img>` tags (`width="100%"`) so Retina images do not overflow:
  ```markdown
  | Before (As-Is)                                     | After (To-Be)                                    |
  | :------------------------------------------------- | :----------------------------------------------- |
  | <img src="BEFORE_URL" width="100%" alt="Before" /> | <img src="AFTER_URL" width="100%" alt="After" /> |
  ```
  - Wrap secondary viewports (e.g., mobile or per-section matrices) inside `<details><summary>...</summary>...</details>`.
- **For non-UI / architecture / CI changes**: Lead with a concise **Mermaid flowchart (`flowchart LR`) with emoji icons** (`🎨`, `🧩`, `⚙️`, `🧪`, `🛡️`) or an abstract **SVG diagram** saved under `.github/pr-assets/`.

## 3. Verification & Playwright Screenshots

- Run `npm run check`, `npm run check:arch`, and `npm run test:e2e` (or `npm run test:e2e:update` when UI changes are intentional).
- Post a **PR comment** containing:
  1. Each test case added or verified for this PR
  2. Exact pass/fail results
  3. Screenshots from Playwright (`e2e/__screenshots__/`) showing the rendered UI / visual diff.

## 4. Merge Danger & Impact Analysis

- Run `npm run analyze:impact` (e.g. `npm run analyze:impact -- --base origin/main --head HEAD`) to inspect the reverse-dependency graph, distant hops (`>= 3`), and cross-domain impact.
- State **Door** (`two-way` if easily revertible, `one-way` if destructive/irreversible) and **Blast Radius** (`low`, `medium`, `high`), reflecting any distant or cross-domain impact detected.
- Note: `.github/workflows/impact-graph.yml` also automatically posts/updates the Mermaid impact graph as a PR comment.
