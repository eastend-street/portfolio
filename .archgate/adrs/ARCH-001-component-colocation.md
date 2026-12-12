---
id: ARCH-001
title: Component Colocation & Barrel Structure
domain: frontend
rules: true
---

# Component Colocation & Barrel Structure

## Context

Component files, tests, stories, and barrel exports can drift when AI agents or developers create new UI folders without a consistent layout. ESLint checks import boundaries, but cannot verify folder-level colocation structure.

## Decision

Every component directory under `components/<Name>/` and `components/shared/<Name>/` must:

1. Use `PascalCase` for the directory name.
2. Contain an `index.ts` barrel export file.
3. Contain a primary `<Name>.tsx` component file matching the directory name.

## Do's and Don'ts

### Do

- Colocate `index.ts`, `<Name>.tsx`, `<Name>.test.tsx`, and `<Name>.stories.tsx` inside `components/<Name>/`.
- Import components through their barrel `index.ts`.

### Don't

- Don't create lowercase or kebab-case component directories.
- Don't omit `index.ts` or `<Name>.tsx` from a component directory.
