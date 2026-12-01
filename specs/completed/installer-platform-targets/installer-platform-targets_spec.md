# installer-platform-targets - Intent and Specifications

<!-- Copy this template to specs/active/<change-name>/<change-name>_spec.md (name matches the folder). After Retain: specs/completed/<change-name>/<change-name>_spec.md. -->

## Summary

Update SPAR-kit's installer CLI, install payload, tests, and repository documentation so that:
- `--default` is supported as an explicit CLI flag (while no-flag installs continue to default to the general layout) and combines cleanly with other target flags.
- `--gemini` installs a managed `GEMINI.md` alongside `.agents/skills/` to properly support Gemini CLI and Antigravity.
- All three root instruction files (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) share the same concise managed SPAR block.
- `--windsurf` remains supported for Devin / Windsurf.
- Repository documentation accurately reflects the updated targets, flags, and multi-target behavior.

## Problem

1. **Missing `--default` flag for multi-target installs:** The CLI already accepts multiple target flags, but passing any flag replaces the default general layout (`AGENTS.md` + `.agents/skills/`). Users who want both the default layout and a platform-specific layout (such as `--default --claude` or `--default --gemini`) have no way to request both in one command.
2. **Gemini CLI instruction gap:** `--gemini` currently installs `AGENTS.md` + `.agents/skills/`, but Gemini CLI reads `GEMINI.md` by default rather than `AGENTS.md`. Without a managed `GEMINI.md`, SPAR's root instructions do not load automatically in Gemini CLI.
3. **Instruction drift and outdated platform docs:** `CLAUDE.md` still carries older, longer guidance (including a stale `justfile` reference) compared to `AGENTS.md`, Windsurf has rebranded to Devin Desktop, Antigravity supports both `AGENTS.md` and `GEMINI.md`, and repo documentation needs to stay aligned with the supported targets and flags.

## Scope

- Add `--default` as a supported CLI flag that maps to the `general` target (`AGENTS.md` + `.agents/skills/`), while preserving no-flag `npx @spar-kit/install` behavior as defaulting to `general`.
- Ensure multi-target installs work cleanly when combining `--default` with other target flags (for example, `--default --claude`, `--default --gemini`, `--default --cursor`) and deduplicate targets safely in order.
- Add `install-root/GEMINI.md` and update `install-root/targets/gemini.json` so `--gemini` installs a managed `GEMINI.md` alongside `.agents/skills/` (supporting both Gemini CLI and Antigravity).
- Align `install-root/AGENTS.md`, `install-root/CLAUDE.md`, and `install-root/GEMINI.md` so all three mirror the same concise managed SPAR block (differing only in their top-level heading).
- Keep `--windsurf` as a supported CLI flag for Devin / Windsurf.
- Update `lib/pack-prep.mjs`, `test/install-validation.test.mjs`, and `test/pack-prep.test.mjs` to validate `GEMINI.md`, `--default`, and multi-target combinations.
- Update repository documentation (`README.md` and CLI usage/help output in `lib/cli.mjs`) to reflect `--default`, multi-target installs, Gemini / Antigravity (`GEMINI.md`), Devin / Windsurf (`--windsurf`), and Default-compatible platforms (including JetBrains Junie, Warp, Cline, Zed, and Antigravity).

## Out of Scope

- GitHub Pages website UI and copy changes under `docs/` (tracked separately in `website-platform-selector`).
- Adding separate CLI aliases such as `--devin` or `--antigravity`.
- Removing or breaking existing CLI flags (`--windsurf`, `--codex`, `--copilot`, `--opencode`).
- Adding new separate platform flags for agents already covered by the Default layout (such as JetBrains Junie, Warp, Cline, or Zed).

## Constraints

- No-flag `npx @spar-kit/install` must continue to install the `general` layout (`AGENTS.md` + `.agents/skills/`), with no breaking changes to existing flags or managed-block preservation behavior.
- Existing consumer instruction files (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) must preserve user content outside `<!-- spar-kit:start -->` / `<!-- spar-kit:end -->` markers and remain idempotent across reinstalls.
- Internal target config `install-root/targets/default.json` remains the shared base manifest (`.spar-kit/VERSION` and `specs/`); `--default` must map to `general` rather than colliding with `default.json`.
- `just pack-prep` and `npm test` must pass cleanly.

## Success Criteria

- Running `npx @spar-kit/install` (no flags) and `npx @spar-kit/install --default` both install `AGENTS.md` + `.agents/skills/` and report `Installed targets: general`.
- Running `npx @spar-kit/install --default --claude` materializes both `AGENTS.md` + `.agents/skills/` and `CLAUDE.md` + `.claude/skills/`, and reports `Installed targets: general, claude`.
- Running `npx @spar-kit/install --default --gemini` materializes `AGENTS.md`, `GEMINI.md`, and `.agents/skills/` cleanly with no warnings or duplicate managed blocks.
- Running `npx @spar-kit/install --gemini` installs `GEMINI.md` (with the managed SPAR block) + `.agents/skills/`, and does not create `AGENTS.md` or `CLAUDE.md`.
- `install-root/AGENTS.md`, `install-root/CLAUDE.md`, and `install-root/GEMINI.md` contain the exact same managed SPAR block content between `<!-- spar-kit:start -->` and `<!-- spar-kit:end -->`.
- `verifyInstallPayload` in `lib/pack-prep.mjs` verifies `install-root/GEMINI.md` and `install-root/targets/gemini.json` alongside existing required payload paths.
- `README.md` and CLI `--help` accurately document `--default`, multi-target combinations, Gemini / Antigravity (`--gemini` -> `GEMINI.md`), Devin / Windsurf (`--windsurf`), and Default-compatible platforms.
- All tests in `npm test` pass, including new tests for `--default`, `--gemini` (`GEMINI.md`), and multi-target combinations.

## Decisions
<!-- Record important product and technical choices that implementation should treat as fixed. -->

- **Mirrored managed instruction block:** `install-root/AGENTS.md`, `install-root/CLAUDE.md`, and `install-root/GEMINI.md` will all use the exact same concise managed SPAR block (matching current `install-root/AGENTS.md`), differing only in their top-level Markdown heading (`# Agent instructions`, `# Claude instructions`, `# Gemini instructions`).
- **CLI flag set:** Add `--default` and keep the existing flag names (`--claude`, `--cursor`, `--gemini`, `--windsurf`, `--codex`, `--copilot`, `--opencode`) without adding separate `--devin` or `--antigravity` aliases.
- **`--default` internal mapping:** Map `--default` to the existing `general` target internally so install reports stay consistent with no-flag installs (`Installed targets: general`, or `general, claude` when combined) and avoid colliding with the shared base manifest `targets/default.json`.

## Open Questions
<!-- Only include unresolved questions that materially affect implementation or validation. -->

None.
