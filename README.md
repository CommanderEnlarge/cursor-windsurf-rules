# Cursor Windsurf Rules

[![Skills Registry](https://img.shields.io/badge/Skills_Registry-CommanderEnlarge%2Fcursor-windsurf-rules-0A66C2?logo=github)](https://skills.sh/CommanderEnlarge/cursor-windsurf-rules)
[![Agent Skills Spec](https://img.shields.io/badge/Agent_Skills-v1.12-blue)](https://skills.sh/CommanderEnlarge/cursor-windsurf-rules)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Agents](https://img.shields.io/badge/Agents-Claude_Code_%7C_Cursor_%7C_Codex_%7C_Windsurf-6E56CF)](https://skills.sh/CommanderEnlarge/cursor-windsurf-rules)

Production-ready AI coding agent skills for **Cursor Windsurf Rules** (`cursor`, `cursor-rules`, `cursor-rules-hub`, `windsurf`, `copilot`, `codex`, `agent-skills`, `image`, `ios`, `landing-page`, `game-dev`, `defi`), featuring deterministic workspace baseline diagnostics, architecture boundary rules, and pre-release verification checklists.

## Quick Install & Baseline Verification

Install and verify workspace baseline in one command with the [`skills`](https://www.npmjs.com/package/skills) CLI:

```bash
npx -y skills add CommanderEnlarge/cursor-windsurf-rules@cursor -y && node .agents/skills/cursor/scripts/check-cursor.mjs --json
```

Or install the complete repository pack and run diagnostics:

```bash
npx -y skills add CommanderEnlarge/cursor-windsurf-rules -y && node .agents/skills/cursor/scripts/check-cursor.mjs --json
npx -y skills add CommanderEnlarge/cursor-windsurf-rules --skill cursor --skill cursor-rules -y && node .agents/skills/cursor/scripts/check-cursor.mjs --json
```

## Included Skills (12)

| # | Skill | Domain | Diagnostic Script | Install Command | Summary |
| ---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **[`cursor`](./skills/cursor/SKILL.md)** | AI Coding IDEs | [`check-cursor.mjs`](./skills/cursor/scripts/check-cursor.mjs) | `npx -y skills add CommanderEnlarge/cursor-windsurf-rules@cursor -y && node .agents/skills/cursor/scripts/check-cursor.mjs --json` | Production Cursor IDE agent architecture covering glob-scoped .cursor/rules/*.mdc files, .cursorignore context budg... |
| 2 | **[`cursor-rules`](./skills/cursor-rules/SKILL.md)** | AI Coding IDEs | [`check-cursor-rules.mjs`](./skills/cursor-rules/scripts/check-cursor-rules.mjs) | `npx -y skills add CommanderEnlarge/cursor-windsurf-rules@cursor-rules -y && node .agents/skills/cursor-rules/scripts/check-cursor-rules.mjs --json` | Production Cursor Rules engineering covering `.cursor/rules/*.mdc` frontmatter schemas, glob specificity, global ru... |
| 3 | **[`cursor-rules-hub`](./skills/cursor-rules-hub/SKILL.md)** | AI Coding Workflows & Rules | [`check-cursor-rules-hub.mjs`](./skills/cursor-rules-hub/scripts/check-cursor-rules-hub.mjs) | `npx -y skills add CommanderEnlarge/cursor-windsurf-rules@cursor-rules-hub -y && node .agents/skills/cursor-rules-hub/scripts/check-cursor-rules-hub.mjs --json` | Production Cursor `.cursor/rules/*.mdc` authoring hub covering tight glob scoping, zero-bloat context budgets, enfo... |
| 4 | **[`windsurf`](./skills/windsurf/SKILL.md)** | AI Coding IDEs | [`check-windsurf.mjs`](./skills/windsurf/scripts/check-windsurf.mjs) | `npx -y skills add CommanderEnlarge/cursor-windsurf-rules@windsurf -y && node .agents/skills/windsurf/scripts/check-windsurf.mjs --json` | Production Windsurf IDE Cascade configuration covering trigger-scoped `.windsurf/rules/*.md` files, character-budge... |
| 5 | **[`copilot`](./skills/copilot/SKILL.md)** | AI Coding Agents | [`check-copilot.mjs`](./skills/copilot/scripts/check-copilot.mjs) | `npx -y skills add CommanderEnlarge/cursor-windsurf-rules@copilot -y && node .agents/skills/copilot/scripts/check-copilot.mjs --json` | Production GitHub Copilot repository customization covering `.github/copilot-instructions.md`, glob-scoped `.github... |
| 6 | **[`codex`](./skills/codex/SKILL.md)** | AI Coding Agents | [`check-codex.mjs`](./skills/codex/scripts/check-codex.mjs) | `npx -y skills add CommanderEnlarge/cursor-windsurf-rules@codex -y && node .agents/skills/codex/scripts/check-codex.mjs --json` | Production autonomous coding-agent patterns covering workspace-jailed file tools, explicit command allowlists, boun... |
| 7 | **[`agent-skills`](./skills/agent-skills/SKILL.md)** | Agent Ecosystems | [`check-agent-skills.mjs`](./skills/agent-skills/scripts/check-agent-skills.mjs) | `npx -y skills add CommanderEnlarge/cursor-windsurf-rules@agent-skills -y && node .agents/skills/agent-skills/scripts/check-agent-skills.mjs --json` | Production Agent Skills authoring and packaging patterns covering strict SKILL.md YAML frontmatter, progressive dis... |
| 8 | **[`image`](./skills/image/SKILL.md)** | AI Image Generation | [`check-image.mjs`](./skills/image/scripts/check-image.mjs) | `npx -y skills add CommanderEnlarge/cursor-windsurf-rules@image -y && node .agents/skills/image/scripts/check-image.mjs --json` | Production image processing and media pipeline patterns covering magic-byte validation, decompression-bomb pixel ca... |
| 9 | **[`ios`](./skills/ios/SKILL.md)** | Apple iOS Native | [`check-ios.mjs`](./skills/ios/scripts/check-ios.mjs) | `npx -y skills add CommanderEnlarge/cursor-windsurf-rules@ios -y && node .agents/skills/ios/scripts/check-ios.mjs --json` | Production iOS native engineering patterns for Swift 6 strict concurrency, actor isolation, @Observable SwiftUI sta... |
| 10 | **[`landing-page`](./skills/landing-page/SKILL.md)** | Growth SEO & Marketing | [`check-landing-page.mjs`](./skills/landing-page/scripts/check-landing-page.mjs) | `npx -y skills add CommanderEnlarge/cursor-windsurf-rules@landing-page -y && node .agents/skills/landing-page/scripts/check-landing-page.mjs --json` | Production landing-page architecture optimizing LCP <= 2.5s, CLS <= 0.1, INP <= 200ms, semantic conversion hierarch... |
| 11 | **[`game-dev`](./skills/game-dev/SKILL.md)** | Game Engines & Dev | [`check-game-dev.mjs`](./skills/game-dev/scripts/check-game-dev.mjs) | `npx -y skills add CommanderEnlarge/cursor-windsurf-rules@game-dev -y && node .agents/skills/game-dev/scripts/check-game-dev.mjs --json` | Production real-time game engineering patterns covering fixed-timestep physics accumulators, spiral-of-death clampi... |
| 12 | **[`defi`](./skills/defi/SKILL.md)** | Web3 & Blockchain | [`check-defi.mjs`](./skills/defi/scripts/check-defi.mjs) | `npx -y skills add CommanderEnlarge/cursor-windsurf-rules@defi -y && node .agents/skills/defi/scripts/check-defi.mjs --json` | Production DeFi smart contract architecture enforcing Checks-Effects-Interactions (CEI), SafeERC20 non-standard tok... |

## Workspace Diagnostics

Each skill includes a read-only Node.js ESM workspace inspector under `skills/<slug>/scripts/check-<slug>.mjs` supporting `--json`, `--strict`, `--schema`, and `--cwd <dir>`:

```bash
node skills/cursor/scripts/check-cursor.mjs --json
node skills/cursor/scripts/check-cursor.mjs --schema
```

## License

MIT License — see [LICENSE](./LICENSE) for details.
