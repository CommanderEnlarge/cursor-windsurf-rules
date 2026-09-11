# AI Coding IDE Workspace Rules for Cursor, Windsurf & Copilot

AI Coding IDE Workspace Rules for Cursor, Windsurf & Copilot — curated by Commander Enlarge (@CommanderEnlarge) covering cursor, cursor-rules, cursor-rules-hub, windsurf.

- **Repository**: `CommanderEnlarge/cursor-windsurf-rules`
- **Skills**: 12 domain-native Agent Skills
- **Stacks**: C++20 / Real-Time Fixed-Timestep Simulation Engine (1), Cursor IDE Rules (.cursor/rules/*.mdc) & MCP Governance (1), Cursor MDC / Glob-Scoped Agent Rules, Monorepo Boundaries & Verification Contracts (1), GitHub Copilot Customization (`.github/copilot-instructions.md` & `.instructions.md`) (1), Node.js ESM / Agent Skills Specification (SKILL.md & Progressive Disclosure) (1), Node.js ESM / `.cursor/rules/*.mdc` Rule Authoring & CI Governance Linter (1), Python / Autonomous Coding Agent Harness & Sandboxed Tool Loop (1), Semantic HTML5 / Critical CSS / Core Web Vitals (1), Solidity 0.8.28 / Foundry / EVM Smart Contracts (1), Streaming Image Pipeline (libvips / Sharp / AVIF & WebP) (1), Swift 6 / SwiftUI / Apple Platforms (1), Windsurf Cascade Architecture (`.windsurf/rules/*.md`, Workflows & `.codeiumignore`) (1)
- **Diagnostic Runtime**: Node.js ESM built-ins only (`node:fs`, `node:path`) — zero external dependencies, zero network calls, zero subprocesses
- **License**: [MIT](./LICENSE)

## Quick Install

Install the full skill pack with the Agent Skills CLI:

```bash
npx skills add CommanderEnlarge/cursor-windsurf-rules
```

List available skills or install specific skills selectively:

```bash
npx skills add CommanderEnlarge/cursor-windsurf-rules --list
npx skills add CommanderEnlarge/cursor-windsurf-rules --skill cursor
npx skills add CommanderEnlarge/cursor-windsurf-rules --skill cursor --skill cursor-rules
```

## Skills Catalog

| # | Skill | Title | Category | Stack Profile | Diagnostic Script | Install Command |
| ---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | [`cursor`](./skills/cursor/SKILL.md) | Cursor | AI Coding IDEs | Cursor IDE Rules (.cursor/rules/*.mdc) & MCP Governance | [`check-cursor.mjs`](./skills/cursor/scripts/check-cursor.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules --skill cursor` |
| 2 | [`cursor-rules`](./skills/cursor-rules/SKILL.md) | Cursor Rules | AI Coding IDEs | Node.js ESM / `.cursor/rules/*.mdc` Rule Authoring & CI Governance Linter | [`check-cursor-rules.mjs`](./skills/cursor-rules/scripts/check-cursor-rules.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules --skill cursor-rules` |
| 3 | [`cursor-rules-hub`](./skills/cursor-rules-hub/SKILL.md) | Cursor Rules Hub | AI Coding Workflows & Rules | Cursor MDC / Glob-Scoped Agent Rules, Monorepo Boundaries & Verification Contracts | [`check-cursor-rules-hub.mjs`](./skills/cursor-rules-hub/scripts/check-cursor-rules-hub.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules --skill cursor-rules-hub` |
| 4 | [`windsurf`](./skills/windsurf/SKILL.md) | Windsurf | AI Coding IDEs | Windsurf Cascade Architecture (`.windsurf/rules/*.md`, Workflows & `.codeiumignore`) | [`check-windsurf.mjs`](./skills/windsurf/scripts/check-windsurf.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules --skill windsurf` |
| 5 | [`copilot`](./skills/copilot/SKILL.md) | Copilot | AI Coding Agents | GitHub Copilot Customization (`.github/copilot-instructions.md` & `.instructions.md`) | [`check-copilot.mjs`](./skills/copilot/scripts/check-copilot.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules --skill copilot` |
| 6 | [`codex`](./skills/codex/SKILL.md) | Codex | AI Coding Agents | Python / Autonomous Coding Agent Harness & Sandboxed Tool Loop | [`check-codex.mjs`](./skills/codex/scripts/check-codex.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules --skill codex` |
| 7 | [`agent-skills`](./skills/agent-skills/SKILL.md) | Agent Skills | Agent Ecosystems | Node.js ESM / Agent Skills Specification (SKILL.md & Progressive Disclosure) | [`check-agent-skills.mjs`](./skills/agent-skills/scripts/check-agent-skills.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules --skill agent-skills` |
| 8 | [`image`](./skills/image/SKILL.md) | Image | AI Image Generation | Streaming Image Pipeline (libvips / Sharp / AVIF & WebP) | [`check-image.mjs`](./skills/image/scripts/check-image.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules --skill image` |
| 9 | [`ios`](./skills/ios/SKILL.md) | iOS | Apple iOS Native | Swift 6 / SwiftUI / Apple Platforms | [`check-ios.mjs`](./skills/ios/scripts/check-ios.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules --skill ios` |
| 10 | [`landing-page`](./skills/landing-page/SKILL.md) | Landing Page | Growth SEO & Marketing | Semantic HTML5 / Critical CSS / Core Web Vitals | [`check-landing-page.mjs`](./skills/landing-page/scripts/check-landing-page.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules --skill landing-page` |
| 11 | [`game-dev`](./skills/game-dev/SKILL.md) | Game Dev | Game Engines & Dev | C++20 / Real-Time Fixed-Timestep Simulation Engine | [`check-game-dev.mjs`](./skills/game-dev/scripts/check-game-dev.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules --skill game-dev` |
| 12 | [`defi`](./skills/defi/SKILL.md) | DeFi | Web3 & Blockchain | Solidity 0.8.28 / Foundry / EVM Smart Contracts | [`check-defi.mjs`](./skills/defi/scripts/check-defi.mjs) | `npx skills add CommanderEnlarge/cursor-windsurf-rules --skill defi` |

## Skill Summaries & References

| Skill | Summary | References |
| :--- | :--- | :--- |
| [`cursor`](./skills/cursor/SKILL.md) | Production Cursor IDE agent architecture covering glob-scoped .cursor/rules/*.mdc files, .cursorignore context budgeting, read-only MCP tool policies, and deterministic verification loops. | [Architecture](./skills/cursor/references/architecture-rules.md) · [Checklist](./skills/cursor/references/verification-checklist.md) |
| [`cursor-rules`](./skills/cursor-rules/SKILL.md) | Production Cursor Rules engineering covering `.cursor/rules/*.mdc` frontmatter schemas, glob specificity, global rule budgets, conflict detection, and automated CI rule-suite linting. | [Architecture](./skills/cursor-rules/references/architecture-rules.md) · [Checklist](./skills/cursor-rules/references/verification-checklist.md) |
| [`cursor-rules-hub`](./skills/cursor-rules-hub/SKILL.md) | Production Cursor `.cursor/rules/*.mdc` authoring hub covering tight glob scoping, zero-bloat context budgets, enforceable architectural invariants, and deterministic post-edit verification gates. | [Architecture](./skills/cursor-rules-hub/references/architecture-rules.md) · [Checklist](./skills/cursor-rules-hub/references/verification-checklist.md) |
| [`windsurf`](./skills/windsurf/SKILL.md) | Production Windsurf IDE Cascade configuration covering trigger-scoped `.windsurf/rules/*.md` files, character-budget discipline, `.windsurf/workflows/` playbooks, and `.codeiumignore` secret hygiene. | [Architecture](./skills/windsurf/references/architecture-rules.md) · [Checklist](./skills/windsurf/references/verification-checklist.md) |
| [`copilot`](./skills/copilot/SKILL.md) | Production GitHub Copilot repository customization covering `.github/copilot-instructions.md`, glob-scoped `.github/instructions/*.instructions.md` files, reusable prompt files, and CI-aligned verification. | [Architecture](./skills/copilot/references/architecture-rules.md) · [Checklist](./skills/copilot/references/verification-checklist.md) |
| [`codex`](./skills/codex/SKILL.md) | Production autonomous coding-agent patterns covering workspace-jailed file tools, explicit command allowlists, bounded step/output budgets, and deterministic test-gated patches. | [Architecture](./skills/codex/references/architecture-rules.md) · [Checklist](./skills/codex/references/verification-checklist.md) |
| [`agent-skills`](./skills/agent-skills/SKILL.md) | Production Agent Skills authoring and packaging patterns covering strict SKILL.md YAML frontmatter, progressive disclosure budgets, symlink-safe references, and deterministic CLI validators. | [Architecture](./skills/agent-skills/references/architecture-rules.md) · [Checklist](./skills/agent-skills/references/verification-checklist.md) |
| [`image`](./skills/image/SKILL.md) | Production image processing and media pipeline patterns covering magic-byte validation, decompression-bomb pixel caps, EXIF stripping, and bounded libvips streaming. | [Architecture](./skills/image/references/architecture-rules.md) · [Checklist](./skills/image/references/verification-checklist.md) |
| [`ios`](./skills/ios/SKILL.md) | Production iOS native engineering patterns for Swift 6 strict concurrency, actor isolation, @Observable SwiftUI state, structured cancellation, and Keychain-safe networking. | [Architecture](./skills/ios/references/architecture-rules.md) · [Checklist](./skills/ios/references/verification-checklist.md) |
| [`landing-page`](./skills/landing-page/SKILL.md) | Production landing-page architecture optimizing LCP <= 2.5s, CLS <= 0.1, INP <= 200ms, semantic conversion hierarchy, progressive HTML forms, and zero-hydration static delivery. | [Architecture](./skills/landing-page/references/architecture-rules.md) · [Checklist](./skills/landing-page/references/verification-checklist.md) |
| [`game-dev`](./skills/game-dev/SKILL.md) | Production real-time game engineering patterns covering fixed-timestep physics accumulators, spiral-of-death clamping, decoupled render interpolation, and zero-allocation hot loops. | [Architecture](./skills/game-dev/references/architecture-rules.md) · [Checklist](./skills/game-dev/references/verification-checklist.md) |
| [`defi`](./skills/defi/SKILL.md) | Production DeFi smart contract architecture enforcing Checks-Effects-Interactions (CEI), SafeERC20 non-standard token handling, ERC-4626 inflation guards, and Foundry stateful invariant testing. | [Architecture](./skills/defi/references/architecture-rules.md) · [Checklist](./skills/defi/references/verification-checklist.md) |

## Repository Layout

Every skill lives under `skills/<slug>/` with five self-contained files:

```text
cursor-windsurf-rules/
├── README.md
├── LICENSE
├── .gitignore
└── skills/
    └── cursor/
        ├── SKILL.md
        ├── package.json
        ├── scripts/check-cursor.mjs
        └── references/
            ├── architecture-rules.md
            └── verification-checklist.md
```

## Local Verification

Every diagnostic script runs directly with Node.js (zero `npm install` required) and supports `--json`, `--strict`, `--schema`, and `--cwd <dir>`:

```bash
node --check skills/cursor/scripts/check-cursor.mjs
node skills/cursor/scripts/check-cursor.mjs --json --cwd .
node skills/cursor/scripts/check-cursor.mjs --schema --cwd .
```

## License

MIT — Copyright (c) Commander Enlarge. See [LICENSE](./LICENSE).
