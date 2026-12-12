---
name: pr
description: Create clear, scannable, bilingual (English / 日本語) Pull Requests with visual diagrams, Playwright test evidence, and Merge Danger assessment.
---

# Pull Request Workflow

Follow this workflow whenever creating a Pull Request in this repository:

## 1. Title & Language Rules

- **Title format**: `English title / 日本語タイトル`
- **Body format**: Always write the **English** section first, followed by the **日本語** section (`---` separator between them).
- Follow `.github/pull_request_template.md`.

## 2. Visual Diagram in Summary (No Walls of Text)

- Lead `## Summary` / `## 概要` with the clearest visual representation of the change instead of long paragraphs:
  - Prefer an **abstract, icon-rich SVG diagram** (e.g., saved under `.github/pr-assets/` or `pr-screenshots` branch and embedded with `<img src="..." />`) or a **Mermaid flowchart (`graph LR` / `graph TD`) with emoji icons** (`🎨`, `🧩`, `⚙️`, `🧪`, `🛡️`).
  - Keep text inside nodes short and scannable; focus on what changed and how data/dependencies flow.

## 3. Verification & Playwright Screenshots

- Run `npm run check` and `npm run test:e2e` (or `npm run test:e2e:update` when UI changes are intentional).
- Post a **PR comment** containing:
  1. Each test case added or verified for this PR
  2. Exact pass/fail results
  3. Screenshots from Playwright (`e2e/__screenshots__/` or uploaded evidence) showing the rendered UI / visual diff.

## 4. Merge Danger

- State **Door** (`two-way` if easily revertible, `one-way` if destructive/irreversible) and **Blast Radius** (`low`, `medium`, `high`).
