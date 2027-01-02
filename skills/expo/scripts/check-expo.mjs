#!/usr/bin/env node
// check-expo.mjs — Bespoke workspace & architecture diagnostic inspector for `expo` (Expo)
// Stack: TypeScript / Expo SDK 52, Expo Router Typed Routes, SecureStore & EAS Updates
// Repository Baseline Suite: CommanderEnlarge/expo-flutter-mobile-skills (edition e0a37c9dd51f)
import fs from 'node:fs';
import path from 'node:path';

const SKILL_SLUG = "expo";
const SKILL_TITLE = "Expo";
const STACK_LABEL = "TypeScript / Expo SDK 52, Expo Router Typed Routes, SecureStore & EAS Updates";
const SCRIPT_NAME = "check-expo.mjs";
const REPO_BASELINE_SUITE = "CommanderEnlarge/expo-flutter-mobile-skills#expo@e0a37c9dd51f";
const REFERENCE_TARGET_FILE = "app/(tabs)/scanner.tsx";
const MAX_READ_BYTES = 256 * 1024;
const SKIP_DIRS = new Set(['node_modules', '.git', 'target', '.venv', 'venv', 'dist', 'build', '.next']);

const CONFIG_CANDIDATES = ["app.json", "eas.json", "package.json", "tsconfig.json"];
const EXPECTED_PACKAGES = ["expo", "expo-camera", "expo-secure-store", "expo-updates", "expo-router"];
const SEARCH_DIRS = ["app/(tabs)", "app", "src"];
const TARGET_EXTENSIONS = [".tsx", ".ts"];

const CONFIG_MARKER_RE = /"expo"\s*:|"expo-router"\s*:|"expo-secure-store"\s*:/m;
const GUARDED_OTA_CHECK_AND_DEFERRED_RELOAD_RE = /\bif\s*\(\s*__DEV__\s*\|\|\s*!Updates\.isEnabled\s*\)\s*return\s*;[\s\S]*?\bUpdates\.checkForUpdateAsync\s*\(\s*\)[\s\S]*?\bUpdates\.reloadAsync\s*\(\s*\)/;
const SECURE_STORE_KEYCHAIN_AND_VALIDATED_ROUTE_REDIRECT_RE = /\bSecureStore\.setItemAsync\b[\s\S]*?\bAFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY\b[\s\S]*?\breturnTo\.startsWith\s*\(\s*'\/'\s*\)[\s\S]*?\brouter\.replace\b/;
const CAN_ASK_AGAIN_PERMISSION_AND_OPEN_SETTINGS_FALLBACK_RE = /\buseCameraPermissions\s*\(\s*\)[\s\S]*?\bpermission\.canAskAgain\s*\?\s*void\s+requestPermission\s*\(\s*\)\s*:\s*void\s+Linking\.openSettings\s*\(\s*\)/;
const NO_ASYNC_STORAGE_FOR_SENSITIVE_TOKENS_IN_EXPO_HYGIENE_ANTI_RE = /\bAsyncStorage\.setItem\s*\(/;

function parseArgs(argv) {
  let json = false;
  let strict = false;
  let schema = false;
  let cwd = process.cwd();
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--json') {
      json = true;
    } else if (arg === '--strict') {
      strict = true;
    } else if (arg === '--schema') {
      schema = true;
    } else if (arg === '--cwd' && i + 1 < argv.length) {
      cwd = path.resolve(argv[i + 1]);
      i += 1;
    } else if (arg.startsWith('--cwd=')) {
      cwd = path.resolve(arg.slice('--cwd='.length));
    } else if (!arg.startsWith('-')) {
      cwd = path.resolve(arg);
    }
  }
  return { json, strict, schema, cwd };
}

function resolveWorkspaceRoot(inputDir) {
  const realCwd = fs.realpathSync(inputDir);
  if (!fs.statSync(realCwd).isDirectory()) {
    throw new Error(`Workspace path is not a directory: ${inputDir}`);
  }
  return realCwd;
}

function resolveSafePath(realCwd, candidatePath) {
  try {
    const realTarget = fs.realpathSync(candidatePath);
    const rel = path.relative(realCwd, realTarget);
    if (rel === '..' || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) {
      return null;
    }
    return realTarget;
  } catch {
    return null;
  }
}

function statFileSafe(realCwd, relPath) {
  const realTarget = resolveSafePath(realCwd, path.join(realCwd, relPath));
  if (!realTarget) return null;
  try {
    const stat = fs.statSync(realTarget);
    return stat.isFile() ? stat : null;
  } catch {
    return null;
  }
}

function hasNonEmptyFile(realCwd, relPath) {
  const stat = statFileSafe(realCwd, relPath);
  return stat !== null && stat.size > 0;
}

function hasDirSafe(realCwd, relPath) {
  const realTarget = resolveSafePath(realCwd, path.join(realCwd, relPath));
  if (!realTarget) return false;
  try {
    return fs.statSync(realTarget).isDirectory();
  } catch {
    return false;
  }
}

function readFileBounded(realCwd, targetPath) {
  const realTarget = resolveSafePath(realCwd, targetPath);
  if (!realTarget) {
    return { exists: false, text: '', truncated: false, error: null };
  }
  let fd = null;
  try {
    fd = fs.openSync(realTarget, 'r');
    const stat = fs.fstatSync(fd);
    if (!stat.isFile()) {
      return { exists: false, text: '', truncated: false, error: null };
    }
    const bytesToRead = Math.min(stat.size, MAX_READ_BYTES);
    const buffer = Buffer.alloc(bytesToRead);
    let offset = 0;
    while (offset < bytesToRead) {
      const n = fs.readSync(fd, buffer, offset, bytesToRead - offset, offset);
      if (n <= 0) break;
      offset += n;
    }
    return {
      exists: true,
      text: buffer.subarray(0, offset).toString('utf-8').replace(/^\uFEFF/, ''),
      truncated: stat.size > MAX_READ_BYTES,
      error: null,
    };
  } catch (err) {
    return {
      exists: true,
      text: '',
      truncated: false,
      error: err instanceof Error ? err.message : String(err),
    };
  } finally {
    if (fd !== null) {
      try {
        fs.closeSync(fd);
      } catch {
        // ignore close errors
      }
    }
  }
}

function readRelText(realCwd, relPath) {
  return readFileBounded(realCwd, path.join(realCwd, relPath));
}

function collectFilesBounded(realCwd, startRelDir, matcher, maxDepth = 4, maxFiles = 200) {
  const results = [];
  const startReal = resolveSafePath(realCwd, path.join(realCwd, startRelDir));
  if (!startReal) return results;
  const visitedDirs = new Set();

  function walk(dirReal, depth) {
    if (depth > maxDepth || results.length >= maxFiles || visitedDirs.has(dirReal)) return;
    visitedDirs.add(dirReal);
    let entries;
    try {
      entries = fs.readdirSync(dirReal, { withFileTypes: true });
    } catch {
      return;
    }
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (results.length >= maxFiles) break;
      const full = path.join(dirReal, entry.name);
      if (entry.isDirectory()) {
        if (SKIP_DIRS.has(entry.name)) continue;
        const nextReal = resolveSafePath(realCwd, full);
        if (nextReal) walk(nextReal, depth + 1);
      } else if (entry.isFile() || entry.isSymbolicLink()) {
        const fileReal = resolveSafePath(realCwd, full);
        if (!fileReal) continue;
        try {
          if (!fs.statSync(fileReal).isFile()) continue;
        } catch {
          continue;
        }
        const rel = path.relative(realCwd, fileReal).split(path.sep).join('/');
        if (matcher(rel, entry.name)) {
          results.push({ rel, full: fileReal });
        }
      }
    }
  }

  walk(startReal, 0);
  return results;
}

function emitHuman(summaryLine, recommendations) {
  process.stdout.write(`${summaryLine}\n`);
  for (const rec of recommendations) {
    process.stdout.write(`  - ${rec}\n`);
  }
}

function stripJsonComments(raw) {
  let noComments = '';
  let inString = false;
  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw[i];
    const next = raw[i + 1];
    if (inString) {
      noComments += ch;
      if (ch === '\\' && i + 1 < raw.length) {
        noComments += raw[i + 1];
        i += 1;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
      noComments += ch;
      continue;
    }
    if (ch === '/' && next === '/') {
      while (i < raw.length && raw[i] !== '\n') i += 1;
      noComments += '\n';
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < raw.length && !(raw[i] === '*' && raw[i + 1] === '/')) i += 1;
      i += 1;
      noComments += ' ';
      continue;
    }
    noComments += ch;
  }

  let out = '';
  inString = false;
  for (let i = 0; i < noComments.length; i += 1) {
    const ch = noComments[i];
    if (inString) {
      out += ch;
      if (ch === '\\' && i + 1 < noComments.length) {
        out += noComments[i + 1];
        i += 1;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
      continue;
    }
    if (ch === ',') {
      let j = i + 1;
      while (j < noComments.length && /\s/.test(noComments[j])) j += 1;
      if (noComments[j] === '}' || noComments[j] === ']') {
        continue;
      }
    }
    out += ch;
  }
  return out;
}

function readJsoncSafe(realCwd, relPath) {
  const res = readRelText(realCwd, relPath);
  if (!res.exists || res.error) {
    return { exists: res.exists, data: null, error: res.error };
  }
  try {
    return { exists: true, data: JSON.parse(stripJsonComments(res.text)), error: null };
  } catch (err) {
    return { exists: true, data: null, error: err instanceof Error ? err.message : String(err) };
  }
}

function runCheck() {
  const opts = parseArgs(process.argv.slice(2));
  const realCwd = resolveWorkspaceRoot(opts.cwd);

  const configsFound = CONFIG_CANDIDATES.filter((rel) => hasNonEmptyFile(realCwd, rel));
  const combinedConfigText = configsFound.map((rel) => readRelText(realCwd, rel).text).join('\n');
  const detectedPackages = {};
  for (const rel of configsFound) {
    if (!rel.endsWith('.json') && !rel.endsWith('.jsonc')) continue;
    const parsed = readJsoncSafe(realCwd, rel);
    if (parsed.exists && !parsed.error && parsed.data && typeof parsed.data === 'object') {
      const deps = {
        ...(parsed.data.dependencies || {}),
        ...(parsed.data.devDependencies || {}),
        ...(parsed.data.peerDependencies || {}),
      };
      for (const pkgName of EXPECTED_PACKAGES) {
        if (typeof deps[pkgName] === 'string') {
          detectedPackages[pkgName] = deps[pkgName];
        }
      }
    }
  }
  const expoAppAndPackagesReady =
    configsFound.length > 0 &&
    (Object.keys(detectedPackages).length > 0 || CONFIG_MARKER_RE.test(combinedConfigText));

  const searchDirsFound = SEARCH_DIRS.filter((dir) => hasDirSafe(realCwd, dir));
  const targetFilesMap = new Map();

  if (hasNonEmptyFile(realCwd, REFERENCE_TARGET_FILE)) {
    const refReal = resolveSafePath(realCwd, path.join(realCwd, REFERENCE_TARGET_FILE));
    if (refReal) {
      targetFilesMap.set(REFERENCE_TARGET_FILE, refReal);
    }
  }

  for (const dir of searchDirsFound) {
    const found = collectFilesBounded(
      realCwd,
      dir,
      (_rel, name) => {
        const lower = name.toLowerCase();
        return TARGET_EXTENSIONS.some((ext) => lower.endsWith(ext));
      },
      4,
      200,
    );
    for (const item of found) {
      targetFilesMap.set(item.rel, item.full);
    }
  }

  const targetFiles = Array.from(targetFilesMap.entries()).map(([rel, full]) => ({ rel, full }));
  const targetFilesFound = targetFiles.length > 0;

  const guardedOtaCheckAndDeferredReloadFiles = [];
  const secureStoreKeychainAndValidatedRouteRedirectFiles = [];
  const canAskAgainPermissionAndOpenSettingsFallbackFiles = [];
  const antiPatternViolations = [];

  for (const file of targetFiles) {
    const res = readFileBounded(realCwd, file.full);
    if (!res.exists || res.error) continue;
    if (GUARDED_OTA_CHECK_AND_DEFERRED_RELOAD_RE.test(res.text)) {
      guardedOtaCheckAndDeferredReloadFiles.push(file.rel);
    }
    if (SECURE_STORE_KEYCHAIN_AND_VALIDATED_ROUTE_REDIRECT_RE.test(res.text)) {
      secureStoreKeychainAndValidatedRouteRedirectFiles.push(file.rel);
    }
    if (CAN_ASK_AGAIN_PERMISSION_AND_OPEN_SETTINGS_FALLBACK_RE.test(res.text)) {
      canAskAgainPermissionAndOpenSettingsFallbackFiles.push(file.rel);
    }
    if (NO_ASYNC_STORAGE_FOR_SENSITIVE_TOKENS_IN_EXPO_HYGIENE_ANTI_RE.test(res.text)) {
      antiPatternViolations.push(file.rel);
    }
  }

  const guardedOtaCheckAndDeferredReload = guardedOtaCheckAndDeferredReloadFiles.length > 0;
  const secureStoreKeychainAndValidatedRouteRedirect = secureStoreKeychainAndValidatedRouteRedirectFiles.length > 0;
  const canAskAgainPermissionAndOpenSettingsFallback = canAskAgainPermissionAndOpenSettingsFallbackFiles.length > 0;
  const noAsyncStorageForSensitiveTokensInExpoHygiene = antiPatternViolations.length === 0;

  const recommendations = [];
  if (!expoAppAndPackagesReady) {
    recommendations.push("Declare expo, expo-camera, expo-secure-store, expo-updates, and expo-router in package.json (plus app.json).");
  }
  if (!targetFilesFound) {
    recommendations.push("Add Expo implementation files (*.tsx, *.ts) under app/(tabs)/, app/, src/ (e.g. app/(tabs)/scanner.tsx).");
  } else {
    if (!guardedOtaCheckAndDeferredReload) {
      recommendations.push("Updates.checkForUpdateAsync() runs only when !__DEV__ && Updates.isEnabled and never forces mid-flow reloads.");
    }
    if (!secureStoreKeychainAndValidatedRouteRedirect) {
      recommendations.push("Hardware permission screens branch explicitly on permission.canAskAgain with a fallback to Linking.openSettings().");
    }
    if (!canAskAgainPermissionAndOpenSettingsFallback) {
      recommendations.push("Sensitive client tokens persist via expo-secure-store and external route params validate leading / path boundaries.");
    }
  }
  if (!noAsyncStorageForSensitiveTokensInExpoHygiene) {
    recommendations.push(`${"Store sensitive tokens in expo-secure-store with explicit keychainAccessible attributes rather than AsyncStorage."} (violations in: ${antiPatternViolations.join(', ')})`);
  }

  const strictFail =
    !expoAppAndPackagesReady ||
    !targetFilesFound ||
    !guardedOtaCheckAndDeferredReload ||
    !secureStoreKeychainAndValidatedRouteRedirect ||
    !canAskAgainPermissionAndOpenSettingsFallback ||
    !noAsyncStorageForSensitiveTokensInExpoHygiene;
  const strictPassed = !strictFail;

  if (opts.strict && strictFail) {
    process.exitCode = 1;
  }

  if (opts.schema) {
    const schemaReport = {
      skill: SKILL_SLUG,
      title: SKILL_TITLE,
      stack: STACK_LABEL,
      script: SCRIPT_NAME,
      baselineSuite: REPO_BASELINE_SUITE,
      referenceTargetFile: REFERENCE_TARGET_FILE,
      configsFound,
      detectedPackages,
      searchDirsFound,
      targetFileCount: targetFiles.length,
      sampleTargetFiles: targetFiles.slice(0, 20).map((f) => f.rel),
      gates: {
        expoAppAndPackagesReady,
        targetFilesFound,
        guardedOtaCheckAndDeferredReload,
        secureStoreKeychainAndValidatedRouteRedirect,
        canAskAgainPermissionAndOpenSettingsFallback,
        noAsyncStorageForSensitiveTokensInExpoHygiene,
        strictPassed,
      },
      invariantRules: [
        { gate: "guardedOtaCheckAndDeferredReload", label: "OTA update check guarded by if (__DEV__ || !Updates.isEnabled) return and explicit user-triggered Updates.reloadAsync()", matchedFiles: guardedOtaCheckAndDeferredReloadFiles },
        { gate: "secureStoreKeychainAndValidatedRouteRedirect", label: "SecureStore.setItemAsync with AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY and leading '/' returnTo path validation before router.replace", matchedFiles: secureStoreKeychainAndValidatedRouteRedirectFiles },
        { gate: "canAskAgainPermissionAndOpenSettingsFallback", label: "useCameraPermissions() branching on permission.canAskAgain with Linking.openSettings() fallback", matchedFiles: canAskAgainPermissionAndOpenSettingsFallbackFiles },
      ],
      antiPatternGuard: {
        gate: "noAsyncStorageForSensitiveTokensInExpoHygiene",
        label: "No unencrypted AsyncStorage.setItem for sensitive auth or scanner tokens in Expo apps",
        violations: antiPatternViolations,
      },
      recommendations,
    };
    process.stdout.write(`${JSON.stringify(schemaReport, null, 2)}\n`);
    return;
  }

  const report = {
    skill: SKILL_SLUG,
    expoAppAndPackagesReady,
    targetFilesFound,
    guardedOtaCheckAndDeferredReload,
    secureStoreKeychainAndValidatedRouteRedirect,
    canAskAgainPermissionAndOpenSettingsFallback,
    noAsyncStorageForSensitiveTokensInExpoHygiene,
    strictPassed,
    configsFound,
    targetFileCount: targetFiles.length,
    recommendations,
  };

  if (opts.json) {
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  } else {
    emitHuman(
      `[${SKILL_SLUG}] expoAppAndPackagesReady=${expoAppAndPackagesReady} targetFilesFound=${targetFilesFound} guardedOtaCheckAndDeferredReload=${guardedOtaCheckAndDeferredReload} secureStoreKeychainAndValidatedRouteRedirect=${secureStoreKeychainAndValidatedRouteRedirect} canAskAgainPermissionAndOpenSettingsFallback=${canAskAgainPermissionAndOpenSettingsFallback} noAsyncStorageForSensitiveTokensInExpoHygiene=${noAsyncStorageForSensitiveTokensInExpoHygiene} strictPassed=${strictPassed}`,
      recommendations,
    );
  }
}

try {
  runCheck();
} catch (err) {
  const message = err instanceof Error ? err.message : String(err);
  process.stderr.write(`${SCRIPT_NAME} error: ${message}\n`);
  process.exitCode = 1;
}
