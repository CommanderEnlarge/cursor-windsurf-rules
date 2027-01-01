# cursor-windsurf-rules — Workspace Agent Instructions

## Step 1 — Mandatory Workspace Baseline Check

Before generating, editing, or reviewing code in this workspace, run the bundled baseline verification script:

```console
node skills/cursor/scripts/check-cursor.mjs --json
```

If installed via `npx skills add CommanderEnlarge/cursor-windsurf-rules`, run:

```console
node .agents/skills/cursor/scripts/check-cursor.mjs --json
```
