# Shared technical foundations

Phase 1 consolidation (2026-12-03). The staff and participant shells previously contained five byte-identical scripts and duplicated module filenames. This change extracts the common implementation without changing event or permission rules.

## Shared runtime

Both entry shells load the same synchronous, cache-versioned m/shell.*.js in the document head, after their existing styles and SDK imports. It retains the original order: Beijing-time day modes, shared language state, Simplified-to-Hong-Kong Traditional conversion, DOM conversion, participant consent. Original script bodies are unchanged. The two shells still own their separate UI, authentication, participant lifecycle and navigation. The existing m/rt.*.js for modules remains unchanged.

## Shared manifest

Both entry shells load m/routes.*.js at the former inline DL_SPLIT declaration. The script's data-shell attribute determines relative base and subset. Staff retains all 18 baseline module entries; participant retains the same six entries as before. This is a routing inventory, not an authorization mechanism. For an app update, change its filename in this single manifest, change the manifest version filename, and update both entry script references in the same commit. Preserve existing module files as needed for already-open/cached entry pages. Do not remove public redirects.

## Verification

```sh
node --test tests/foundations.test.cjs
```

No package installation required. Tests cover shared script syntax and placement, manifest evaluation and file existence, shell subsets, and physical node links. Static extraction validation during preparation confirmed five identical bodies and exact round-trip restoration of both original shell files. Browser and live event checks are still required before merging/deploying: staff sign-in and role access, participant consent, locale switching including Hong Kong Traditional Chinese, day modes, deep links, cache behavior, phone and projected screen, and Sandbox isolation.

## Next phases

Consolidate public backend configuration only after comparing client options, auth storage, standalone/embedded fallback and every active module. Consolidate design tokens only after checking per-activity overrides and projected readability. Keep state machines and scoring independent; do not combine staff and participant authorization. Add full browser regression coverage with isolated fixtures. No database or Cloudflare changes in this phase.
