---
id: ARCH-002
title: Deterministic Quality Gates
domain: governance
rules: true
---

# Deterministic Quality Gates

## Context

Relying on prose rules alone leads to probabilistic drift. All enforceable checks—formatting, linting, type checking, unused code detection, unit tests, and E2E visual tests—must be wired as deterministic scripts in `package.json` and executed in CI.

## Decision

`package.json` must define the standard quality gate scripts: `format:check`, `lint`, `typecheck`, `check:unused`, `check:arch`, `check`, `test`, and `test:e2e`.

## Do's and Don'ts

### Do

- Keep all quality gate scripts defined and wired in `package.json` and CI.
- Convert repeated review feedback into deterministic lint, ArchGate, or test rules.

### Don't

- Don't remove or bypass deterministic quality gate scripts.
