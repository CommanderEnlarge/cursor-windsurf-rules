# Cursor Windsurf Rules

[![Skills Registry](https://img.shields.io/badge/Skills_Registry-CommanderEnlarge%2Fcursor-windsurf-rules-0A66C2?logo=github)](https://skills.sh/CommanderEnlarge/cursor-windsurf-rules)
[![Agent Skills Spec](https://img.shields.io/badge/Agent_Skills-v1.12-blue)](https://skills.sh/CommanderEnlarge/cursor-windsurf-rules)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Agents](https://img.shields.io/badge/Agents-Claude_Code_%7C_Cursor_%7C_Codex_%7C_Windsurf-6E56CF)](https://skills.sh/CommanderEnlarge/cursor-windsurf-rules)

Production-ready AI coding agent skills for **Cursor Windsurf Rules** (`cursor`, `cursor-rules`, `cursor-rules-hub`, `windsurf`, `copilot`, `codex`, `agent-skills`, `image`, `ios`, `landing-page`, `game-dev`, `defi`), featuring deterministic workspace baseline diagnostics, architecture boundary rules, and pre-release verification checklists.

## Quick Install

Install any individual skill with the [`skills`](https://www.npmjs.com/package/skills) CLI:

```bash
npx skills add CommanderEnlarge/cursor-windsurf-rules@cursor
```

Or install the complete repository pack:

```bash
npx skills add CommanderEnlarge/cursor-windsurf-rules
npx skills add CommanderEnlarge/cursor-windsurf-rules --skill cursor --skill cursor-rules
```

## Included Skills (12)

| # | Skill | Domain | Diagnostic Script | Install Command | Summary |
| ---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **[`cursor`](./skills/cursor/SKILL.md)** | AI Coding IDEs | [`check-cursor.mjs`](./skills/cursor/scripts/check-cursor.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules@cursor` | Production Cursor IDE agent architecture covering glob-scoped .cursor/rules/*.mdc files, .cursorignore context budg... |
| 2 | **[`cursor-rules`](./skills/cursor-rules/SKILL.md)** | AI Coding IDEs | [`check-cursor-rules.mjs`](./skills/cursor-rules/scripts/check-cursor-rules.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules@cursor-rules` | Production Cursor Rules engineering covering `.cursor/rules/*.mdc` frontmatter schemas, glob specificity, global ru... |
| 3 | **[`cursor-rules-hub`](./skills/cursor-rules-hub/SKILL.md)** | AI Coding Workflows & Rules | [`check-cursor-rules-hub.mjs`](./skills/cursor-rules-hub/scripts/check-cursor-rules-hub.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules@cursor-rules-hub` | Production Cursor `.cursor/rules/*.mdc` authoring hub covering tight glob scoping, zero-bloat context budgets, enfo... |
| 4 | **[`windsurf`](./skills/windsurf/SKILL.md)** | AI Coding IDEs | [`check-windsurf.mjs`](./skills/windsurf/scripts/check-windsurf.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules@windsurf` | Production Windsurf IDE Cascade configuration covering trigger-scoped `.windsurf/rules/*.md` files, character-budge... |
| 5 | **[`copilot`](./skills/copilot/SKILL.md)** | AI Coding Agents | [`check-copilot.mjs`](./skills/copilot/scripts/check-copilot.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules@copilot` | Production GitHub Copilot repository customization covering `.github/copilot-instructions.md`, glob-scoped `.github... |
| 6 | **[`codex`](./skills/codex/SKILL.md)** | AI Coding Agents | [`check-codex.mjs`](./skills/codex/scripts/check-codex.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules@codex` | Production autonomous coding-agent patterns covering workspace-jailed file tools, explicit command allowlists, boun... |
| 7 | **[`agent-skills`](./skills/agent-skills/SKILL.md)** | Agent Ecosystems | [`check-agent-skills.mjs`](./skills/agent-skills/scripts/check-agent-skills.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules@agent-skills` | Production Agent Skills authoring and packaging patterns covering strict SKILL.md YAML frontmatter, progressive dis... |
| 8 | **[`image`](./skills/image/SKILL.md)** | AI Image Generation | [`check-image.mjs`](./skills/image/scripts/check-image.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules@image` | Production image processing and media pipeline patterns covering magic-byte validation, decompression-bomb pixel ca... |
| 9 | **[`ios`](./skills/ios/SKILL.md)** | Apple iOS Native | [`check-ios.mjs`](./skills/ios/scripts/check-ios.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules@ios` | Production iOS native engineering patterns for Swift 6 strict concurrency, actor isolation, @Observable SwiftUI sta... |
| 10 | **[`landing-page`](./skills/landing-page/SKILL.md)** | Growth SEO & Marketing | [`check-landing-page.mjs`](./skills/landing-page/scripts/check-landing-page.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules@landing-page` | Production landing-page architecture optimizing LCP <= 2.5s, CLS <= 0.1, INP <= 200ms, semantic conversion hierarch... |
| 11 | **[`game-dev`](./skills/game-dev/SKILL.md)** | Game Engines & Dev | [`check-game-dev.mjs`](./skills/game-dev/scripts/check-game-dev.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules@game-dev` | Production real-time game engineering patterns covering fixed-timestep physics accumulators, spiral-of-death clampi... |
| 12 | **[`defi`](./skills/defi/SKILL.md)** | Web3 & Blockchain | [`check-defi.mjs`](./skills/defi/scripts/check-defi.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules@defi` | Production DeFi smart contract architecture enforcing Checks-Effects-Interactions (CEI), SafeERC20 non-standard tok... |

## Workspace Diagnostics

Each skill includes a read-only Node.js ESM workspace inspector under `skills/<slug>/scripts/check-<slug>.mjs` supporting `--json`, `--strict`, `--schema`, and `--cwd <dir>`:

```bash
node skills/cursor/scripts/check-cursor.mjs --json
node skills/cursor/scripts/check-cursor.mjs --schema
```

## License

MIT License — see [LICENSE](./LICENSE) for details.
