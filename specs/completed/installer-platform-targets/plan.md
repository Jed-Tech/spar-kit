# Implementation Plan - installer-platform-targets

<!-- Plan/act use specs/active/<change-name>/plan.md. After Retain: specs/completed/<change-name>/plan.md. -->
<!-- This plan should align with installer-platform-targets_spec.md in the same folder. -->

## Summary

Add `--default` CLI flag support (mapped to `general` with deduplication for multi-target runs), switch `--gemini` to install a managed `GEMINI.md` alongside `.agents/skills/`, unify the managed SPAR instruction block across `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md`, update payload verification and tests, and align `README.md` and CLI help text with the updated platform support.

## Approach

1. **Payload & instruction files first:** Create `install-root/GEMINI.md` and update `install-root/CLAUDE.md` so both mirror `install-root/AGENTS.md`'s concise managed block (with `# Gemini instructions` and `# Claude instructions` headings). Update `install-root/targets/gemini.json` to write `GEMINI.md` instead of `AGENTS.md` while keeping `.agents/skills`.
2. **CLI & target resolution:** Add `["--default", "general"]` to `SUPPORTED_TARGET_FLAGS` in `lib/cli.mjs`, update `usage()` to document `--default` and multi-flag usage, and deduplicate resolved targets in `resolveInstallTargets()` (`lib/install-engine.mjs`) so repeated or equivalent flags apply cleanly in order.
3. **Pack verification & tests:** Add `install-root/GEMINI.md` and `install-root/targets/gemini.json` to `REQUIRED_INSTALL_PAYLOAD` in `lib/pack-prep.mjs`. Update `test/install-validation.test.mjs` (including the `lifecycleTargets` mapping for `gemini` -> `GEMINI.md` and the `CLAUDE.md` assertion) and add coverage for `--default`, `--gemini`, `--default --claude`, and `--default --gemini`.
4. **Repository documentation:** Update `README.md` to document `--default`, combining multiple flags, **Gemini / Antigravity** (`--gemini` installing `GEMINI.md`), **Devin / Windsurf** (`--windsurf`), and the expanded list of Default-compatible agents (Codex, Copilot, Cursor, OpenCode, Devin / Windsurf, Antigravity, JetBrains Junie, Warp, Cline, Zed).

## Execution Constraints

- Do not touch `docs/` (website changes belong to `website-platform-selector`).
- Do not rename `install-root/targets/default.json` or alter its role as the shared base manifest.
- Keep `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md` managed blocks byte-identical between `<!-- spar-kit:start -->` and `<!-- spar-kit:end -->`.
- Do not edit `.agents/skills/` or `install-root/skills/` in this change.

## Tasks
<!-- Ordered, concrete, checkable steps. -->
- [x] Create `install-root/GEMINI.md` and update `install-root/CLAUDE.md` so `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md` all mirror the exact same concise managed SPAR block.
- [x] Update `install-root/targets/gemini.json` to install `GEMINI.md` (with `managed_block` policy) alongside `.agents/skills`.
- [x] Update `lib/cli.mjs` to accept `--default` (mapping to `general`) and update `usage()` text to document `--default` and combining multiple flags.
- [x] Update `resolveInstallTargets` in `lib/install-engine.mjs` to deduplicate targets while preserving order (and defaulting to `["general"]` when empty).
- [x] Update `REQUIRED_INSTALL_PAYLOAD` in `lib/pack-prep.mjs` to include `install-root/GEMINI.md` and `install-root/targets/gemini.json`.
- [x] Update `test/install-validation.test.mjs` for the new `GEMINI.md` target surface and aligned `CLAUDE.md` content, and add tests covering `--default`, `--gemini`, `--default --claude`, and `--default --gemini` (via both `runInstall` and CLI invocation).
- [x] Update `README.md` to document `--default`, multi-target installs, Gemini / Antigravity (`--gemini` -> `GEMINI.md`), Devin / Windsurf (`--windsurf`), and Default-compatible platforms (including JetBrains Junie, Warp, Cline, Zed, and Antigravity).
- [x] Run `npm test` and `node lib/pack-prep.mjs` (or `just pack-prep`) to verify all tests and payload checks pass.

## Validation Strategy
<!-- List the checks, tests, or observations that will confirm success. -->
- Ran `just pack-prep` after bumping `VERSION` to `0.4.0`: synced `0.4.0` to `install-root/.spar-kit/VERSION` and `package.json`, verified required install payload paths (including `GEMINI.md` and `targets/gemini.json`), and passed all 39/39 tests in `test/install-validation.test.mjs` and `test/pack-prep.test.mjs`.
- Ran `node bin/spar-kit.mjs --help` and confirmed `--default` and multi-flag usage text appear as expected.
- Verified via automated test that `install-root/AGENTS.md`, `install-root/CLAUDE.md`, and `install-root/GEMINI.md` share identical managed SPAR blocks (CRLF-normalized).

## Risks / Follow-ups
<!-- Capture notable risks, deferred work, or decisions that may need follow-up. -->
- **Existing `CLAUDE.md` test assertion:** `test/install-validation.test.mjs` currently checks `assert.match(claude, /spar-specify/)`; updating `CLAUDE.md` to match `AGENTS.md` will require updating that assertion to compare against the `CLAUDE.md` payload (covered in the test task).
- **Existing Gemini reinstalls:** Users who previously ran `--gemini` have `AGENTS.md` in their repo; running the updated `--gemini` will add `GEMINI.md` without deleting their existing `AGENTS.md`, which is safe and non-destructive.
- **Website follow-up:** Updating `docs/` to expose `--default`, multi-select, Devin / Windsurf, Gemini / Antigravity, and the Default-compatible platforms list is tracked in `specs/active/website-platform-selector/`.
