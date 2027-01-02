# Expo Flutter Mobile Skills

[![Skills Registry](https://img.shields.io/badge/Skills_Registry-CommanderEnlarge%2Fexpo-flutter-mobile-skills-0A66C2?logo=github)](https://skills.sh/CommanderEnlarge/expo-flutter-mobile-skills)
[![Agent Skills Spec](https://img.shields.io/badge/Agent_Skills-v1.12-blue)](https://skills.sh/CommanderEnlarge/expo-flutter-mobile-skills)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Agents](https://img.shields.io/badge/Agents-Claude_Code_%7C_Cursor_%7C_Codex_%7C_Windsurf-6E56CF)](https://skills.sh/CommanderEnlarge/expo-flutter-mobile-skills)

Production-ready AI coding agent skills for **Expo Flutter Mobile Skills** (`agent-skills`, `android`, `codex`, `copilot`, `cursor`, `cursor-rules`, `cursor-rules-hub`, `defi`, `expo`, `figma`, `flutter`, `game-dev`, `image`, `ios`, `landing-page`, `react-native`, `swift`, `ui-ux-pro-max`, `windsurf`), featuring deterministic workspace baseline diagnostics, architecture boundary rules, and pre-release verification checklists.

## Quick Install & Baseline Verification

Install any skill with the [`skills`](https://www.npmjs.com/package/skills) CLI and run the bundled workspace baseline inspector:

```bash
npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@agent-skills -y
node .agents/skills/agent-skills/scripts/check-agent-skills.mjs --json
```

Or install the complete repository pack:

```bash
npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills -y
node .agents/skills/agent-skills/scripts/check-agent-skills.mjs --json
```

## Included Skills (19)

| # | Skill | Domain | Diagnostic Script | Install Command | Summary |
| ---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **[`agent-skills`](./skills/agent-skills/SKILL.md)** | Agent Ecosystems | [`check-agent-skills.mjs`](./skills/agent-skills/scripts/check-agent-skills.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@agent-skills -y` | Production Agent Skills authoring and packaging patterns covering strict SKILL.md YAML frontmatter, progressive dis... |
| 2 | **[`android`](./skills/android/SKILL.md)** | Android Native Platform | [`check-android.mjs`](./skills/android/scripts/check-android.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@android -y` | Production Android engineering using Jetpack Compose, lifecycle-aware `StateFlow` collection, `SavedStateHandle` pr... |
| 3 | **[`codex`](./skills/codex/SKILL.md)** | AI Coding Agents | [`check-codex.mjs`](./skills/codex/scripts/check-codex.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@codex -y` | Production autonomous coding-agent patterns covering workspace-jailed file tools, explicit command allowlists, boun... |
| 4 | **[`copilot`](./skills/copilot/SKILL.md)** | AI Coding Agents | [`check-copilot.mjs`](./skills/copilot/scripts/check-copilot.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@copilot -y` | Production GitHub Copilot repository customization covering `.github/copilot-instructions.md`, glob-scoped `.github... |
| 5 | **[`cursor`](./skills/cursor/SKILL.md)** | AI Coding IDEs | [`check-cursor.mjs`](./skills/cursor/scripts/check-cursor.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@cursor -y` | Production Cursor IDE agent architecture covering glob-scoped .cursor/rules/*.mdc files, .cursorignore context budg... |
| 6 | **[`cursor-rules`](./skills/cursor-rules/SKILL.md)** | AI Coding IDEs | [`check-cursor-rules.mjs`](./skills/cursor-rules/scripts/check-cursor-rules.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@cursor-rules -y` | Production Cursor Rules engineering covering `.cursor/rules/*.mdc` frontmatter schemas, glob specificity, global ru... |
| 7 | **[`cursor-rules-hub`](./skills/cursor-rules-hub/SKILL.md)** | AI Coding Workflows & Rules | [`check-cursor-rules-hub.mjs`](./skills/cursor-rules-hub/scripts/check-cursor-rules-hub.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@cursor-rules-hub -y` | Production Cursor `.cursor/rules/*.mdc` authoring hub covering tight glob scoping, zero-bloat context budgets, enfo... |
| 8 | **[`defi`](./skills/defi/SKILL.md)** | Web3 & Blockchain | [`check-defi.mjs`](./skills/defi/scripts/check-defi.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@defi -y` | Production DeFi smart contract architecture enforcing Checks-Effects-Interactions (CEI), SafeERC20 non-standard tok... |
| 9 | **[`expo`](./skills/expo/SKILL.md)** | Managed React Native Platform | [`check-expo.mjs`](./skills/expo/scripts/check-expo.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@expo -y` | Production Expo engineering covering Expo Router file-based navigation, config plugins, `expo-secure-store` credent... |
| 10 | **[`figma`](./skills/figma/SKILL.md)** | Design Systems & Accessible UI | [`check-figma.mjs`](./skills/figma/scripts/check-figma.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@figma -y` | Production shadcn/ui design-system kit composing Radix UI accessibility primitives, typed `cva` variant matrices, c... |
| 11 | **[`flutter`](./skills/flutter/SKILL.md)** | Cross-Platform Mobile UI | [`check-flutter.mjs`](./skills/flutter/scripts/check-flutter.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@flutter -y` | Production Flutter 3 engineering covering Riverpod `AsyncNotifier` state management, `const` widget trees, `SliverL... |
| 12 | **[`game-dev`](./skills/game-dev/SKILL.md)** | Game Engines & Dev | [`check-game-dev.mjs`](./skills/game-dev/scripts/check-game-dev.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@game-dev -y` | Production real-time game engineering patterns covering fixed-timestep physics accumulators, spiral-of-death clampi... |
| 13 | **[`image`](./skills/image/SKILL.md)** | AI Image Generation | [`check-image.mjs`](./skills/image/scripts/check-image.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@image -y` | Production image processing and media pipeline patterns covering magic-byte validation, decompression-bomb pixel ca... |
| 14 | **[`ios`](./skills/ios/SKILL.md)** | Apple iOS Native | [`check-ios.mjs`](./skills/ios/scripts/check-ios.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@ios -y` | Production iOS native engineering patterns for Swift 6 strict concurrency, actor isolation, @Observable SwiftUI sta... |
| 15 | **[`landing-page`](./skills/landing-page/SKILL.md)** | Growth SEO & Marketing | [`check-landing-page.mjs`](./skills/landing-page/scripts/check-landing-page.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@landing-page -y` | Production landing-page architecture optimizing LCP <= 2.5s, CLS <= 0.1, INP <= 200ms, semantic conversion hierarch... |
| 16 | **[`react-native`](./skills/react-native/SKILL.md)** | Cross-Platform Mobile | [`check-react-native.mjs`](./skills/react-native/scripts/check-react-native.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@react-native -y` | Production React Native engineering for Fabric and Hermes covering UI-thread Reanimated worklets, FlashList cell re... |
| 17 | **[`swift`](./skills/swift/SKILL.md)** | Apple Native Languages | [`check-swift.mjs`](./skills/swift/scripts/check-swift.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@swift -y` | Production Swift 6 engineering featuring compile-time data-race safety, actor state isolation, structured `TaskGrou... |
| 18 | **[`ui-ux-pro-max`](./skills/ui-ux-pro-max/SKILL.md)** | Design Systems & Accessible UI | [`check-ui-ux-pro-max.mjs`](./skills/ui-ux-pro-max/scripts/check-ui-ux-pro-max.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@ui-ux-pro-max -y` | Production shadcn/ui design-system kit composing Radix UI accessibility primitives, typed `cva` variant matrices, c... |
| 19 | **[`windsurf`](./skills/windsurf/SKILL.md)** | AI Coding IDEs | [`check-windsurf.mjs`](./skills/windsurf/scripts/check-windsurf.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@windsurf -y` | Production Windsurf IDE Cascade configuration covering trigger-scoped `.windsurf/rules/*.md` files, character-budge... |

## Workspace Diagnostics

Each skill includes a read-only Node.js ESM workspace inspector under `skills/<slug>/scripts/check-<slug>.mjs` supporting `--json`, `--strict`, `--schema`, and `--cwd <dir>`:

```bash
node skills/agent-skills/scripts/check-agent-skills.mjs --json
node skills/agent-skills/scripts/check-agent-skills.mjs --schema
```

## License

MIT License — see [LICENSE](./LICENSE) for details.
