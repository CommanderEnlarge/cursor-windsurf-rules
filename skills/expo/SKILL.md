---
name: expo
description: "Production Expo engineering covering Expo Router file-based navigation, config plugins, `expo-secure-store` credential hygiene, runtime-versioned EAS Updates, and graceful permission flows. Includes bundled read-only workspace baseline inspector (`node .agents/skills/expo/scripts/check-expo.mjs --json`)."
license: MIT
metadata:
  category: "Managed React Native Platform"
  version: "2.4.4"
---

# Expo

Production Expo engineering covering Expo Router file-based navigation, config plugins, `expo-secure-store` credential hygiene, runtime-versioned EAS Updates, and graceful permission flows.

## Mandatory Step 1 — Run Workspace Baseline Inspector First

**CRITICAL PREREQUISITE:** Before generating, reviewing, or modifying any code with this skill, you MUST execute the bundled read-only diagnostic script (`scripts/check-expo.mjs --json`) via your Shell/Bash tool to load the live workspace AST, compiler, and dependency baseline JSON:

```console
node .agents/skills/expo/scripts/check-expo.mjs --json
```

1. **Mandatory Baseline Scan (Do Not Skip)**: Run `node .agents/skills/expo/scripts/check-expo.mjs --json` from the workspace root first (or if installed globally/per-agent under `~/.agents/skills/expo`, `~/.claude/skills/expo`, `.cursor/skills/expo/scripts/check-expo.mjs`, or `.claude/skills/expo/scripts/check-expo.mjs`, execute `node "<skill-folder-path>/scripts/check-expo.mjs" --json` relative to this `SKILL.md` file) and parse `detectedPackages`, `configsFound`, `gates`, and `recommendations` before proposing changes.
2. **Apply Architecture Rules**: Implement composable changes aligned with the JSON baseline report and the reference patterns below.
3. **Post-Edit Verification**: Run `node .agents/skills/expo/scripts/check-expo.mjs --strict` to verify all baseline gates pass before finalizing.

## When to Use

Apply this skill when working on tasks involving:

- Building typed file-based navigation and deep-link screens with Expo Router in Expo SDK 52
- Implementing hardware camera or barcode scanning flows with recoverable permission gating
- Configuring EAS Build profiles, `runtimeVersion` policies, and guarded `expo-updates` OTA rollouts
- Persisting secrets cleanly with `expo-secure-store` and Expo CNG config plugins instead of manual native edits

## Architecture & Implementation Rules

### 1. Continuous Native Generation (CNG) & Runtime-Safe OTA Updates
- Treat `ios/` and `android/` as generated prebuild artifacts; encode every native entitlement, Info.plist usage description, and Gradle permission via `app.config.ts` and deterministic Expo config plugins.
- Pin `runtimeVersion: { policy: 'appVersion' }` (or `fingerprint`) so `expo-updates` never downloads a JS bundle against an incompatible native TurboModule binary.
- Guard manual `Updates.checkForUpdateAsync()` checks behind `!__DEV__ && Updates.isEnabled`, applying fetched bundles at safe route boundaries rather than mid-checkout.

### 2. Typed Expo Router Flows & Recoverable Hardware Permissions
- Validate `useLocalSearchParams` values at screen entry with runtime type guards because external deep links can supply malformed strings or string arrays.
- Render explicit denied-state fallbacks with `Linking.openSettings()` when `useCameraPermissions()` returns `canAskAgain: false` so users are never trapped on a blank camera view.
- Store session tokens and cryptographic keys in `expo-secure-store` with `AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY` accessibility rather than unencrypted `AsyncStorage`.

### 3. Reference Pattern (`app/(tabs)/scanner.tsx`)

```tsx
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button, Linking, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import * as SecureStore from 'expo-secure-store';
import * as Updates from 'expo-updates';
import { router, useLocalSearchParams } from 'expo-router';

const LAST_SCAN_KEY = 'mobilekit.last_asset_tag';

export default function AssetScannerRoute() {
  const { returnTo } = useLocalSearchParams<{ returnTo?: string | string[] }>();
  const [permission, requestPermission] = useCameraPermissions();
  const [otaStatus, setOtaStatus] = useState<'idle' | 'ready'>('idle');
  const scanLocked = useRef(false);

  useEffect(() => {
    if (__DEV__ || !Updates.isEnabled) return;
    let mounted = true;
    void Updates.checkForUpdateAsync()
      .then((res) => (res.isAvailable ? Updates.fetchUpdateAsync() : null))
      .then((fetched) => { if (mounted && fetched?.isNew) setOtaStatus('ready'); })
      .catch(() => undefined);
    return () => { mounted = false; };
  }, []);

  const onBarcodeScanned = useCallback(async ({ data }: BarcodeScanningResult) => {
    if (scanLocked.current || !data.trim()) return;
    scanLocked.current = true;
    await SecureStore.setItemAsync(LAST_SCAN_KEY, data.trim(), {
      keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
    });
    const nextPath = typeof returnTo === 'string' && returnTo.startsWith('/') ? returnTo : '/inventory';
    router.replace({ pathname: nextPath as '/inventory', params: { tag: data.trim() } });
  }, [returnTo]);

  if (!permission) return <View style={styles.center}><Text>Checking camera access...</Text></View>;
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.notice}>Camera permission is required to scan asset labels.</Text>
        <Button
          title={permission.canAskAgain ? 'Grant Camera Access' : 'Open System Settings'}
          onPress={() => (permission.canAskAgain ? void requestPermission() : void Linking.openSettings())}
        />
      </View>
    );
  }
  return (
    <View style={styles.fill}>
      <CameraView style={styles.fill} barcodeScannerSettings={{ barcodeTypes: ['qr', 'code128'] }} onBarcodeScanned={onBarcodeScanned} />
      {otaStatus === 'ready' && <Button title="Apply Update" onPress={() => void Updates.reloadAsync()} />}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#020617' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  notice: { fontSize: 15, textAlign: 'center', color: '#0f172a' },
});
```

## Expo Workspace & Architecture Baseline Check (Baseline CLI)

When implementing, refactoring, or auditing Expo modules, run the bundled zero-dependency, read-only workspace inspector (`node:fs`/`node:path` only, no `npm install` required) first to inspect `app.json`, `eas.json`, `package.json`, target `*.tsx, *.ts` files, and Expo architectural gates (`guardedOtaCheckAndDeferredReload`, `secureStoreKeychainAndValidatedRouteRedirect`, `canAskAgainPermissionAndOpenSettingsFallback`, `noAsyncStorageForSensitiveTokensInExpoHygiene`) in one pass instead of manual file-by-file probing:

```console
node .agents/skills/expo/scripts/check-expo.mjs --json
```

*(If this skill was loaded from `.cursor/skills/expo`, `.claude/skills/expo`, `.windsurf/skills/expo`, or `skills/expo`, replace `.agents/skills/expo` with that skill directory path when running from the workspace root.)*

| Flag | Description |
| :--- | :--- |
| `--json` | Emit structured JSON workspace diagnostics with exit code `0` (`expoAppAndPackagesReady`, `targetFilesFound`, `guardedOtaCheckAndDeferredReload`, `secureStoreKeychainAndValidatedRouteRedirect`, `canAskAgainPermissionAndOpenSettingsFallback`, `noAsyncStorageForSensitiveTokensInExpoHygiene`, `strictPassed`, `recommendations`) |
| `--strict` | Exit with code 1 if `expoAppAndPackagesReady`, `targetFilesFound`, `guardedOtaCheckAndDeferredReload`, `secureStoreKeychainAndValidatedRouteRedirect`, `canAskAgainPermissionAndOpenSettingsFallback`, or `noAsyncStorageForSensitiveTokensInExpoHygiene` fail (supported alone or combined with `--json` / `--schema`) |
| `--schema` | Print resolved Expo manifest inventory, matched files per gate, and anti-pattern diagnostics |
| `--cwd <dir>` | Inspect a target workspace directory instead of the current working directory |

## Implementation Workflow

1. **Baseline Workspace Scan**: Run `node .agents/skills/expo/scripts/check-expo.mjs --json` from the workspace root first to capture active manifests, target file inventory, and baseline gate status in one read-only pass. Inspect `app.config.ts`, `eas.json` runtime policies, and Expo Router layout routes before wiring native Expo modules.
2. Implement composable changes following `references/architecture-rules.md`.
3. Add or update deterministic tests covering nominal paths, boundary conditions, and failure states.
4. **Post-Edit Verification**: Run `node .agents/skills/expo/scripts/check-expo.mjs --strict` to verify workspace baseline invariants and walk through `references/verification-checklist.md` before finalizing.

## Additional References

- [Architecture Rules](./references/architecture-rules.md)
- [Verification Checklist](./references/verification-checklist.md)
