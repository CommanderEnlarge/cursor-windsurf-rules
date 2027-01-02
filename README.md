# Expo Flutter Mobile Skills

[![Skills Registry](https://img.shields.io/badge/Skills_Registry-CommanderEnlarge%2Fexpo-flutter-mobile-skills-0A66C2?logo=github)](https://skills.sh/CommanderEnlarge/expo-flutter-mobile-skills)
[![Agent Skills Spec](https://img.shields.io/badge/Agent_Skills-v1.12-blue)](https://skills.sh/CommanderEnlarge/expo-flutter-mobile-skills)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Agents](https://img.shields.io/badge/Agents-Claude_Code_%7C_Cursor_%7C_Codex_%7C_Windsurf-6E56CF)](https://skills.sh/CommanderEnlarge/expo-flutter-mobile-skills)

Production-ready AI coding agent skills for **Expo Flutter Mobile Skills** (`cursor`, `windsurf`, `cursor-rules-hub`, `expo`, `react-native`, `flutter`, `ios`, `android`, `swift`, `figma`), featuring deterministic workspace baseline diagnostics, architecture boundary rules, and pre-release verification checklists.

## Quick Install & Baseline Verification

Install any skill with the [`skills`](https://www.npmjs.com/package/skills) CLI and run the bundled workspace baseline inspector:

```bash
npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@cursor -y
node .agents/skills/cursor/scripts/check-cursor.mjs --json
```

Or install the complete repository pack:

```bash
npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills -y
node .agents/skills/cursor/scripts/check-cursor.mjs --json
```

## Included Skills (10)

| # | Skill | Domain | Diagnostic Script | Install Command | Summary |
| ---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **[`cursor`](./skills/cursor/SKILL.md)** | AI Coding IDEs | [`check-cursor.mjs`](./skills/cursor/scripts/check-cursor.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@cursor -y` | Production Cursor IDE agent architecture covering glob-scoped .cursor/rules/*.mdc files, .cursorignore context budg... |
| 2 | **[`windsurf`](./skills/windsurf/SKILL.md)** | AI Coding IDEs | [`check-windsurf.mjs`](./skills/windsurf/scripts/check-windsurf.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@windsurf -y` | Production Windsurf IDE Cascade configuration covering trigger-scoped `.windsurf/rules/*.md` files, character-budge... |
| 3 | **[`cursor-rules-hub`](./skills/cursor-rules-hub/SKILL.md)** | AI Coding Workflows & Rules | [`check-cursor-rules-hub.mjs`](./skills/cursor-rules-hub/scripts/check-cursor-rules-hub.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@cursor-rules-hub -y` | Production Cursor `.cursor/rules/*.mdc` authoring hub covering tight glob scoping, zero-bloat context budgets, enfo... |
| 4 | **[`expo`](./skills/expo/SKILL.md)** | Managed React Native Platform | [`check-expo.mjs`](./skills/expo/scripts/check-expo.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@expo -y` | Production Expo engineering covering Expo Router file-based navigation, config plugins, `expo-secure-store` credent... |
| 5 | **[`react-native`](./skills/react-native/SKILL.md)** | Cross-Platform Mobile | [`check-react-native.mjs`](./skills/react-native/scripts/check-react-native.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@react-native -y` | Production React Native engineering for Fabric and Hermes covering UI-thread Reanimated worklets, FlashList cell re... |
| 6 | **[`flutter`](./skills/flutter/SKILL.md)** | Cross-Platform Mobile UI | [`check-flutter.mjs`](./skills/flutter/scripts/check-flutter.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@flutter -y` | Production Flutter 3 engineering covering Riverpod `AsyncNotifier` state management, `const` widget trees, `SliverL... |
| 7 | **[`ios`](./skills/ios/SKILL.md)** | Apple iOS Native | [`check-ios.mjs`](./skills/ios/scripts/check-ios.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@ios -y` | Production iOS native engineering patterns for Swift 6 strict concurrency, actor isolation, @Observable SwiftUI sta... |
| 8 | **[`android`](./skills/android/SKILL.md)** | Android Native Platform | [`check-android.mjs`](./skills/android/scripts/check-android.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@android -y` | Production Android engineering using Jetpack Compose, lifecycle-aware `StateFlow` collection, `SavedStateHandle` pr... |
| 9 | **[`swift`](./skills/swift/SKILL.md)** | Apple Native Languages | [`check-swift.mjs`](./skills/swift/scripts/check-swift.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@swift -y` | Production Swift 6 engineering featuring compile-time data-race safety, actor state isolation, structured `TaskGrou... |
| 10 | **[`figma`](./skills/figma/SKILL.md)** | Design Systems & Accessible UI | [`check-figma.mjs`](./skills/figma/scripts/check-figma.mjs) | `npx -y skills add CommanderEnlarge/expo-flutter-mobile-skills@figma -y` | Production shadcn/ui design-system kit composing Radix UI accessibility primitives, typed `cva` variant matrices, c... |

## Workspace Diagnostics

Each skill includes a read-only Node.js ESM workspace inspector under `skills/<slug>/scripts/check-<slug>.mjs` supporting `--json`, `--strict`, `--schema`, and `--cwd <dir>`:

```bash
node skills/cursor/scripts/check-cursor.mjs --json
node skills/cursor/scripts/check-cursor.mjs --schema
```

## License

MIT License — see [LICENSE](./LICENSE) for details.
