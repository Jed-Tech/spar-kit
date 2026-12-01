# website-platform-selector - Intent and Specifications

<!-- Copy this template to specs/active/<change-name>/<change-name>_spec.md (name matches the folder). After Retain: specs/completed/<change-name>/<change-name>_spec.md. -->

## Summary

Update the SPAR-kit GitHub Pages landing page (`docs/`) to make Default platform compatibility immediately clear and support multi-target install command generation—using the locked **Option 4** design (hero command bar + copy button, `[✓ Default] works with:` paired directly with quiet informational brand badges and inline `+ 6 more` expansion, and clean **Platform-specific layouts** multi-select pills with monochrome inline SVG marks and a deduplicated skills-folder summary line) while keeping the page simple, calm, and easy to use.

## Problem

1. **Users feel nudged to pick a platform flag unnecessarily:** Most modern coding agents (GitHub Copilot, Codex, Grok Build / Cursor, Antigravity, Devin / Windsurf, OpenCode, JetBrains Junie, Warp, Cline, Zed, etc.) work natively with the Default layout (`AGENTS.md` + `.agents/skills/`). Presenting every platform as a separate button makes Default's broad compatibility less obvious.
2. **Outdated and incomplete platform listing:** The page currently lists Windsurf without Devin, Cursor without Grok Build, does not mention Antigravity or newer Default-compatible agents (JetBrains Junie, Warp, Cline, Zed, etc.), and does not reflect the updated Gemini / Antigravity `GEMINI.md` install option.
3. **No multi-select support:** Teams frequently use more than one agent in the same repository (for example, Default + Claude Code, or Default + Gemini / Antigravity), but the current chooser only allows picking a single target at a time.

## Scope

- Update the hero install card in `docs/index.html`, `docs/css/landing.css`, and `docs/main.js` to implement the locked **Option 4** design:
  - Keep the copyable install command (`npx @spar-kit/install`) and Copy button as the top hero focal point inside the card.
  - Pair the **`Default`** toggle pill (`aria-pressed="true"` by default) directly with **`works with:`** and quiet, non-interactive informational brand badges with monochrome inline SVG marks for **GitHub Copilot**, **Codex**, **Grok Build / Cursor**, and **Antigravity**, plus an inline **`+ 6 more`** toggle that expands to show **Devin / Windsurf**, **OpenCode**, **JetBrains Junie**, **Warp**, **Cline**, and **Zed** (and collapses back to **Show less**). Dim the Default compatibility badges when `Default` is toggled off while another layout is active.
  - Below a subtle divider, display **Platform-specific layouts** (right hint: **Select any you use**) with 3 clean multi-select toggle pills (`aria-pressed`, no inline file-name badges inside the pills), using brand-first typography and monochrome inline SVG marks:
    - **Claude Code** → `--claude`
    - **Gemini** `/ Antigravity` → `--gemini`
    - **Grok Build** `/ Cursor` → `--cursor`
  - Implement Option A multi-select command generation:
    - Selecting only **Default** (or deselecting all pills) outputs `npx @spar-kit/install`.
    - Selecting **Default** + one or more add-ons outputs `npx @spar-kit/install --default --claude` (in deterministic target order: `default`, `claude`, `gemini`, `cursor`).
    - Deselecting **Default** while one or more add-ons are active omits `--default` (e.g., `npx @spar-kit/install --claude`).
  - Display a concise dynamic one-line summary below the pills showing only the **deduplicated skills directories** (omitting `.md` files), separated by a spaced `|` divider (e.g., `Installs skills to: .agents/skills/` or `Installs skills to: .agents/skills/ | .claude/skills/`).
  - Keep copy-to-clipboard, click/keyboard command selection, and screen-reader `aria-live` status announcements working reliably.
- Ensure responsive behavior and clean visual polish across desktop and mobile viewports.

## Out of Scope

- Changes to the CLI, installer engine, target manifests, install payload, or npm package tests (already completed in `specs/completed/installer-platform-targets/`).
- Rewriting unrelated sections of the landing page (such as Workflow, Why spar-kit?, or Further reading).
- Adding separate UI pills for Default-equivalent CLI aliases (`--windsurf`, `--codex`, `--copilot`, `--opencode`); those remain supported in the CLI and listed under Default compatibility.

## Constraints

- Zero external icon/font/CDN dependencies — all brand marks must be lightweight inline monochrome SVGs (`currentColor`) matching the landing page's warm dark obsidian/amber palette.
- Preserve existing accessibility semantics (keyboard navigation, focus-visible outlines, `aria-pressed`, `aria-expanded`, `aria-live` announcements, `prefers-reduced-motion`).
- Keep `[hidden]` elements reliably hidden even when their base class sets `display: inline-flex`.
- Do not break existing hero grid alignment or push the hero install card into an overly tall form.

## Success Criteria

- Initial load shows `npx @spar-kit/install` with **`Default`** selected alongside `works with:` and the 4 upfront Default brand badges (**GitHub Copilot**, **Codex**, **Grok Build / Cursor**, **Antigravity**) plus **`+ 6 more`**, followed by **Platform-specific layouts** (`Select any you use`) with **Claude Code**, **Gemini / Antigravity**, and **Grok Build / Cursor** pills (with no inline file badges inside the pills).
- Clicking **`+ 6 more`** reveals **Devin / Windsurf**, **OpenCode**, **JetBrains Junie**, **Warp**, **Cline**, and **Zed**, and toggles to **Show less**; clicking **Show less** hides them again.
- Multi-select Option A produces the exact expected commands and deduplicated skills summary:
  - Only Default → `npx @spar-kit/install` · `Installs skills to: .agents/skills/`
  - Default + Gemini → `npx @spar-kit/install --default --gemini` · `Installs skills to: .agents/skills/` (no duplicate)
  - Default + Claude Code → `npx @spar-kit/install --default --claude` · `Installs skills to: .agents/skills/ | .claude/skills/`
  - Default + Claude Code + Grok Build / Cursor → `npx @spar-kit/install --default --claude --cursor` · `Installs skills to: .agents/skills/ | .claude/skills/ | .cursor/skills/`
  - Only Claude Code (Default toggled off) → `npx @spar-kit/install --claude` · `Installs skills to: .claude/skills/` (and Default compatibility badges dim)
  - All pills toggled off → `npx @spar-kit/install` (with fallback note in summary line)
- Clicking **Copy** copies the exact current command text and shows temporary **Copied** feedback; clicking or pressing Enter/Space on the command selects it.
- Page renders cleanly with no layout overflow or broken alignment on both desktop (~1280px) and mobile (~390px) viewports, verified in browser.
- Existing `npm test` suite continues to pass.

## Decisions
<!-- Record important product and technical choices that implementation should treat as fixed. -->

- **Locked design:** Option 4 (`specs/active/website-platform-selector/install-section-mockups.html` variant 4) — hero command bar at top, `[✓ Default] works with:` paired directly with quiet informational brand badges + `+ 6 more`, and **Platform-specific layouts** (`Select any you use`) with 3 clean pills (**Claude Code**, **Gemini / Antigravity**, **Grok Build / Cursor**) without inline file cues.
- **Branding:** Show **Grok Build / Cursor** and **Devin / Windsurf** so rebrands are clear without dropping familiar names; CLI flags remain `--cursor` and `--windsurf`.
- **Multi-select behavior:** Option A (pure multi-select) — Default starts selected; clicking add-ons combines with `--default`; toggling Default off installs only the chosen add-ons (and dims Default's compatibility badges); deselecting all pills falls back to `npx @spar-kit/install`.
- **Summary line:** Show only deduplicated skills directories (`Installs skills to: .agents/skills/ | .claude/skills/`), omitting `.md` files and using a spaced `|` divider.

## Open Questions
<!-- Only include unresolved questions that materially affect implementation or validation. -->

None.
