# Implementation Plan - website-platform-selector

<!-- Plan/act use specs/active/<change-name>/plan.md. After Retain: specs/completed/<change-name>/plan.md. -->
<!-- This plan should align with website-platform-selector_spec.md in the same folder. -->

## Summary

Implement the locked **Option 4** install hero card in `docs/index.html`, `docs/css/landing.css`, and `docs/main.js`: copyable command bar at top, `[✓ Default] works with:` paired directly with quiet Default-compatible brand badges (including **Grok Build / Cursor** and inline `+ 6 more` expansion), **Platform-specific layouts** (`Select any you use`) with 3 clean Option A multi-select pills (**Claude Code**, **Gemini / Antigravity**, **Grok Build / Cursor**), and a deduplicated skills-folder summary line separated by `|`.

## Approach

1. **HTML (`docs/index.html`):**
   - Add the reusable hidden `<svg>` symbol sprite for the 6 monochrome brand marks (`icon-copilot`, `icon-codex`, `icon-cursor`, `icon-antigravity`, `icon-claude`, `icon-gemini`).
   - Replace the existing `.command-card` chooser + `.more-targets` markup with the Option 4 structure: command bar + Copy button at top, `.default-group` with the `Default` toggle pill + `works with:` + quiet `.brand-badge` chips and `+ 6 more` toggle, and `.pill-section` (`Platform-specific layouts` / `Select any you use`) with the 3 clean multi-select `.target-pill` buttons (`claude`, `gemini`, `cursor`) and deduplicated skills summary line.
2. **CSS (`docs/css/landing.css`):**
   - Add `[hidden] { display: none !important; }` safety rule.
   - Replace the obsolete `.command-card__chooser`, `.install-option`, and `.more-targets` rules with clean, responsive styles for `.default-group` (including `.is-inactive` dimming), `.compat-badges-row`, `.brand-badge`, `.compat-toggle`, `.brand-icon`, `.pill-section`, `.pill-row`, `.target-pill`, `.summary-line`, and `.summary-sep`.
   - Allow `.command-card__code` to wrap cleanly (`white-space: pre-wrap; overflow-wrap: anywhere;`) when multiple flags are combined, with `.command-card__flag` highlighting added flags.
3. **JS (`docs/main.js`):**
   - Replace single-select `setInstallOption` logic with Option A multi-select rendering (`TARGET_ORDER = ["default", "claude", "gemini", "cursor"]`), updating the command text, flag spans, `.default-group` inactive state, deduplicated skills summary line, Copy reset, and `aria-live` announcements.
   - Wire the `+ 6 more` / `Show less` toggle for the 6 extra Default-compatible brand badges.
   - Keep Copy-to-clipboard (with fallback selection) and click/keyboard command selection intact.
4. **Validation:**
   - Visually inspect and interactively test `docs/index.html` in the integrated browser across desktop and mobile widths (verifying initial state, `+ 6 more` toggle, multi-select combinations, deduplicated skills summary, dimming when Default is off, copy button, and layout alignment).

## Execution Constraints

- Touch only `docs/index.html`, `docs/css/landing.css`, and `docs/main.js` for the website implementation (do not alter CLI, installer, or unrelated landing page sections).
- Use zero external assets or scripts; keep all SVGs inline and styled via `currentColor`.
- Preserve `specs/active/website-platform-selector/install-section-mockups.html` as a design artifact in the change folder.

## Tasks
<!-- Ordered, concrete, checkable steps. -->
- [x] Update `docs/index.html` with the inline monochrome SVG symbol sprite and the Option 4 `.command-card` markup (command bar, `[✓ Default] works with:` + Default badges + `+ 6 more`, `Platform-specific layouts` / `Select any you use` pills, and skills summary line).
- [x] Update `docs/css/landing.css` to replace the old chooser/more-targets styles with responsive styles for the Default group, brand badges, `+ 6 more` toggle, multi-select pills, flag highlighting, skills summary separator, and mobile layout.
- [x] Update `docs/main.js` to implement Option A multi-select command generation, deduplicated skills-folder summary (`|`), Default-group dimming, `+ 6 more` / `Show less` badge expansion, copy feedback, and screen-reader announcements.
- [x] Verify the live landing page in browser at desktop and mobile widths, testing initial state, `+ 6 more` expansion, multi-select combinations (`default`, `default + gemini`, `default + claude`, `claude` only, none selected), and Copy behavior.
- [x] Run `npm test` to confirm repository tests remain green.

## Validation Strategy
<!-- List the checks, tests, or observations that will confirm success. -->
- Served `docs/` locally and verified `docs/index.html` in the integrated browser at both desktop and 390px mobile viewports with screenshots, confirming clean alignment, authentic monochrome inline SVG brand marks, and zero layout overflow.
- Exercised `+ 6 more` / `Show less` badge expansion and all Option A multi-select states (`default`, `default + gemini` deduplicating `.agents/skills/`, `default + claude + gemini`, `claude + gemini` dimming Default, and none-selected fallback).
- Ran `npm test` and `just pack-prep` — all 39/39 tests passed.

## Risks / Follow-ups
<!-- Capture notable risks, deferred work, or decisions that may need follow-up. -->
- **Command wrapping on narrow viewports:** Multi-flag commands like `npx @spar-kit/install --default --claude --gemini --cursor` are longer than single-flag commands; using `white-space: pre-wrap` with `white-space: nowrap` on each `--flag` span prevents awkward mid-flag breaks.
- **Mockup artifact at Retain:** `install-section-mockups.html` can be kept in `specs/completed/website-platform-selector/` as design history or removed during `spar-retain` if preferred.
