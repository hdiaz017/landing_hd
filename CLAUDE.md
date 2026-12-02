# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

See also `AGENTS.md` (shared agent instructions and links to the Astro docs guides to consult before routing, components, framework integrations, content collections, styling, or i18n work).

## Project state

Freshly scaffolded from the Astro "basics" starter (Astro 7, single `astro` dependency, empty `astro.config.mjs`). `src/components/Welcome.astro` and the default `index.astro` content are starter placeholders meant to be replaced. No UI framework, Tailwind, content collections, tests, or linter are configured yet.

## Commands

Package manager is **pnpm** (Node >= 22.23.4). `pnpm-workspace.yaml` holds `minimumReleaseAgeExclude` entries for pinned Astro packages; if you bump Astro versions and pnpm refuses to install due to release-age policy, that list is where exclusions go.

- `pnpm install`
- Dev server: run in background with `pnpm astro dev --background`; manage with `pnpm astro dev stop | status | logs` (default http://localhost:4321)
- `pnpm build` — static build to `./dist/`
- `pnpm preview` — serve the built site
- `pnpm astro check` — type-check `.astro`/TS files (first run prompts to install `@astrojs/check` + `typescript`)
- `pnpm astro add <integration>` — add integrations (react, tailwind, etc.) instead of wiring config by hand

There is no test suite.

## Architecture

Standard Astro file-based routing: every file in `src/pages/` is a route. Pages wrap content in `src/layouts/Layout.astro`, which owns the `<html>`/`<head>` shell (title, favicons) and renders page content via `<slot />`. Static files in `public/` are served from `/`; images in `src/assets/` are imported and processed by Astro. TypeScript uses `astro/tsconfigs/strict`.

## Spec-driven workflow

Project skills in `.agents/skills/` (and `.claude/skills/`) define a spec-first process for larger features:

- `/spec <feature>` — interactively designs a spec (clarifying questions first, no code) and saves it under `specs/NN-name.md` using `.agents/skills/spec/template.md`.
- `/spec-impl <NN-spec-name>` — implements a spec only if its state is "Approved"; creates/switches to a branch named after the spec and implements step by step with diff review pauses. Optional config in `specs/.spec-config.yml` (`AutoCreateBranch`, `AutoCommitSteps`).

Specs are written in the same language as the user's initial prompt and should match the conventions of existing specs.
